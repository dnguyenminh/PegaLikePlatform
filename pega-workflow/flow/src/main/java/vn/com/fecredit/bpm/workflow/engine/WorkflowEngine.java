package vn.com.fecredit.bpm.workflow.engine;

import vn.com.fecredit.bpm.workflow.domain.workflow.*;
import vn.com.fecredit.bpm.core.engine.event.*;
import vn.com.fecredit.bpm.workflow.repository.*;
import vn.com.fecredit.bpm.workflow.service.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Workflow Engine — orchestrates flow execution.
 * Refactored for SRP — delegates to specialized services.
 */
@Service
public class WorkflowEngine {

    private static final Logger log = LoggerFactory.getLogger(WorkflowEngine.class);
    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final FlowInstanceRepository flowInstanceRepository;
    private final BpmEventBus eventBus;
    
    private final FlowDefinitionService definitionService;
    private final FlowHistoryService historyService;
    private final WaitStepService waitStepService;

    public WorkflowEngine(FlowInstanceRepository flowInstanceRepository,
                          BpmEventBus eventBus,
                          FlowDefinitionService definitionService,
                          FlowHistoryService historyService,
                          WaitStepService waitStepService) {
        this.flowInstanceRepository = flowInstanceRepository;
        this.eventBus = eventBus;
        this.definitionService = definitionService;
        this.historyService = historyService;
        this.waitStepService = waitStepService;
    }

    // ==================== Flow Definition (Delegated) ====================

    @Transactional
    public FlowDefinition saveFlowDefinition(FlowDefinition flowDef) {
        return definitionService.saveFlowDefinition(flowDef);
    }

    public List<FlowDefinition> getAllFlowDefinitions() {
        return definitionService.getAllFlowDefinitions();
    }

    public FlowDefinition getFlowDefinition(Long id) {
        return definitionService.getFlowDefinition(id);
    }

    public FlowDefinition getFlowByName(String name) {
        return definitionService.getFlowByName(name);
    }

    // ==================== Flow Lifecycle ====================

    @Transactional
    public FlowInstance startFlow(Long flowDefId, String caseId, String operatorId) {
        FlowDefinition flowDef = definitionService.getFlowDefinition(flowDefId);

        FlowInstance instance = FlowInstance.builder()
                .flowDefinition(flowDef)
                .caseId(caseId)
                .currentShapeId("start")
                .status("Active")
                .build();

        FlowInstance saved = flowInstanceRepository.save(instance);
        historyService.recordHistory(saved.getId(), "start", "StartShape", "FlowStarted", null, operatorId, Map.of());

        eventBus.publishWithTrace(new WorkflowEvent.FlowStarted(
                BpmEvent.generateEventId(), "flow.started", Instant.now(),
                caseId, operatorId, Map.of(),
                saved.getId().toString(), flowDef.getName(), caseId));

        log.info("Flow started: {} (instance={}, case={})", flowDef.getName(), saved.getId(), caseId);
        afterTxCommit(() -> Thread.startVirtualThread(() -> processFlow(saved.getId(), operatorId)));
        return saved;
    }

    @Transactional
    public FlowInstance advanceFlow(Long flowInstanceId, String outcome, String operatorId) {
        FlowInstance instance = getFlowInstance(flowInstanceId);
        String previousShape = instance.getCurrentShapeId();

        if (instance.isWaiting()) {
            instance.setWaiting(false);
            instance.setWaitType(null);
            instance.setWaitUntil(null);
            instance.setWaitCondition(null);
        }

        eventBus.publishWithTrace(new WorkflowEvent.FlowShapeExited(
                BpmEvent.generateEventId(), "flow.shape.exited", Instant.now(),
                instance.getCaseId(), operatorId, Map.of(),
                flowInstanceId.toString(), previousShape, outcome));

        historyService.recordHistory(flowInstanceId, previousShape, null, "ShapeExited", outcome, operatorId, Map.of());

        String nextShape = resolveNextShape(instance, outcome);
        instance.setCurrentShapeId(nextShape);
        flowInstanceRepository.save(instance);

        log.info("Flow {} advanced: {} --[{}]--> {}", flowInstanceId, previousShape, outcome, nextShape);
        afterTxCommit(() -> Thread.startVirtualThread(() -> processFlow(flowInstanceId, operatorId)));
        return instance;
    }

    @Transactional
    public FlowInstance suspendFlow(Long flowInstanceId, String reason, String operatorId) {
        FlowInstance instance = getFlowInstance(flowInstanceId);
        instance.setStatus("Suspended");
        FlowInstance saved = flowInstanceRepository.save(instance);

        eventBus.publishWithTrace(new WorkflowEvent.FlowSuspended(
                BpmEvent.generateEventId(), "flow.suspended", Instant.now(),
                instance.getCaseId(), operatorId, Map.of(),
                flowInstanceId.toString(), reason));

        log.info("Flow {} suspended: {}", flowInstanceId, reason);
        return saved;
    }

    @Transactional
    public FlowInstance resumeFlow(Long flowInstanceId, String operatorId) {
        FlowInstance instance = getFlowInstance(flowInstanceId);
        instance.setStatus("Active");
        instance.setWaiting(false);
        FlowInstance saved = flowInstanceRepository.save(instance);

        eventBus.publishWithTrace(new WorkflowEvent.FlowResumed(
                BpmEvent.generateEventId(), "flow.resumed", Instant.now(),
                instance.getCaseId(), operatorId, Map.of(),
                flowInstanceId.toString(), operatorId));

        log.info("Flow {} resumed by {}", flowInstanceId, operatorId);
        afterTxCommit(() -> Thread.startVirtualThread(() -> processFlow(flowInstanceId, operatorId)));
        return saved;
    }

    @Transactional
    public FlowInstance fireTicket(Long flowInstanceId, String ticketName, String operatorId) {
        FlowInstance instance = getFlowInstance(flowInstanceId);
        String targetShapeId = resolveTicketTarget(instance.getFlowDefinition(), ticketName);
        instance.setCurrentShapeId(targetShapeId);
        instance.setWaiting(false);
        instance.setStatus("Active");
        FlowInstance saved = flowInstanceRepository.save(instance);

        eventBus.publishWithTrace(new WorkflowEvent.FlowTicketFired(
                BpmEvent.generateEventId(), "flow.ticket.fired", Instant.now(),
                instance.getCaseId(), operatorId, Map.of(),
                flowInstanceId.toString(), ticketName, targetShapeId));

        log.info("Ticket '{}' fired on flow {} -> shape {}", ticketName, flowInstanceId, targetShapeId);
        afterTxCommit(() -> Thread.startVirtualThread(() -> processFlow(flowInstanceId, operatorId)));
        return saved;
    }

    @Transactional
    public FlowInstance completeFlow(Long flowInstanceId, String operatorId) {
        FlowInstance instance = getFlowInstance(flowInstanceId);
        instance.setStatus("Completed");
        instance.setCompletedAt(LocalDateTime.now());
        FlowInstance saved = flowInstanceRepository.save(instance);

        long durationMs = java.time.Duration.between(
                instance.getStartedAt().atZone(java.time.ZoneId.systemDefault()).toInstant(),
                Instant.now()).toMillis();

        eventBus.publishWithTrace(new WorkflowEvent.FlowCompleted(
                BpmEvent.generateEventId(), "flow.completed", Instant.now(),
                instance.getCaseId(), operatorId, Map.of(),
                flowInstanceId.toString(), durationMs));

        log.info("Flow {} completed ({}ms)", flowInstanceId, durationMs);
        return saved;
    }

    // ==================== Fork/Join ====================

    public List<String> executeFork(Long flowInstanceId, List<String> parallelShapeIds, String operatorId) {
        try (var executor = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {
            List<java.util.concurrent.Future<String>> futures = parallelShapeIds.stream()
                    .map(shapeId -> executor.submit(() -> {
                        log.info("Fork branch executing shape: {} (flow={})", shapeId, flowInstanceId);
                        Thread.sleep(10);
                        return shapeId + "_done";
                    }))
                    .toList();

            return futures.stream().map(f -> {
                try { return f.get(); }
                catch (Exception e) { throw new RuntimeException("Fork branch failed", e); }
            }).toList();
        }
    }

    // ==================== Flow Processing ====================

    @Transactional
    public void processFlow(Long flowInstanceId, String operatorId) {
        try {
            FlowInstance instance = flowInstanceRepository.findById(flowInstanceId).orElseThrow();
            if (!"Active".equals(instance.getStatus())) return;

            String shapeId = instance.getCurrentShapeId();
            log.info("Processing flow {} at shape: {}", flowInstanceId, shapeId);

            if (shapeId != null && shapeId.startsWith("wait_")) {
                waitStepService.initiateWait(instance, operatorId);
                return;
            }

            if ("end".equals(shapeId) || (shapeId != null && shapeId.startsWith("end"))) {
                completeFlow(flowInstanceId, operatorId);
            }

        } catch (Exception e) {
            log.error("Flow processing error for instance {}: {}", flowInstanceId, e.getMessage());
            eventBus.publishWithTrace(new WorkflowEvent.FlowErrored(
                    BpmEvent.generateEventId(), "flow.errored", Instant.now(),
                    flowInstanceId.toString(), operatorId, Map.of(),
                    flowInstanceId.toString(), "unknown", e.getMessage()));
        }
    }

    // ==================== Helpers ====================

    private FlowInstance getFlowInstance(Long id) {
        return flowInstanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flow instance not found: " + id));
    }

    private String resolveNextShape(FlowInstance instance, String outcome) {
        FlowDefinition flowDef = instance.getFlowDefinition();
        String currentId = instance.getCurrentShapeId();

        if ("TimerExpired".equals(outcome) || "Resumed".equals(outcome)) {
            return findNextFromWaitShape(flowDef, currentId);
        }

        if (currentId == null) return "end";

        try {
            List<FlowShape> shapes = MAPPER.readValue(flowDef.getShapesJson(), new TypeReference<>() {});
            FlowShape currentShape = shapes.stream()
                    .filter(s -> s.shapeId().equals(currentId))
                    .findFirst()
                    .orElse(null);

            if (currentShape == null) {
                log.warn("Current shape {} not found in flow definition {}", currentId, flowDef.getId());
                return currentId + "_next";
            }

            return switch (currentShape) {
                case FlowShape.StartShape s -> s.nextShapeId();
                case FlowShape.AssignmentShape s -> s.connectors().getOrDefault(outcome, "end");
                case FlowShape.UtilityShape s -> s.nextShapeId();
                case FlowShape.DecisionShape s -> resolveDecision(s, outcome);
                case FlowShape.WaitShape s -> s.nextShapeId();
                case FlowShape.NotifyShape s -> s.nextShapeId();
                case FlowShape.SubProcessShape s -> s.nextShapeId();
                case FlowShape.JoinShape s -> s.nextShapeId();
                case FlowShape.ForkShape s -> s.joinShapeId();
                default -> "end";
            };
        } catch (Exception e) {
            log.warn("Failed to resolve next shape for flow {}: {}", flowDef.getId(), e.getMessage());
            return currentId + "_next";
        }
    }

    private String findNextFromWaitShape(FlowDefinition flowDef, String shapeId) {
        try {
            List<FlowShape> shapes = MAPPER.readValue(flowDef.getShapesJson(), new TypeReference<>() {});
            return shapes.stream()
                    .filter(s -> s instanceof FlowShape.WaitShape && s.shapeId().equals(shapeId))
                    .map(s -> ((FlowShape.WaitShape) s).nextShapeId())
                    .findFirst()
                    .orElse("end");
        } catch (Exception e) { return "end"; }
    }

    private String resolveDecision(FlowShape.DecisionShape shape, String outcome) {
        return shape.conditions().stream()
                .filter(b -> b.conditionName().equals(outcome))
                .map(FlowShape.DecisionShape.DecisionBranch::nextShapeId)
                .findFirst()
                .orElse(shape.defaultShapeId());
    }

    private String resolveTicketTarget(FlowDefinition flowDef, String ticketName) {
        if (flowDef.getTicketsJson() == null || flowDef.getTicketsJson().isBlank()) return "end";
        try {
            Map<String, String> tickets = MAPPER.readValue(
                    flowDef.getTicketsJson(), new TypeReference<>() {});
            return tickets.getOrDefault(ticketName, "end");
        } catch (Exception e) {
            log.warn("Could not parse ticketsJson: {}", e.getMessage());
            return "end";
        }
    }

    private void afterTxCommit(Runnable action) {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.registerSynchronization(
                    new TransactionSynchronization() {
                        @Override
                        public void afterCommit() { action.run(); }
                    });
        } else {
            action.run();
        }
    }

    public List<FlowInstance> getFlowInstances(String caseId) {
        return flowInstanceRepository.findByCaseId(caseId);
    }

    public List<FlowHistory> getFlowHistory(Long flowInstanceId) {
        return historyService.getHistory(flowInstanceId);
    }
}

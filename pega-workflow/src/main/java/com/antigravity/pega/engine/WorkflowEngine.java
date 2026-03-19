package com.antigravity.pega.engine;

import com.antigravity.pega.domain.workflow.*;
import com.antigravity.pega.engine.event.*;
import com.antigravity.pega.repository.*;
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
 * Workflow Engine — orchestrates flow execution với 9 loại FlowShape.
 * Java 21: Virtual Threads, StructuredTaskScope (Fork/Join), Pattern Matching.
 */
@Service
public class WorkflowEngine {

    private static final Logger log = LoggerFactory.getLogger(WorkflowEngine.class);
    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final FlowDefinitionRepository flowDefRepository;
    private final FlowInstanceRepository flowInstanceRepository;
    private final FlowHistoryRepository flowHistoryRepository;
    private final WaitStepRepository waitStepRepository;
    private final BpmEventBus eventBus;

    public WorkflowEngine(FlowDefinitionRepository flowDefRepository,
                          FlowInstanceRepository flowInstanceRepository,
                          FlowHistoryRepository flowHistoryRepository,
                          WaitStepRepository waitStepRepository,
                          BpmEventBus eventBus) {
        this.flowDefRepository = flowDefRepository;
        this.flowInstanceRepository = flowInstanceRepository;
        this.flowHistoryRepository = flowHistoryRepository;
        this.waitStepRepository = waitStepRepository;
        this.eventBus = eventBus;
    }

    // ==================== Flow Definition ====================

    @Transactional
    public FlowDefinition saveFlowDefinition(FlowDefinition flowDef) {
        log.info("Saving flow definition: {}", flowDef.getName());
        return flowDefRepository.save(flowDef);
    }

    public List<FlowDefinition> getAllFlowDefinitions() {
        return flowDefRepository.findAll();
    }

    public FlowDefinition getFlowDefinition(Long id) {
        return flowDefRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flow definition not found: " + id));
    }

    public FlowDefinition getFlowByName(String name) {
        return flowDefRepository.findByName(name)
                .orElseThrow(() -> new RuntimeException("Flow not found: " + name));
    }

    // ==================== Flow Lifecycle ====================

    @Transactional
    public FlowInstance startFlow(Long flowDefId, String caseId, String operatorId) {
        FlowDefinition flowDef = getFlowDefinition(flowDefId);

        FlowInstance instance = FlowInstance.builder()
                .flowDefinition(flowDef)
                .caseId(caseId)
                .currentShapeId("start")
                .status("Active")
                .build();

        FlowInstance saved = flowInstanceRepository.save(instance);
        recordHistory(saved.getId(), "start", "StartShape", "FlowStarted", null, operatorId, Map.of());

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

        recordHistory(flowInstanceId, previousShape, null, "ShapeExited", outcome, operatorId, Map.of());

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

    // ==================== Fork/Join (Java 21 StructuredTaskScope) ====================

    /**
     * Thực thi các nhánh song song của ForkShape.
     * Dùng Virtual Thread executor — tương đương StructuredTaskScope nhưng không cần preview flag.
     */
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
                handleWaitStep(instance, operatorId);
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

    // ==================== Wait Step ====================

    private void handleWaitStep(FlowInstance instance, String operatorId) {
        WaitStepDefinition waitDef = waitStepRepository
                .findByFlowNameAndShapeId(instance.getFlowDefinition().getName(), instance.getCurrentShapeId())
                .orElse(null);

        if (waitDef == null) return;

        instance.setWaiting(true);
        instance.setWaitType(waitDef.getWaitType());

        if ("TIMER".equals(waitDef.getWaitType())) {
            long duration = waitDef.getDurationSeconds();
            instance.setWaitUntil(LocalDateTime.now().plusSeconds(duration));
            flowInstanceRepository.save(instance);
            log.info("Flow {} waiting on timer for {}s", instance.getId(), duration);

            afterTxCommit(() -> Thread.startVirtualThread(() -> {
                try {
                    Thread.sleep(duration * 1000);
                    advanceFlow(instance.getId(), "TimerExpired", "system");
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }));
        } else {
            instance.setWaitCondition(waitDef.getDependentStatus());
            flowInstanceRepository.save(instance);
            log.info("Flow {} waiting on case dependency: {}", instance.getId(), waitDef.getDependentStatus());
        }
    }

    // ==================== Helpers ====================

    private FlowInstance getFlowInstance(Long id) {
        return flowInstanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flow instance not found: " + id));
    }

    private String resolveNextShape(FlowInstance instance, String outcome) {
        if ("TimerExpired".equals(outcome) || "Resumed".equals(outcome)) return "end";
        String current = instance.getCurrentShapeId();
        return current != null ? current + "_next" : "end";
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

    private void recordHistory(Long flowInstanceId, String shapeId, String shapeType,
                               String action, String outcome, String performedBy,
                               Map<String, Object> details) {
        try {
            FlowHistory history = FlowHistory.builder()
                    .flowInstanceId(flowInstanceId)
                    .shapeId(shapeId)
                    .shapeType(shapeType)
                    .action(action)
                    .outcome(outcome)
                    .performedBy(performedBy)
                    .detailsJson(MAPPER.writeValueAsString(details))
                    .build();
            flowHistoryRepository.save(history);
        } catch (Exception e) {
            log.warn("Could not record flow history: {}", e.getMessage());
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
        return flowHistoryRepository.findByFlowInstanceIdOrderByExecutedAtAsc(flowInstanceId);
    }
}

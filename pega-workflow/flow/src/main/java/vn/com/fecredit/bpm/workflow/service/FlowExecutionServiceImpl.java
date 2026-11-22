package vn.com.fecredit.bpm.workflow.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.command.*;
import vn.com.fecredit.bpm.workflow.domain.*;
import vn.com.fecredit.bpm.workflow.domain.FlowConnector;
import vn.com.fecredit.bpm.workflow.domain.FlowDefinition;
import vn.com.fecredit.bpm.workflow.domain.FlowInstance;
import vn.com.fecredit.bpm.workflow.domain.FlowInstanceStatus;
import vn.com.fecredit.bpm.workflow.domain.FlowShape;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.*;

/**
 * Implementation of {@link FlowExecutionService}.
 * Executes flows shape-by-shape: Start → Assignment → Decision → Fork/Join → End.
 * Publishes domain events via Spring ApplicationEventPublisher.
 */
@Service
@Transactional
public class FlowExecutionServiceImpl implements FlowExecutionService {

    private static final Logger log = LoggerFactory.getLogger(FlowExecutionServiceImpl.class);

    private final FlowDefinitionResolver definitionResolver;
    private final ApplicationEventPublisher eventPublisher;
    private final RuleCommandExecutor commandExecutor;

    /** In-memory store for flow instances — keyed by caseId:flowName */
    private final ConcurrentMap<String, FlowInstance> instances = new ConcurrentHashMap<>();

    public FlowExecutionServiceImpl(FlowDefinitionResolver definitionResolver,
                                    ApplicationEventPublisher eventPublisher,
                                    @org.springframework.lang.Nullable @org.springframework.context.annotation.Lazy RuleCommandExecutor commandExecutor) {
        this.definitionResolver = definitionResolver;
        this.eventPublisher = eventPublisher;
        this.commandExecutor = commandExecutor;
    }

    @Override
    public FlowInstance startFlow(String caseId, String flowRuleName) {
        FlowDefinition flowDef = definitionResolver.resolve(flowRuleName);

        FlowShape startShape = flowDef.shapes().stream()
                .filter(s -> s instanceof FlowShape.StartShape)
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException(
                        "Flow '%s' has no StartShape".formatted(flowRuleName)));

        FlowInstance instance = FlowInstance.builder()
                .caseId(caseId)
                .flowName(flowRuleName)
                .currentShape(startShape.id())
                .status(FlowInstanceStatus.RUNNING)
                .build();

        appendLog(instance, "flow.started", startShape.id(), null);
        eventPublisher.publishEvent(new FlowEvent.FlowStarted(
                caseId, flowRuleName, instance.getId().toString(), Instant.now()));

        // Advance past StartShape to the first real shape
        instance = advanceFromShape(instance, flowDef, startShape, null);

        instances.put(instanceKey(caseId, flowRuleName), instance);
        return instance;
    }

    @Override
    public FlowInstance completeAssignment(UUID assignmentId, String action, JsonNode formData) {
        // Find the instance that has an assignment at the current shape
        FlowInstance instance = instances.values().stream()
                .filter(fi -> fi.getStatus() == FlowInstanceStatus.RUNNING)
                .filter(fi -> fi.getCurrentShape() != null)
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException(
                        "No running flow found for assignment " + assignmentId));

        FlowDefinition flowDef = definitionResolver.resolve(instance.getFlowName());
        FlowShape currentShape = findShape(flowDef, instance.getCurrentShape());

        if (!(currentShape instanceof FlowShape.AssignmentShape)) {
            throw new IllegalStateException(
                    "Current shape '%s' is not an AssignmentShape".formatted(instance.getCurrentShape()));
        }

        appendLog(instance, "assignment.completed", currentShape.id(), action);
        eventPublisher.publishEvent(new FlowEvent.ShapeEntered(
                instance.getCaseId(), instance.getFlowName(), instance.getId().toString(),
                currentShape.id(), "AssignmentShape", Instant.now()));

        instance = advanceFromShape(instance, flowDef, currentShape, action);
        instances.put(instanceKey(instance.getCaseId(), instance.getFlowName()), instance);
        return instance;
    }

    @Override
    public String evaluateDecision(String caseId, String whenRuleName) {
        // Simple evaluation — in production this would call DecisionEngine
        // Return the whenRuleName as the branch label for now
        log.info("Evaluating decision for case={}, whenRule={}", caseId, whenRuleName);
        return whenRuleName;
    }

    @Override
    public FlowInstance getFlowStatus(String caseId, String flowName) {
        FlowInstance instance = instances.get(instanceKey(caseId, flowName));
        if (instance == null) {
            throw new IllegalArgumentException(
                    "No flow instance found for case=%s, flow=%s".formatted(caseId, flowName));
        }
        return instance;
    }

    // ─── Shape-by-shape execution ─────────────────────────────────────────────

    private FlowInstance advanceFromShape(FlowInstance instance, FlowDefinition flowDef,
                                          FlowShape currentShape, String outcome) {
        String nextShapeId = resolveNextShapeId(flowDef, currentShape, outcome);
        if (nextShapeId == null) {
            return completeFlow(instance);
        }

        FlowShape nextShape = findShapeOrNull(flowDef, nextShapeId);
        if (nextShape == null) {
            return completeFlow(instance);
        }

        instance.setCurrentShape(nextShapeId);
        appendLog(instance, "shape.entered", nextShapeId, null);

        // Auto-advance through non-blocking shapes
        return switch (nextShape) {
            case FlowShape.EndShape end -> completeFlow(instance, end.status());
            case FlowShape.UtilityShape u -> {
                if (commandExecutor != null) {
                    var cmd = new InvokeActivityCommand(u.activityRef(), "@baseclass", java.util.Map.of(), false);
                    var ctx = new ExecutionContext(instance.getCaseId(), null, null, null);
                    commandExecutor.execute(cmd, ctx);
                }
                appendLog(instance, "utility.executed", u.id(), u.activityRef());
                yield advanceFromShape(instance, flowDef, u, null);
            }
            case FlowShape.SendNotificationShape n -> {
                if (commandExecutor != null) {
                    var cmd = new InvokeCorrespondenceCommand(n.notificationRule(), "@baseclass", "EMAIL", java.util.Map.of());
                    var ctx = new ExecutionContext(instance.getCaseId(), null, null, null);
                    commandExecutor.execute(cmd, ctx);
                }
                appendLog(instance, "notify.sent", n.id(), n.notificationRule());
                yield advanceFromShape(instance, flowDef, n, null);
            }
            case FlowShape.DecisionShape d -> {
                String branch = evaluateDecisionShape(instance, flowDef, d);
                yield advanceFromShape(instance, flowDef, d, branch);
            }
            case FlowShape.SplitJoinShape f -> executeSplitJoin(instance, flowDef, f);
            case FlowShape.SubprocessShape sp -> {
                if (commandExecutor != null) {
                    var cmd = new InvokeFlowCommand(sp.subFlowRef(), "@baseclass", instance.getCaseId());
                    var ctx = new ExecutionContext(instance.getCaseId(), null, null, null);
                    commandExecutor.execute(cmd, ctx);
                }
                appendLog(instance, "subprocess.started", sp.id(), sp.subFlowRef());
                yield advanceFromShape(instance, flowDef, sp, null);
            }
            case FlowShape.AssignmentShape a -> {
                // Stop here — wait for completeAssignment()
                appendLog(instance, "assignment.created", a.id(), a.router());
                yield instance;
            }
            case FlowShape.WaitShape w -> {
                instance.setWaiting(true);
                instance.setWaitCondition(w.waitCondition());
                appendLog(instance, "wait.started", w.id(), w.waitCondition());
                yield instance;
            }
            case FlowShape.StartShape s -> advanceFromShape(instance, flowDef, s, null);
            // All other shapes (41 total — automations, conversation, etc.): auto-advance
            default -> advanceFromShape(instance, flowDef, nextShape, null);
        };
    }

    private String evaluateDecisionShape(FlowInstance instance, FlowDefinition flowDef,
                                          FlowShape.DecisionShape decision) {
        // Find connectors from this decision shape
        List<FlowConnector> outgoing = flowDef.connectors().stream()
                .filter(c -> c.fromShapeId().equals(decision.id()))
                .toList();

        // For now, pick the first connector with a whenRule, or default
        for (FlowConnector conn : outgoing) {
            if (conn.whenRule() != null && !conn.whenRule().isBlank()) {
                String result = evaluateDecision(instance.getCaseId(), conn.whenRule());
                if (result != null) {
                    return conn.label() != null ? conn.label() : conn.toShapeId();
                }
            }
        }
        // Default: first connector without whenRule
        return outgoing.stream()
                .filter(c -> c.whenRule() == null || c.whenRule().isBlank())
                .map(c -> c.label() != null ? c.label() : c.toShapeId())
                .findFirst()
                .orElse(null);
    }

    private FlowInstance executeSplitJoin(FlowInstance instance, FlowDefinition flowDef,
                                         FlowShape.SplitJoinShape splitJoin) {
        List<FlowConnector> branches = flowDef.connectors().stream()
                .filter(c -> c.fromShapeId().equals(splitJoin.id()))
                .toList();

        appendLog(instance, "splitjoin.started", splitJoin.id(), "branches=" + branches.size());

        // Execute branches (simplified — in production would use StructuredTaskScope)
        for (FlowConnector branch : branches) {
            appendLog(instance, "fork.branch", branch.toShapeId(), null);
        }

        // Find the shape that collects these branches
        FlowShape joinShape = flowDef.shapes().stream()
                .filter(s -> s instanceof FlowShape.SplitJoinShape)
                .filter(s -> flowDef.connectors().stream()
                        .anyMatch(c -> c.toShapeId().equals(s.id())))
                .findFirst()
                .orElse(null);

        if (joinShape != null) {
            instance.setCurrentShape(joinShape.id());
            appendLog(instance, "join.completed", joinShape.id(), null);
            return advanceFromShape(instance, flowDef, joinShape, null);
        }
        return completeFlow(instance);
    }

    // ─── Navigation helpers ───────────────────────────────────────────────────

    private String resolveNextShapeId(FlowDefinition flowDef, FlowShape currentShape, String outcome) {
        // For decision shapes, outcome is the branch label — find matching connector
        if (outcome != null) {
            Optional<FlowConnector> match = flowDef.connectors().stream()
                    .filter(c -> c.fromShapeId().equals(currentShape.id()))
                    .filter(c -> outcome.equals(c.label()) || outcome.equals(c.toShapeId()))
                    .findFirst();
            if (match.isPresent()) return match.get().toShapeId();
        }

        // Default: first connector from current shape
        return flowDef.connectors().stream()
                .filter(c -> c.fromShapeId().equals(currentShape.id()))
                .map(FlowConnector::toShapeId)
                .findFirst()
                .orElse(null);
    }

    private FlowShape findShape(FlowDefinition flowDef, String shapeId) {
        return flowDef.shapes().stream()
                .filter(s -> s.id().equals(shapeId))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Shape not found: " + shapeId));
    }

    private FlowShape findShapeOrNull(FlowDefinition flowDef, String shapeId) {
        return flowDef.shapes().stream()
                .filter(s -> s.id().equals(shapeId))
                .findFirst()
                .orElse(null);
    }

    // ─── Flow completion ──────────────────────────────────────────────────────

    private FlowInstance completeFlow(FlowInstance instance) {
        return completeFlow(instance, "Resolved-Completed");
    }

    private FlowInstance completeFlow(FlowInstance instance, String endStatus) {
        instance.setStatus(FlowInstanceStatus.COMPLETED);
        instance.setCompletedAt(Instant.now());
        appendLog(instance, "flow.completed", instance.getCurrentShape(), endStatus);

        eventPublisher.publishEvent(new FlowEvent.FlowCompleted(
                instance.getCaseId(), instance.getFlowName(), instance.getId().toString(),
                endStatus, Instant.now()));

        log.info("Flow completed: case={}, flow={}, status={}",
                instance.getCaseId(), instance.getFlowName(), endStatus);
        return instance;
    }

    // ─── Logging ──────────────────────────────────────────────────────────────

    private void appendLog(FlowInstance instance, String action, String shapeId, String detail) {
        JsonNode logNode = instance.getExecutionLog();
        ArrayNode logArray = logNode instanceof ArrayNode arr ? arr
                : JsonNodeFactory.instance.arrayNode();

        ObjectNode entry = JsonNodeFactory.instance.objectNode();
        entry.put("timestamp", Instant.now().toString());
        entry.put("action", action);
        if (shapeId != null) entry.put("shapeId", shapeId);
        if (detail != null) entry.put("detail", detail);
        logArray.add(entry);

        instance.setExecutionLog(logArray);
    }

    private String instanceKey(String caseId, String flowName) {
        return caseId + ":" + flowName;
    }
}

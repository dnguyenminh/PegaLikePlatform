package vn.com.fecredit.bpm.workflow.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.command.*;
import vn.com.fecredit.bpm.workflow.domain.ActivityDefinition;
import vn.com.fecredit.bpm.workflow.domain.ActivityDefinition.ActivityMethod;
import vn.com.fecredit.bpm.workflow.domain.ActivityDefinition.ActivityStep;
import vn.com.fecredit.bpm.workflow.domain.ActivityExecutionContext;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Activity Execution Engine — executes Activity rules step-by-step.
 * Equivalent to Pega's Activity execution with method dispatch.
 *
 * <p>Design spec §10: Each step calls a method (Property-Set, Obj-Save, Connect-REST, etc.)
 * with optional when-conditions and jump-to for flow control.
 *
 * <p>Supports:
 * <ul>
 *   <li>Sequential step execution with when-condition evaluation</li>
 *   <li>Jump-to for conditional branching between steps</li>
 *   <li>Method dispatch via sealed interface pattern matching</li>
 *   <li>Local page management (Page-New, Page-Remove)</li>
 *   <li>Nested activity calls (Call-Activity)</li>
 *   <li>Error handling with status tracking</li>
 * </ul>
 */
@Service
public class ActivityExecutionService {

    private static final Logger log = LoggerFactory.getLogger(ActivityExecutionService.class);

    private final ApplicationEventPublisher eventPublisher;
    private final ObjectMapper objectMapper;
    private final RuleCommandExecutor commandExecutor;

    /** Registered activity definitions — in production loaded from Rule Resolution */
    private final Map<String, ActivityDefinition> activityRegistry = new LinkedHashMap<>();

    public ActivityExecutionService(ApplicationEventPublisher eventPublisher,
                                     ObjectMapper objectMapper,
                                     @org.springframework.lang.Nullable @org.springframework.context.annotation.Lazy RuleCommandExecutor commandExecutor) {
        this.eventPublisher = eventPublisher;
        this.objectMapper = objectMapper;
        this.commandExecutor = commandExecutor;
    }

    /**
     * Register an activity definition (called by Rule Resolution or test setup).
     */
    public void registerActivity(ActivityDefinition definition) {
        activityRegistry.put(definition.activityName(), definition);
        log.debug("[Activity] Registered: {}", definition.activityName());
    }

    /**
     * Execute an activity by name with the given context.
     *
     * @param activityName the activity rule name
     * @param context      execution context with case data and parameters
     * @return execution result with status and modified case data
     */
    public ActivityResult execute(String activityName, ActivityExecutionContext context) {
        ActivityDefinition definition = activityRegistry.get(activityName);
        if (definition == null) {
            throw new IllegalArgumentException("Activity not found: " + activityName);
        }
        return executeDefinition(definition, context, 0);
    }

    /**
     * Execute an activity with case data and parameters (convenience method).
     */
    public ActivityResult execute(String activityName, String caseId, String operatorId,
                                   ObjectNode caseData, Map<String, String> parameters) {
        var context = new ActivityExecutionContext(caseId, operatorId, caseData, parameters);
        return execute(activityName, context);
    }

    private ActivityResult executeDefinition(ActivityDefinition definition,
                                              ActivityExecutionContext context, int depth) {
        if (depth > 10) {
            return new ActivityResult(false, "Max nesting depth exceeded", context.getCaseData());
        }

        List<ActivityStep> steps = definition.steps();
        log.info("[Activity] Executing: {} ({} steps)", definition.activityName(), steps.size());

        // Initialize local pages
        if (definition.pages() != null) {
            for (var page : definition.pages()) {
                context.getLocalPages().put(page.pageName(), objectMapper.createObjectNode());
            }
        }

        int stepIndex = 0;
        while (stepIndex < steps.size()) {
            ActivityStep step = steps.get(stepIndex);

            // Evaluate when-condition
            if (step.whenCondition() != null && !step.whenCondition().isBlank()) {
                if (!evaluateCondition(step.whenCondition(), context)) {
                    log.debug("[Activity] Step {} skipped (when=false): {}",
                            step.stepNumber(), step.description());
                    stepIndex++;
                    continue;
                }
            }

            // Execute the method
            try {
                executeMethod(step.method(), context, depth, definition);
                log.debug("[Activity] Step {} completed: {}", step.stepNumber(), step.description());
            } catch (Exception e) {
                context.setLastStatus("Fail");
                context.setLastMessage(e.getMessage());
                log.error("[Activity] Step {} failed: {}", step.stepNumber(), e.getMessage());
                return new ActivityResult(false, e.getMessage(), context.getCaseData());
            }

            // Handle jump-to
            if (step.jumpTo() != null && !step.jumpTo().isBlank()) {
                int jumpTarget = findStepIndex(steps, step.jumpTo());
                if (jumpTarget >= 0) {
                    stepIndex = jumpTarget;
                    continue;
                }
            }

            stepIndex++;
        }

        log.info("[Activity] Completed: {}", definition.activityName());
        return new ActivityResult(true, null, context.getCaseData());
    }

    private void executeMethod(ActivityMethod method, ActivityExecutionContext context,
                               int depth, ActivityDefinition definition) {
        switch (method) {
            case ActivityMethod.PropertySet ps -> {
                String value = resolveExpression(ps.valueExpression(), context);
                context.setProperty(ps.propertyPath(), value);
            }
            case ActivityMethod.ObjSave os -> {
                log.debug("[Activity] Obj-Save: page={}", os.pageName());
                // In production: persist the page via repository
                // For now, mark as saved in context
                context.setLastStatus("Good");
            }
            case ActivityMethod.ObjOpen oo -> {
                log.debug("[Activity] Obj-Open: page={}, class={}", oo.pageName(), oo.className());
                // In production: load from repository into local page
                context.getLocalPages().putIfAbsent(oo.pageName(), objectMapper.createObjectNode());
            }
            case ActivityMethod.ConnectRest cr -> {
                if (commandExecutor != null) {
                    var cmd = new InvokeConnectorCommand(cr.connectorName(),
                            definition.appliesTo(), "REST", Map.of());
                    var execCtx = new ExecutionContext(context.getCaseId(), context.getOperatorId(),
                            null, context.getCaseData());
                    var result = commandExecutor.execute(cmd, execCtx);
                    if (!result.isSuccess()) {
                        throw new RuntimeException("Connector failed: " + ((CommandResult.Failure) result).message());
                    }
                } else {
                    log.debug("[Activity] Connect-REST: connector={} (no executor)", cr.connectorName());
                }
                context.setLastStatus("Good");
            }
            case ActivityMethod.PageNew pn -> {
                context.getLocalPages().put(pn.pageName(), objectMapper.createObjectNode());
            }
            case ActivityMethod.PageRemove pr -> {
                context.getLocalPages().remove(pr.pageName());
            }
            case ActivityMethod.CallActivity ca -> {
                if (commandExecutor != null) {
                    Map<String, String> nestedParams = new LinkedHashMap<>();
                    if (ca.parameterMapping() != null) {
                        ca.parameterMapping().forEach((k, v) ->
                                nestedParams.put(k, resolveExpression(v, context)));
                    }
                    var cmd = new InvokeActivityCommand(ca.activityName(),
                            definition.appliesTo(), nestedParams, false);
                    var execCtx = new ExecutionContext(context.getCaseId(), context.getOperatorId(),
                            null, context.getCaseData());
                    var result = commandExecutor.execute(cmd, execCtx);
                    if (!result.isSuccess()) {
                        throw new RuntimeException("Nested activity failed: " + ca.activityName());
                    }
                } else {
                    // Fallback: direct execution via registry
                    ActivityDefinition nested = activityRegistry.get(ca.activityName());
                    if (nested == null) throw new IllegalArgumentException("Activity not found: " + ca.activityName());
                    Map<String, String> nestedParams = new LinkedHashMap<>();
                    if (ca.parameterMapping() != null) {
                        ca.parameterMapping().forEach((k, v) ->
                                nestedParams.put(k, resolveExpression(v, context)));
                    }
                    var nestedContext = new ActivityExecutionContext(
                            context.getCaseId(), context.getOperatorId(), context.getCaseData(), nestedParams);
                    ActivityResult result = executeDefinition(nested, nestedContext, depth + 1);
                    if (!result.success()) throw new RuntimeException("Nested activity failed: " + ca.activityName());
                }
            }
            case ActivityMethod.ApplyDataTransform adt -> {
                if (commandExecutor != null) {
                    var cmd = new InvokeDataTransformCommand(adt.transformName(),
                            definition.appliesTo(), null, null);
                    var execCtx = new ExecutionContext(context.getCaseId(), context.getOperatorId(),
                            null, context.getCaseData());
                    commandExecutor.execute(cmd, execCtx);
                } else {
                    log.debug("[Activity] Apply-DataTransform: {} (no executor)", adt.transformName());
                }
                context.setLastStatus("Good");
            }
            case ActivityMethod.PublishEvent pe -> {
                log.debug("[Activity] Publish-Event: {}", pe.eventType());
                eventPublisher.publishEvent(new ActivityEvent(
                        pe.eventType(), context.getCaseId(), pe.eventData(), Instant.now()));
            }
            case ActivityMethod.Log lg -> {
                String msg = resolveExpression(lg.message(), context);
                switch (lg.level() != null ? lg.level() : "INFO") {
                    case "WARN" -> log.warn("[Activity-Log] {}", msg);
                    case "ERROR" -> log.error("[Activity-Log] {}", msg);
                    default -> log.info("[Activity-Log] {}", msg);
                }
            }
        }
    }

    private boolean evaluateCondition(String condition, ActivityExecutionContext context) {
        // Simple evaluation: check if property exists and is truthy
        // In production: delegate to DecisionEngine / WhenRule evaluation
        if (condition.startsWith(".")) {
            JsonNode value = context.resolveProperty(condition);
            return value != null && !value.isNull() && !value.asText().isBlank()
                    && !"false".equalsIgnoreCase(value.asText());
        }
        if (condition.startsWith("@param.")) {
            String paramVal = context.getParameters().get(condition.substring(7));
            return paramVal != null && !paramVal.isBlank() && !"false".equalsIgnoreCase(paramVal);
        }
        return true;
    }

    private String resolveExpression(String expression, ActivityExecutionContext context) {
        if (expression == null) return null;
        if (expression.startsWith(".") || expression.startsWith("@param.")) {
            JsonNode val = context.resolveProperty(expression);
            return val != null ? val.asText() : "";
        }
        // Literal value
        return expression;
    }

    private int findStepIndex(List<ActivityStep> steps, String jumpTo) {
        try {
            int targetStep = Integer.parseInt(jumpTo);
            for (int i = 0; i < steps.size(); i++) {
                if (steps.get(i).stepNumber() == targetStep) return i;
            }
        } catch (NumberFormatException ignored) {}
        return -1;
    }

    /**
     * Result of activity execution.
     */
    public record ActivityResult(boolean success, String errorMessage, ObjectNode caseData) {}

    /**
     * Event published by Publish-Event method.
     */
    public record ActivityEvent(String eventType, String caseId,
                                 Map<String, String> data, Instant timestamp) {}
}

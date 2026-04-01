package vn.com.fecredit.bpm.app.command;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.command.*;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.data.service.DataPageService;
import vn.com.fecredit.bpm.data.service.DataTransformService;
import vn.com.fecredit.bpm.decision.service.DecisionService;
import vn.com.fecredit.bpm.integration.service.ConnectorService;
import vn.com.fecredit.bpm.notification.service.CorrespondenceService;
import vn.com.fecredit.bpm.sla.service.SLAService;
import vn.com.fecredit.bpm.workflow.service.ActivityExecutionService;
import vn.com.fecredit.bpm.workflow.service.FlowExecutionService;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Executors;

/**
 * Central executor for all cross-rule invocations.
 * Resolves rule → dispatches via pattern matching → traces execution.
 */
@Service
public class RuleCommandExecutorImpl implements RuleCommandExecutor {

    private static final Logger log = LoggerFactory.getLogger(RuleCommandExecutorImpl.class);

    private final RuleRepository ruleRepository;
    private final ActivityExecutionService activityService;
    private final DataTransformService dataTransformService;
    private final DecisionService decisionService;
    private final ConnectorService connectorService;
    private final DataPageService dataPageService;
    private final FlowExecutionService flowService;
    private final SLAService slaService;
    private final CorrespondenceService correspondenceService;
    private final CommandTraceController traceController;

    public RuleCommandExecutorImpl(
            RuleRepository ruleRepository,
            ActivityExecutionService activityService,
            DataTransformService dataTransformService,
            DecisionService decisionService,
            ConnectorService connectorService,
            DataPageService dataPageService,
            FlowExecutionService flowService,
            SLAService slaService,
            CorrespondenceService correspondenceService,
            CommandTraceController traceController) {
        this.ruleRepository = ruleRepository;
        this.activityService = activityService;
        this.dataTransformService = dataTransformService;
        this.decisionService = decisionService;
        this.connectorService = connectorService;
        this.dataPageService = dataPageService;
        this.flowService = flowService;
        this.slaService = slaService;
        this.correspondenceService = correspondenceService;
        this.traceController = traceController;
    }

    @Override
    public CommandResult execute(RuleCommand command, ExecutionContext context) {
        var start = Instant.now();
        log.debug("[Command] {} → {}.{}", command.getClass().getSimpleName(),
                command.appliesTo(), command.targetRuleName());

        try {
            // Auto-trace if tracer session active
            if (vn.com.fecredit.bpm.core.tracer.RuleTracer.isTracing()) {
                vn.com.fecredit.bpm.core.tracer.RuleTracer.traceRuleStart(
                        command.targetRuleType(), command.targetRuleName(), command.appliesTo(),
                        null, context.params());
            }

            Object result = dispatch(command, context);
            var duration = Duration.between(start, Instant.now());

            context.trace().add(command.getClass().getSimpleName(),
                    command.targetRuleName(), null, start, duration, "SUCCESS");

            if (vn.com.fecredit.bpm.core.tracer.RuleTracer.isTracing()) {
                vn.com.fecredit.bpm.core.tracer.RuleTracer.traceRuleEnd(
                        command.targetRuleName(), result,
                        vn.com.fecredit.bpm.core.tracer.RuleTracer.TraceStatus.SUCCESS, null);
            }

            traceController.recordTrace(context.caseId(), context.trace());
            return new CommandResult.Success(result, duration);
        } catch (Exception e) {
            var duration = Duration.between(start, Instant.now());

            context.trace().add(command.getClass().getSimpleName(),
                    command.targetRuleName(), null, start, duration, "FAIL");

            traceController.recordTrace(context.caseId(), context.trace());
            log.error("[Command] Failed: {} — {}", command.targetRuleName(), e.getMessage());
            return new CommandResult.Failure(
                    "CMD-" + command.targetRuleType(), e.getMessage(),
                    isRetriable(e), duration);
        }
    }

    @Override
    public CompletableFuture<CommandResult> executeAsync(RuleCommand command, ExecutionContext context) {
        var executor = Executors.newVirtualThreadPerTaskExecutor();
        return CompletableFuture.supplyAsync(() -> execute(command, context), executor);
    }

    private Object dispatch(RuleCommand command, ExecutionContext context) {
        return switch (command) {
            case InvokeActivityCommand c ->
                    activityService.execute(c.targetRuleName(), context.caseId(),
                            context.operatorId(), context.clipboard(), c.parameters());

            case InvokeDataTransformCommand c ->
                    dataTransformService.execute(c.targetRuleName(), c.appliesTo(),
                            context.clipboard(), context.clipboard());

            case InvokeConnectorCommand c ->
                    connectorService.execute(c.targetRuleName(), c.appliesTo(), c.requestData());

            case InvokeWhenRuleCommand c ->
                    decisionService.evaluateWhenRule(c.targetRuleName(), c.appliesTo(),
                            c.conditionContext());

            case InvokeDecisionTableCommand c ->
                    decisionService.evaluateDecisionTable(c.targetRuleName(), c.appliesTo(),
                            c.inputs());

            case InvokeDecisionTreeCommand c ->
                    decisionService.evaluateDecisionTree(c.targetRuleName(), c.appliesTo(),
                            c.inputs());

            case InvokeDataPageCommand c ->
                    dataPageService.getDataPage(c.targetRuleName(), c.appliesTo(), Map.of());

            case InvokeFlowCommand c ->
                    flowService.startFlow(c.caseId(), c.targetRuleName());

            case InvokeSLACommand c ->
                    slaService.attachSLA(java.util.UUID.fromString(c.assignmentId()),
                            c.targetRuleName());

            case InvokeCorrespondenceCommand c ->
                    correspondenceService.sendCorrespondence(c.targetRuleName(), c.appliesTo(),
                            mapToObjectMap(c.variables()), null, null);

            case InvokeMapValueCommand c ->
                    decisionService.evaluateMapValue(c.targetRuleName(), c.appliesTo(),
                            c.inputKey(), null);

            case InvokeStrategyCommand c ->
                    decisionService.evaluateDecisionTable(c.targetRuleName(), c.appliesTo(),
                            c.candidateContext());

            case InvokeValidationCommand c -> {
                var rule = ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                        "Rule-Obj-Validate", c.targetRuleName(), c.appliesTo());
                yield rule.isPresent();
            }
        };
    }

    private Map<String, Object> mapToObjectMap(Map<String, String> stringMap) {
        return Map.copyOf(stringMap);
    }

    private boolean isRetriable(Exception e) {
        String msg = e.getMessage() != null ? e.getMessage().toLowerCase() : "";
        return msg.contains("timeout") || msg.contains("connection") || msg.contains("503");
    }
}

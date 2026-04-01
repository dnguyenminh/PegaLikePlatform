# Command Design Pattern cho Cross-Rule Invocation

## Tổng Quan

Thiết kế OOP Command Pattern thống nhất cho việc rule gọi lẫn nhau trong BPM Platform. Mỗi cross-rule invocation được đóng gói thành một `RuleCommand` object — có thể execute, undo, queue, log, và compose.

## Vấn Đề Hiện Tại

Hiện tại, cross-rule invocation được hardcode trực tiếp:
- Activity `switch(method)` → gọi thẳng service
- DataTransform `ApplyDataTransformAction` → gọi thẳng DT service
- Flow shape execution → gọi thẳng Activity/DT/Connector service

Vấn đề:
1. Không có abstraction chung — mỗi caller tự implement logic gọi
2. Không có execution trace — khó debug cross-rule chains
3. Không có undo/rollback — BEFORE trigger cancel không clean
4. Không có queueing — async execution phải tự implement

## Giải Pháp: Command Pattern

### Core Interface

```java
// pega-core: vn.com.fecredit.bpm.core.command

/**
 * Command interface cho mọi cross-rule invocation.
 * Mỗi rule type gọi rule type khác đều qua RuleCommand.
 */
public sealed interface RuleCommand permits
    InvokeActivityCommand, InvokeDataTransformCommand, InvokeConnectorCommand,
    InvokeWhenRuleCommand, InvokeDecisionTableCommand, InvokeDecisionTreeCommand,
    InvokeDataPageCommand, InvokeFlowCommand, InvokeSLACommand,
    InvokeCorrespondenceCommand, InvokeMapValueCommand, InvokeStrategyCommand,
    InvokeValidationCommand {

    /** Rule type being invoked */
    String targetRuleType();

    /** Rule name being invoked */
    String targetRuleName();

    /** Class context for rule resolution */
    String appliesTo();
}

/**
 * Command executor — resolves rule, executes, traces, handles errors.
 */
public interface RuleCommandExecutor {

    /**
     * Execute a command within the given context.
     * @return result of execution
     */
    CommandResult execute(RuleCommand command, ExecutionContext context);

    /**
     * Execute async (Virtual Thread).
     */
    CompletableFuture<CommandResult> executeAsync(RuleCommand command, ExecutionContext context);
}
```

### Concrete Commands

```java
// Activity gọi Activity/DT/Connector/When/DataPage — tất cả qua Command

public record InvokeActivityCommand(
    String targetRuleName,
    String appliesTo,
    Map<String, String> parameters,
    boolean async
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Activity"; }
}

public record InvokeDataTransformCommand(
    String targetRuleName,
    String appliesTo,
    String targetPage,
    String sourcePage
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-DataTransform"; }
}

public record InvokeConnectorCommand(
    String targetRuleName,
    String appliesTo,
    String connectorType,  // REST, SQL, Kafka, etc.
    Map<String, Object> requestData
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Connect-" + connectorType; }
}

public record InvokeWhenRuleCommand(
    String targetRuleName,
    String appliesTo,
    Map<String, Object> conditionContext
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-When"; }
}

public record InvokeDecisionTableCommand(
    String targetRuleName,
    String appliesTo,
    Map<String, Object> inputs
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Declare-DecisionTable"; }
}

public record InvokeDecisionTreeCommand(
    String targetRuleName,
    String appliesTo,
    Map<String, Object> inputs
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Declare-DecisionTree"; }
}

public record InvokeDataPageCommand(
    String targetRuleName,
    String appliesTo,
    String scope,           // THREAD, REQUESTOR, NODE
    Map<String, String> parameters
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Declare-Pages"; }
}

public record InvokeFlowCommand(
    String targetRuleName,
    String appliesTo,
    String caseId
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Flow"; }
}

public record InvokeSLACommand(
    String targetRuleName,
    String appliesTo,
    String assignmentId,
    String slaLevel          // CASE, STAGE, ASSIGNMENT
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-SLADefinition"; }
}

public record InvokeCorrespondenceCommand(
    String targetRuleName,
    String appliesTo,
    String channel,          // EMAIL, SMS, PUSH
    Map<String, String> variables
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Corr"; }
}

public record InvokeMapValueCommand(
    String targetRuleName,
    String appliesTo,
    String inputKey
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-MapValue"; }
}

public record InvokeStrategyCommand(
    String targetRuleName,
    String appliesTo,
    Map<String, Object> candidateContext
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Decision-Strategy"; }
}

public record InvokeValidationCommand(
    String targetRuleName,
    String appliesTo,
    Map<String, Object> formData
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Validate"; }
}
```

### Execution Context & Result

```java
/**
 * Shared context passed through command chain.
 * Uses ScopedValue for Virtual Thread safety.
 */
public record ExecutionContext(
    String caseId,
    String operatorId,
    UUID tenantId,
    ObjectNode clipboard,        // mutable case data
    Map<String, Object> params,  // input parameters
    CommandTrace trace           // execution trace
) {}

/**
 * Result of command execution.
 */
public sealed interface CommandResult permits
    CommandResult.Success, CommandResult.Failure {

    record Success(
        Object returnValue,          // DT result, When boolean, etc.
        ObjectNode modifiedClipboard,
        Duration executionTime
    ) implements CommandResult {}

    record Failure(
        String errorCode,
        String message,
        boolean retriable,
        Duration executionTime
    ) implements CommandResult {}
}

/**
 * Immutable trace of command execution chain.
 */
public record CommandTrace(
    List<TraceEntry> entries
) {
    public record TraceEntry(
        String commandType,
        String targetRule,
        Instant startTime,
        Duration duration,
        String status,       // SUCCESS, FAIL, SKIP
        String callerRule    // who invoked this command
    ) {}
}
```

### Command Executor Implementation

```java
@Service
public class RuleCommandExecutorImpl implements RuleCommandExecutor {

    private final RuleResolutionService ruleResolution;
    private final ActivityExecutionService activityService;
    private final DataTransformService dataTransformService;
    private final DecisionService decisionService;
    private final ConnectorService connectorService;
    private final DataPageService dataPageService;
    private final FlowExecutionService flowService;
    private final SLAService slaService;
    private final NotificationService notificationService;

    @Override
    public CommandResult execute(RuleCommand command, ExecutionContext context) {
        var start = Instant.now();
        var traceEntry = new CommandTrace.TraceEntry(
            command.getClass().getSimpleName(),
            command.targetRuleName(),
            start, null, null, null
        );

        try {
            // 1. Resolve rule via Rule Resolution Engine
            var rule = ruleResolution.resolve(
                command.appliesTo(), command.targetRuleName(), command.targetRuleType()
            ).orElseThrow(() -> new RuleNotFoundException(command));

            // 2. Dispatch to appropriate service via pattern matching
            Object result = switch (command) {
                case InvokeActivityCommand c ->
                    activityService.execute(c.targetRuleName(), context.caseId(),
                        context.operatorId(), context.clipboard(), c.parameters());

                case InvokeDataTransformCommand c ->
                    dataTransformService.execute(c.targetRuleName(), context.clipboard());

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
                    dataPageService.load(c.targetRuleName(), c.scope(), c.parameters());

                case InvokeFlowCommand c ->
                    flowService.startFlow(c.caseId(), c.targetRuleName());

                case InvokeSLACommand c ->
                    slaService.attachSLA(UUID.fromString(c.assignmentId()), c.targetRuleName());

                case InvokeCorrespondenceCommand c ->
                    notificationService.send(c.targetRuleName(), c.channel(), c.variables());

                case InvokeMapValueCommand c ->
                    decisionService.evaluateMapValue(c.targetRuleName(), c.appliesTo(),
                        c.inputKey(), null);

                case InvokeStrategyCommand c ->
                    decisionService.evaluateStrategy(c.targetRuleName(), c.candidateContext());

                case InvokeValidationCommand c ->
                    validationService.validate(c.targetRuleName(), c.formData());
            };

            // 3. Record trace
            context.trace().entries().add(traceEntry.withStatus("SUCCESS",
                Duration.between(start, Instant.now())));

            return new CommandResult.Success(result, context.clipboard(),
                Duration.between(start, Instant.now()));

        } catch (Exception e) {
            context.trace().entries().add(traceEntry.withStatus("FAIL",
                Duration.between(start, Instant.now())));

            return new CommandResult.Failure(
                "CMD-" + command.targetRuleType(),
                e.getMessage(),
                isRetriable(e),
                Duration.between(start, Instant.now())
            );
        }
    }

    @Override
    public CompletableFuture<CommandResult> executeAsync(RuleCommand command, ExecutionContext context) {
        return CompletableFuture.supplyAsync(() -> execute(command, context),
            Thread.ofVirtual().factory());
    }
}
```

### Activity Steps Refactored to Commands

```java
// BEFORE (current): hardcoded switch in ActivityExecutionService
case ActivityMethod.ConnectRest cr -> {
    log.debug("[Activity] Connect-REST: connector={}", cr.connectorName());
    context.setLastStatus("Good");
}

// AFTER: delegate to Command
case ActivityMethod.ConnectRest cr -> {
    var cmd = new InvokeConnectorCommand(
        cr.connectorName(), definition.appliesTo(), "REST", context.toRequestData());
    var result = commandExecutor.execute(cmd, context.toExecutionContext());
    if (result instanceof CommandResult.Failure f) {
        if (!step.continueOnError()) throw new RuntimeException(f.message());
    }
}

case ActivityMethod.CallActivity ca -> {
    var cmd = new InvokeActivityCommand(
        ca.activityName(), definition.appliesTo(), ca.parameterMapping(), false);
    var result = commandExecutor.execute(cmd, context.toExecutionContext());
    if (result instanceof CommandResult.Failure f) {
        throw new RuntimeException("Nested activity failed: " + f.message());
    }
}

case ActivityMethod.ApplyDataTransform adt -> {
    var cmd = new InvokeDataTransformCommand(
        adt.transformName(), definition.appliesTo(), null, null);
    commandExecutor.execute(cmd, context.toExecutionContext());
}
```

### DataTransform Actions Refactored to Commands

```java
// BEFORE: ApplyDataTransformAction calls DT service directly
case ApplyDataTransformAction a -> dtService.execute(a.dataTransformName(), clipboard);

// AFTER: delegate to Command
case ApplyDataTransformAction a -> {
    var cmd = new InvokeDataTransformCommand(
        a.dataTransformName(), currentClass, targetPage, sourcePage);
    commandExecutor.execute(cmd, executionContext);
}
```

### Flow Shape Execution Refactored to Commands

```java
// Flow Engine dispatches shapes via Commands
private void executeShape(FlowShape shape, ExecutionContext context) {
    RuleCommand command = switch (shape) {
        case UtilityShape s -> new InvokeActivityCommand(
            s.activityRef(), context.caseType(), Map.of(), false);
        case DecisionShape s -> new InvokeWhenRuleCommand(
            s.whenRule(), context.caseType(), context.clipboardAsMap());
        case RunDataTransformShape s -> new InvokeDataTransformCommand(
            s.dataTransformRef(), context.caseType(), null, null);
        case IntegratorShape s -> new InvokeConnectorCommand(
            s.connectorRule(), context.caseType(), "REST", Map.of());
        case SendEmailShape s -> new InvokeCorrespondenceCommand(
            s.correspondenceRef(), context.caseType(), "EMAIL", Map.of());
        case SubProcessShape s -> new InvokeFlowCommand(
            s.subFlowRef(), context.caseType(), context.caseId());
        // ... other shapes
        default -> null;
    };
    if (command != null) {
        commandExecutor.execute(command, context);
    }
}
```

## Benefits

1. **Uniform invocation** — mọi cross-rule call đều qua `RuleCommandExecutor.execute()`
2. **Automatic tracing** — `CommandTrace` ghi lại toàn bộ chain: Activity → DT → Connector
3. **Error propagation** — `CommandResult.Failure` với `retriable` flag cho retry logic
4. **Async support** — `executeAsync()` dùng Virtual Threads
5. **Composable** — Commands có thể queue, batch, replay
6. **Testable** — mock `RuleCommandExecutor` để test từng rule type độc lập

## Implementation Plan

| Phase | Scope | Effort |
|-------|-------|--------|
| 1 | Create `RuleCommand` sealed interface + 13 records in `pega-core` | S |
| 2 | Create `RuleCommandExecutor` + `CommandResult` + `CommandTrace` | M |
| 3 | Refactor `ActivityExecutionService` to use Commands | M |
| 4 | Refactor `DataTransformServiceImpl` to use Commands | S |
| 5 | Refactor `FlowExecutionService` shape dispatch to use Commands | M |
| 6 | Refactor `SLAService` escalation to use Commands | S |
| 7 | Refactor `DeclareTriggerService` to use Commands | S |
| 8 | Add `CommandTrace` to Tracer UI in Dev Studio | M |
| 9 | E2E tests for command chain tracing | S |

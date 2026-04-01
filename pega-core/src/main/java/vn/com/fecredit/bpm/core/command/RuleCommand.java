package vn.com.fecredit.bpm.core.command;

import java.util.Map;

/**
 * Command interface for all cross-rule invocations.
 * Every rule-to-rule call goes through RuleCommand → RuleCommandExecutor.
 *
 * <p>Design: OOP Command Pattern — each invocation is an immutable record
 * that can be executed, queued, traced, and replayed.
 */
public sealed interface RuleCommand permits
        InvokeActivityCommand,
        InvokeDataTransformCommand,
        InvokeConnectorCommand,
        InvokeWhenRuleCommand,
        InvokeDecisionTableCommand,
        InvokeDecisionTreeCommand,
        InvokeDataPageCommand,
        InvokeFlowCommand,
        InvokeSLACommand,
        InvokeCorrespondenceCommand,
        InvokeMapValueCommand,
        InvokeStrategyCommand,
        InvokeValidationCommand {

    String targetRuleType();
    String targetRuleName();
    String appliesTo();
}

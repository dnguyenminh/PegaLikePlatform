package vn.com.fecredit.bpm.core.command;

public record InvokeFlowCommand(
        String targetRuleName,
        String appliesTo,
        String caseId
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Flow"; }
}

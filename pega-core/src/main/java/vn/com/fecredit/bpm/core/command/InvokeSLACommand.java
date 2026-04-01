package vn.com.fecredit.bpm.core.command;

public record InvokeSLACommand(
        String targetRuleName,
        String appliesTo,
        String assignmentId,
        String slaLevel
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-SLADefinition"; }
}

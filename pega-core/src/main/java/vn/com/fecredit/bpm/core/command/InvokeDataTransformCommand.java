package vn.com.fecredit.bpm.core.command;

public record InvokeDataTransformCommand(
        String targetRuleName,
        String appliesTo,
        String targetPage,
        String sourcePage
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-DataTransform"; }
}

package vn.com.fecredit.bpm.core.command;

public record InvokeMapValueCommand(
        String targetRuleName,
        String appliesTo,
        String inputKey
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-MapValue"; }
}

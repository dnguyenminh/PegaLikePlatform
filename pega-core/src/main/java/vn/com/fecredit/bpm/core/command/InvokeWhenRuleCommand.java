package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeWhenRuleCommand(
        String targetRuleName,
        String appliesTo,
        Map<String, Object> conditionContext
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-When"; }
}

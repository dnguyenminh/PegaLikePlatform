package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeStrategyCommand(
        String targetRuleName,
        String appliesTo,
        Map<String, Object> candidateContext
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Decision-Strategy"; }
}

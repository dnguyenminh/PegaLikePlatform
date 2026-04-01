package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeDecisionTableCommand(
        String targetRuleName,
        String appliesTo,
        Map<String, Object> inputs
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Declare-DecisionTable"; }
}

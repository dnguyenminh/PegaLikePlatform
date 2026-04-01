package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeDataPageCommand(
        String targetRuleName,
        String appliesTo,
        String scope,
        Map<String, String> parameters
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Declare-Pages"; }
}

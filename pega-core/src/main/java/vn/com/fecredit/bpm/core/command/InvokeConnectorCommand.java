package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeConnectorCommand(
        String targetRuleName,
        String appliesTo,
        String connectorType,
        Map<String, Object> requestData
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Connect-" + connectorType; }
}

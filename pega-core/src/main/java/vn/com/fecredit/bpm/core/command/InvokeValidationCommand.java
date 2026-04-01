package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeValidationCommand(
        String targetRuleName,
        String appliesTo,
        Map<String, Object> formData
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Validate"; }
}

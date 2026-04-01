package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeCorrespondenceCommand(
        String targetRuleName,
        String appliesTo,
        String channel,
        Map<String, String> variables
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Corr"; }
}

package vn.com.fecredit.bpm.core.command;

import java.util.Map;

public record InvokeActivityCommand(
        String targetRuleName,
        String appliesTo,
        Map<String, String> parameters,
        boolean async
) implements RuleCommand {
    public String targetRuleType() { return "Rule-Obj-Activity"; }
}

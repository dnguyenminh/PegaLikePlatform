package vn.com.fecredit.bpm.notification.domain;

import java.util.List;
import java.util.Map;

/**
 * Domain record representing a Correspondence rule (Rule-Obj-Corr) definition.
 * Stored in the rules table with rule_type = "Rule-Obj-Corr", JSONB content.
 *
 * Subject and body support property interpolation using {@code <<.propertyName>>} syntax.
 *
 * @param channel       delivery channel (EMAIL, SMS, PUSH)
 * @param subject       subject template with {@code <<.property>>} placeholders
 * @param body          body template with {@code <<.property>>} placeholders
 * @param recipients    list of recipient addresses or operator IDs
 * @param cc            CC addresses (email only)
 * @param bcc           BCC addresses (email only)
 * @param fromAddress   sender address (email only)
 * @param variables     additional static variables for interpolation
 * @param whenCondition optional condition expression to evaluate before sending
 * @param locale        locale for the correspondence (e.g. "en", "vi")
 */
public record CorrespondenceDefinition(
        NotificationChannel channel,
        String subject,
        String body,
        List<String> recipients,
        List<String> cc,
        List<String> bcc,
        String fromAddress,
        Map<String, String> variables,
        String whenCondition,
        String locale
) {
    public CorrespondenceDefinition {
        if (channel == null) throw new IllegalArgumentException("channel must not be null");
        if (body == null || body.isBlank()) throw new IllegalArgumentException("body must not be blank");
        if (recipients == null) recipients = List.of();
        if (cc == null) cc = List.of();
        if (bcc == null) bcc = List.of();
        if (variables == null) variables = Map.of();
    }
}

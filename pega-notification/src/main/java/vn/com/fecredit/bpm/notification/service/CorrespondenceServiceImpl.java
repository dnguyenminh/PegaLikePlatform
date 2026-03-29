package vn.com.fecredit.bpm.notification.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.notification.domain.*;
import vn.com.fecredit.bpm.notification.repository.NotificationLogRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Implementation of {@link CorrespondenceService} that resolves Rule-Obj-Corr rules
 * from the rules table, interpolates {@code <<.property>>} placeholders, and delivers
 * notifications via the appropriate channel.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CorrespondenceServiceImpl implements CorrespondenceService {

    private static final String RULE_TYPE_CORRESPONDENCE = "Rule-Obj-Corr";
    private static final Pattern PROPERTY_PATTERN = Pattern.compile("<<\\.([a-zA-Z0-9_.]+)>>");
    private static final ObjectMapper objectMapper = new ObjectMapper();

    private final RuleRepository ruleRepository;
    private final NotificationLogRepository notificationLogRepository;

    @Override
    public Optional<CorrespondenceDefinition> resolveCorrespondence(String correspondenceName, String className) {
        List<Rule> rules = ruleRepository.findForResolutionNoTenant(
                RULE_TYPE_CORRESPONDENCE,
                correspondenceName,
                className,
                List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN)
        );

        if (rules.isEmpty()) {
            log.debug("No correspondence rule found: name={}, class={}", correspondenceName, className);
            return Optional.empty();
        }

        // First result is highest version (query ordered DESC)
        Rule rule = rules.getFirst();
        return Optional.of(parseCorrespondenceContent(rule.getContent()));
    }

    @Override
    public String interpolate(String template, Map<String, Object> properties) {
        if (template == null || template.isEmpty()) {
            return template;
        }
        Matcher matcher = PROPERTY_PATTERN.matcher(template);
        StringBuilder result = new StringBuilder();
        while (matcher.find()) {
            String propertyName = matcher.group(1);
            Object value = resolveProperty(propertyName, properties);
            matcher.appendReplacement(result, Matcher.quoteReplacement(
                    value != null ? value.toString() : "<<." + propertyName + ">>"));
        }
        matcher.appendTail(result);
        return result.toString();
    }

    @Override
    public NotificationResult sendCorrespondence(String correspondenceName, String className,
                                                  Map<String, Object> properties,
                                                  String caseId, String eventType) {
        Optional<CorrespondenceDefinition> defOpt = resolveCorrespondence(correspondenceName, className);
        if (defOpt.isEmpty()) {
            log.warn("Correspondence rule not found: {}/{}", correspondenceName, className);
            return NotificationResult.failure(UUID.randomUUID(), NotificationChannel.EMAIL,
                    "Correspondence rule not found: " + correspondenceName);
        }

        CorrespondenceDefinition definition = defOpt.get();
        NotificationRequest request = buildRequest(definition, properties, caseId, eventType);

        return deliver(request);
    }

    @Override
    public NotificationRequest buildRequest(CorrespondenceDefinition definition,
                                            Map<String, Object> properties,
                                            String caseId, String eventType) {
        // Merge static variables from definition with dynamic properties
        Map<String, Object> mergedProps = new HashMap<>(properties);
        definition.variables().forEach(mergedProps::putIfAbsent);

        String interpolatedSubject = interpolate(definition.subject(), mergedProps);
        String interpolatedBody = interpolate(definition.body(), mergedProps);

        // Interpolate recipient addresses too (they may contain <<.property>> refs)
        List<String> resolvedRecipients = definition.recipients().stream()
                .map(r -> interpolate(r, mergedProps))
                .toList();

        return new NotificationRequest(
                UUID.randomUUID(),
                definition.channel(),
                interpolatedSubject,
                interpolatedBody,
                resolvedRecipients,
                definition.cc(),
                definition.bcc(),
                definition.fromAddress(),
                caseId,
                eventType,
                null,
                mergedProps,
                null
        );
    }

    // --- Internal helpers ---

    private NotificationResult deliver(NotificationRequest request) {
        try {
            switch (request.channel()) {
                case EMAIL -> deliverEmail(request);
                case SMS -> deliverSms(request);
                case PUSH -> deliverPush(request);
            }
            log.info("Notification delivered: channel={}, recipients={}, caseId={}",
                    request.channel(), request.recipients(), request.caseId());
            return NotificationResult.success(request.id(), request.channel());
        } catch (Exception e) {
            log.error("Notification delivery failed: channel={}, error={}",
                    request.channel(), e.getMessage(), e);
            return NotificationResult.failure(request.id(), request.channel(), e.getMessage());
        }
    }

    private void deliverEmail(NotificationRequest request) {
        log.info("[EMAIL] To: {}, CC: {}, BCC: {}, Subject: {}",
                request.recipients(), request.cc(), request.bcc(), request.subject());
        for (String recipient : request.recipients()) {
            notificationLogRepository.save(NotificationLogEntity.builder()
                    .recipient(recipient)
                    .channel("EMAIL")
                    .status("SENT")
                    .subject(request.subject())
                    .body(request.body())
                    .build());
        }
    }

    private void deliverSms(NotificationRequest request) {
        log.info("[SMS] To: {}, Body length: {}", request.recipients(),
                request.body() != null ? request.body().length() : 0);
        for (String recipient : request.recipients()) {
            notificationLogRepository.save(NotificationLogEntity.builder()
                    .recipient(recipient)
                    .channel("SMS")
                    .status("SENT")
                    .body(request.body())
                    .build());
        }
    }

    private void deliverPush(NotificationRequest request) {
        log.info("[PUSH] To: {}, Subject: {}", request.recipients(), request.subject());
        for (String recipient : request.recipients()) {
            notificationLogRepository.save(NotificationLogEntity.builder()
                    .recipient(recipient)
                    .channel("PUSH")
                    .status("SENT")
                    .subject(request.subject())
                    .body(request.body())
                    .build());
        }
    }

    private CorrespondenceDefinition parseCorrespondenceContent(JsonNode content) {
        NotificationChannel channel = parseChannel(
                content.has("correspondenceType")
                        ? content.get("correspondenceType").asText()
                        : content.has("channel") ? content.get("channel").asText() : "EMAIL");

        String subject = getTextOrNull(content, "subject");
        String body = getTextOrDefault(content, "bodyTemplate",
                getTextOrDefault(content, "body", ""));

        List<String> recipients = jsonArrayToList(content, "toAddresses",
                jsonArrayToList(content, "recipients", List.of()));
        List<String> cc = jsonArrayToList(content, "ccAddresses",
                jsonArrayToList(content, "cc", List.of()));
        List<String> bcc = jsonArrayToList(content, "bcc", List.of());
        String fromAddress = getTextOrNull(content, "fromAddress");
        Map<String, String> variables = jsonObjectToMap(content, "variables");
        String whenCondition = getTextOrNull(content, "whenCondition");
        String locale = getTextOrNull(content, "locale");

        return new CorrespondenceDefinition(
                channel, subject, body, recipients, cc, bcc,
                fromAddress, variables, whenCondition, locale);
    }

    private NotificationChannel parseChannel(String value) {
        if (value == null) return NotificationChannel.EMAIL;
        return switch (value.toUpperCase()) {
            case "SMS" -> NotificationChannel.SMS;
            case "PUSH" -> NotificationChannel.PUSH;
            default -> NotificationChannel.EMAIL;
        };
    }

    /**
     * Resolve a dotted property path (e.g. "customer.name") from a flat or nested map.
     */
    private Object resolveProperty(String propertyPath, Map<String, Object> properties) {
        // Try direct lookup first
        if (properties.containsKey(propertyPath)) {
            return properties.get(propertyPath);
        }
        // Try nested path resolution
        String[] parts = propertyPath.split("\\.");
        Object current = properties;
        for (String part : parts) {
            if (current instanceof Map<?, ?> map) {
                current = map.get(part);
                if (current == null) return null;
            } else {
                return null;
            }
        }
        return current;
    }

    private static String getTextOrNull(JsonNode node, String field) {
        return node.has(field) && !node.get(field).isNull() ? node.get(field).asText() : null;
    }

    private static String getTextOrDefault(JsonNode node, String field, String defaultValue) {
        String val = getTextOrNull(node, field);
        return val != null ? val : defaultValue;
    }

    private static List<String> jsonArrayToList(JsonNode node, String field, List<String> defaultValue) {
        if (!node.has(field) || !node.get(field).isArray()) return defaultValue;
        List<String> result = new ArrayList<>();
        node.get(field).forEach(n -> result.add(n.asText()));
        return result;
    }

    private static Map<String, String> jsonObjectToMap(JsonNode node, String field) {
        if (!node.has(field) || !node.get(field).isObject()) return Map.of();
        Map<String, String> result = new HashMap<>();
        node.get(field).fields().forEachRemaining(e -> result.put(e.getKey(), e.getValue().asText()));
        return result;
    }
}

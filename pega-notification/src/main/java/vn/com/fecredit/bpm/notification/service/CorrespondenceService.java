package vn.com.fecredit.bpm.notification.service;

import vn.com.fecredit.bpm.notification.domain.CorrespondenceDefinition;
import vn.com.fecredit.bpm.notification.domain.NotificationRequest;
import vn.com.fecredit.bpm.notification.domain.NotificationResult;

import java.util.Map;
import java.util.Optional;

/**
 * Service for resolving and sending Correspondence rules (Rule-Obj-Corr).
 * <p>
 * Correspondence rules are stored in the {@code rules} table with
 * {@code rule_type = "Rule-Obj-Corr"}. The JSONB content contains channel,
 * subject, body, recipients, cc, bcc — with subject/body supporting
 * property interpolation using {@code <<.propertyName>>} syntax.
 */
public interface CorrespondenceService {

    /**
     * Resolve a correspondence rule by name and class, returning its definition.
     *
     * @param correspondenceName rule name
     * @param className          the class the rule applies to
     * @return the correspondence definition, or empty if not found
     */
    Optional<CorrespondenceDefinition> resolveCorrespondence(String correspondenceName, String className);

    /**
     * Interpolate property placeholders in a template string.
     * Replaces {@code <<.propertyName>>} with values from the properties map.
     *
     * @param template   the template string with {@code <<.property>>} placeholders
     * @param properties the property values to substitute
     * @return the interpolated string
     */
    String interpolate(String template, Map<String, Object> properties);

    /**
     * Send a correspondence: resolve the rule, interpolate properties, and deliver.
     *
     * @param correspondenceName rule name
     * @param className          the class the rule applies to
     * @param properties         property values for interpolation
     * @param caseId             originating case ID (nullable)
     * @param eventType          domain event type that triggered this
     * @return the notification result
     */
    NotificationResult sendCorrespondence(String correspondenceName, String className,
                                          Map<String, Object> properties,
                                          String caseId, String eventType);

    /**
     * Build a NotificationRequest from a correspondence definition and properties
     * without sending it. Useful for previewing or queuing.
     *
     * @param definition  the correspondence definition
     * @param properties  property values for interpolation
     * @param caseId      originating case ID (nullable)
     * @param eventType   domain event type
     * @return the built notification request
     */
    NotificationRequest buildRequest(CorrespondenceDefinition definition,
                                     Map<String, Object> properties,
                                     String caseId, String eventType);
}

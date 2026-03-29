package vn.com.fecredit.bpm.notification.domain;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Represents a queued notification request ready for delivery.
 * Created after resolving a CorrespondenceDefinition and interpolating properties.
 *
 * @param id              unique request identifier
 * @param channel         delivery channel
 * @param subject         interpolated subject
 * @param body            interpolated body
 * @param recipients      resolved recipient list
 * @param cc              resolved CC list
 * @param bcc             resolved BCC list
 * @param fromAddress     sender address
 * @param caseId          originating case ID (nullable)
 * @param eventType       domain event that triggered this notification
 * @param correspondenceName name of the correspondence rule
 * @param properties      the property map used for interpolation
 * @param createdAt       timestamp of creation
 */
public record NotificationRequest(
        UUID id,
        NotificationChannel channel,
        String subject,
        String body,
        List<String> recipients,
        List<String> cc,
        List<String> bcc,
        String fromAddress,
        String caseId,
        String eventType,
        String correspondenceName,
        Map<String, Object> properties,
        Instant createdAt
) {
    public NotificationRequest {
        if (id == null) id = UUID.randomUUID();
        if (createdAt == null) createdAt = Instant.now();
    }
}

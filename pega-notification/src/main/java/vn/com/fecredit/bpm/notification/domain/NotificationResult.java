package vn.com.fecredit.bpm.notification.domain;

import java.time.Instant;
import java.util.UUID;

/**
 * Result of a notification delivery attempt.
 *
 * @param requestId       the original request ID
 * @param channel         delivery channel used
 * @param status          delivery status (SENT, FAILED, QUEUED)
 * @param errorMessage    error details if failed (null on success)
 * @param deliveredAt     timestamp of delivery attempt
 */
public record NotificationResult(
        UUID requestId,
        NotificationChannel channel,
        NotificationStatus status,
        String errorMessage,
        Instant deliveredAt
) {
    public enum NotificationStatus {
        SENT, FAILED, QUEUED
    }

    public static NotificationResult success(UUID requestId, NotificationChannel channel) {
        return new NotificationResult(requestId, channel, NotificationStatus.SENT, null, Instant.now());
    }

    public static NotificationResult failure(UUID requestId, NotificationChannel channel, String error) {
        return new NotificationResult(requestId, channel, NotificationStatus.FAILED, error, Instant.now());
    }

    public static NotificationResult queued(UUID requestId, NotificationChannel channel) {
        return new NotificationResult(requestId, channel, NotificationStatus.QUEUED, null, Instant.now());
    }
}

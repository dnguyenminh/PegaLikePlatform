package vn.com.fecredit.bpm.core.queue;

import java.time.Instant;
import java.util.UUID;

/**
 * An item in the processing queue.
 */
public record QueueItem(
        UUID id,
        String queueName,
        String payload,
        int priority,
        int retryCount,
        int maxRetries,
        RetryStrategy retryStrategy,
        long delayBetweenRetriesMs,
        String dlqActivity,
        Instant createdAt,
        QueueItemStatus status
) {
    public enum QueueItemStatus { PENDING, PROCESSING, COMPLETED, FAILED, DLQ }

    public QueueItem withRetry() {
        return new QueueItem(id, queueName, payload, priority, retryCount + 1,
                maxRetries, retryStrategy, delayBetweenRetriesMs, dlqActivity, createdAt,
                retryCount + 1 >= maxRetries ? QueueItemStatus.DLQ : QueueItemStatus.PENDING);
    }

    public long computeDelay() {
        return switch (retryStrategy) {
            case FIXED -> delayBetweenRetriesMs;
            case EXPONENTIAL -> delayBetweenRetriesMs * (long) Math.pow(2, retryCount);
        };
    }
}

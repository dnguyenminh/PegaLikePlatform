package vn.com.fecredit.bpm.notification.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.core.queue.QueueItem;
import vn.com.fecredit.bpm.core.queue.RetryStrategy;

import java.time.Instant;
import java.util.UUID;

/**
 * Property 28: Notification Retry Bound.
 * Maximum 3 retries, after which status = FAILED (DLQ).
 *
 * <p><b>Validates: Requirements L1.3, L1.4</b>
 */
class NotificationRetryBoundPropertyTest {

    private static final int MAX_RETRIES = 3;

    @Property(tries = 100)
    @Label("P28a: After maxRetries, item moves to DLQ")
    void afterMaxRetries_itemMovesToDlq(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String payload) {

        var item = new QueueItem(
                UUID.randomUUID(), "notifications", payload, 0,
                MAX_RETRIES - 1, MAX_RETRIES, RetryStrategy.FIXED, 1000,
                "dlqHandler", Instant.now(), QueueItem.QueueItemStatus.PENDING
        );

        // One more retry should push to DLQ
        var retried = item.withRetry();
        assert retried.status() == QueueItem.QueueItemStatus.DLQ :
                "After %d retries, status should be DLQ but was %s".formatted(MAX_RETRIES, retried.status());
    }

    @Property(tries = 100)
    @Label("P28b: Before maxRetries, item stays PENDING")
    void beforeMaxRetries_itemStaysPending(
            @ForAll @IntRange(min = 0, max = 1) int currentRetry) {

        var item = new QueueItem(
                UUID.randomUUID(), "notifications", "test", 0,
                currentRetry, MAX_RETRIES, RetryStrategy.FIXED, 1000,
                "dlqHandler", Instant.now(), QueueItem.QueueItemStatus.PENDING
        );

        var retried = item.withRetry();
        assert retried.status() == QueueItem.QueueItemStatus.PENDING :
                "Before maxRetries, status should be PENDING but was %s".formatted(retried.status());
    }

    @Property(tries = 100)
    @Label("P28c: Retry count always increments by 1")
    void retryCountIncrementsBy1(
            @ForAll @IntRange(min = 0, max = 5) int currentRetry) {

        var item = new QueueItem(
                UUID.randomUUID(), "notifications", "test", 0,
                currentRetry, 10, RetryStrategy.FIXED, 1000,
                "dlqHandler", Instant.now(), QueueItem.QueueItemStatus.PENDING
        );

        var retried = item.withRetry();
        assert retried.retryCount() == currentRetry + 1 :
                "Retry count should be %d but was %d".formatted(currentRetry + 1, retried.retryCount());
    }

    @Property(tries = 100)
    @Label("P28d: Exponential backoff delay doubles each retry")
    void exponentialBackoffDoublesDelay(
            @ForAll @IntRange(min = 0, max = 5) int retryCount) {

        var item = new QueueItem(
                UUID.randomUUID(), "notifications", "test", 0,
                retryCount, 10, RetryStrategy.EXPONENTIAL, 1000,
                "dlqHandler", Instant.now(), QueueItem.QueueItemStatus.PENDING
        );

        long expectedDelay = 1000L * (long) Math.pow(2, retryCount);
        assert item.computeDelay() == expectedDelay :
                "Delay should be %d but was %d".formatted(expectedDelay, item.computeDelay());
    }
}

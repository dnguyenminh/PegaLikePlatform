package vn.com.fecredit.bpm.core.queue;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.PriorityBlockingQueue;
import java.util.function.Consumer;

/**
 * Queue Processor service (Rule-Async-QueueProcessor).
 * Supports STANDARD and PRIORITY queues with retry and DLQ.
 */
@Service
public class QueueProcessorService {

    private static final Logger log = LoggerFactory.getLogger(QueueProcessorService.class);

    private final Map<String, PriorityBlockingQueue<QueueItem>> queues = new ConcurrentHashMap<>();
    private final List<QueueItem> deadLetterQueue = Collections.synchronizedList(new ArrayList<>());
    private final Map<String, Consumer<QueueItem>> processors = new ConcurrentHashMap<>();

    public void registerProcessor(String queueName, Consumer<QueueItem> processor) {
        processors.put(queueName, processor);
        queues.computeIfAbsent(queueName, k ->
                new PriorityBlockingQueue<>(11, Comparator.comparingInt(QueueItem::priority).reversed()));
    }

    public QueueItem enqueue(String queueName, String payload, int priority,
                             int maxRetries, RetryStrategy retryStrategy,
                             long delayMs, String dlqActivity) {
        var item = new QueueItem(
                UUID.randomUUID(), queueName, payload, priority, 0,
                maxRetries, retryStrategy, delayMs, dlqActivity,
                Instant.now(), QueueItem.QueueItemStatus.PENDING
        );
        queues.computeIfAbsent(queueName, k ->
                new PriorityBlockingQueue<>(11, Comparator.comparingInt(QueueItem::priority).reversed()));
        queues.get(queueName).offer(item);
        log.info("Enqueued item {} to queue '{}' with priority {}", item.id(), queueName, priority);
        return item;
    }

    public void processNext(String queueName) {
        var queue = queues.get(queueName);
        var processor = processors.get(queueName);
        if (queue == null || processor == null) return;

        var item = queue.poll();
        if (item == null) return;

        Thread.startVirtualThread(() -> {
            try {
                processor.accept(item);
                log.info("Processed item {} from queue '{}'", item.id(), queueName);
            } catch (Exception e) {
                log.warn("Failed processing item {} (retry {}/{}): {}",
                        item.id(), item.retryCount(), item.maxRetries(), e.getMessage());
                var retried = item.withRetry();
                if (retried.status() == QueueItem.QueueItemStatus.DLQ) {
                    deadLetterQueue.add(retried);
                    log.error("Item {} moved to DLQ after {} retries", item.id(), item.maxRetries());
                } else {
                    queue.offer(retried);
                }
            }
        });
    }

    public List<QueueItem> getDeadLetterQueue() {
        return List.copyOf(deadLetterQueue);
    }

    public int queueSize(String queueName) {
        var queue = queues.get(queueName);
        return queue != null ? queue.size() : 0;
    }
}

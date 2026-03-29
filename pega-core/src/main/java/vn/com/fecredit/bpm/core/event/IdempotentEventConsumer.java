package vn.com.fecredit.bpm.core.event;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Consumer;

/**
 * Idempotent Event Consumer (GAP-011).
 * Deduplicates events by eventId to ensure at-most-once processing.
 */
@Component
public class IdempotentEventConsumer {

    private final Map<String, Instant> processedEvents = new ConcurrentHashMap<>();

    /**
     * Process an event idempotently. If eventId was already processed, skip.
     * @return true if event was processed, false if duplicate
     */
    public <T> boolean processIfNew(String eventId, T event, Consumer<T> handler) {
        if (processedEvents.containsKey(eventId)) {
            return false;
        }
        processedEvents.put(eventId, Instant.now());
        handler.accept(event);
        return true;
    }

    public boolean isProcessed(String eventId) {
        return processedEvents.containsKey(eventId);
    }
}

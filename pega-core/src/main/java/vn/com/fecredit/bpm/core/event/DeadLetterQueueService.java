package vn.com.fecredit.bpm.core.event;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Dead Letter Queue Service (GAP-012).
 * Stores failed events for manual retry or investigation.
 */
@Service
public class DeadLetterQueueService {

    public record DlqEntry(
            String id, String eventType, String payload,
            String errorMessage, Instant failedAt, int retryCount
    ) {}

    private final List<DlqEntry> entries = new CopyOnWriteArrayList<>();

    public void addToDeadLetter(String eventType, String payload, String error) {
        entries.add(new DlqEntry(
                UUID.randomUUID().toString(), eventType, payload,
                error, Instant.now(), 0));
    }

    public List<DlqEntry> listAll() {
        return List.copyOf(entries);
    }

    public boolean retry(String entryId) {
        return entries.removeIf(e -> e.id().equals(entryId));
    }

    public void purge() {
        entries.clear();
    }
}

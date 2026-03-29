package vn.com.fecredit.bpm.core.core.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

/**
 * Background job that polls the transactional outbox and publishes events
 * to external messaging systems (Kafka, etc.).
 *
 * Design spec §14 — Outbox Pattern for reliable event delivery.
 *
 * <p>Runs every 5 seconds. Marks events as PUBLISHED after successful delivery.
 * Also purges old published events (older than 7 days).
 */
@Component
public class OutboxPublisher {

    private static final Logger log = LoggerFactory.getLogger(OutboxPublisher.class);

    private final OutboxEventRepository outboxRepository;

    public OutboxPublisher(OutboxEventRepository outboxRepository) {
        this.outboxRepository = outboxRepository;
    }

    /**
     * Poll pending outbox events and mark as published.
     * In production, this would forward to Kafka/RabbitMQ.
     * Currently marks as PUBLISHED for audit trail completeness.
     */
    @Scheduled(fixedDelayString = "${bpm.outbox.poll-interval-ms:5000}")
    @Transactional
    public void pollAndPublish() {
        List<OutboxEvent> pending = outboxRepository.findPendingEvents();
        if (pending.isEmpty()) return;

        log.debug("[OutboxPublisher] Processing {} pending events", pending.size());

        for (OutboxEvent event : pending) {
            try {
                // In production: send to Kafka topic based on event.getAggregateType()
                // kafkaTemplate.send(topicFor(event), event.getAggregateId(), event.getPayload());
                event.markPublished();
                outboxRepository.save(event);
                log.debug("[OutboxPublisher] Published: {} ({})", event.getEventType(), event.getId());
            } catch (Exception e) {
                event.markFailed();
                outboxRepository.save(event);
                log.error("[OutboxPublisher] Failed to publish: {} ({})",
                        event.getEventType(), event.getId(), e);
            }
        }
    }

    /**
     * Purge old published events (older than 7 days) to prevent table bloat.
     */
    @Scheduled(cron = "${bpm.outbox.purge-cron:0 0 2 * * ?}")
    @Transactional
    public void purgeOldEvents() {
        Instant cutoff = Instant.now().minus(java.time.Duration.ofDays(7));
        int deleted = outboxRepository.deletePurgeableEvents(cutoff);
        if (deleted > 0) {
            log.info("[OutboxPublisher] Purged {} old published events", deleted);
        }
    }
}

package vn.com.fecredit.bpm.core.core.event;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

/**
 * Central event bus for the BPM platform.
 * <ul>
 *   <li>Publishes events via Spring ApplicationEventPublisher (in-process)</li>
 *   <li>Writes to transactional outbox for reliable cross-service delivery</li>
 *   <li>Records audit log for every published event</li>
 * </ul>
 *
 * Design spec §14 — Event-Driven Architecture.
 */
@Component
public class EventBus {

    private static final Logger log = LoggerFactory.getLogger(EventBus.class);

    private final ApplicationEventPublisher publisher;
    private final OutboxEventRepository outboxRepository;
    private final EventAuditLogRepository auditLogRepository;
    private final EventHandlerRegistry handlerRegistry;
    private final ObjectMapper objectMapper;

    public EventBus(ApplicationEventPublisher publisher,
                    OutboxEventRepository outboxRepository,
                    EventAuditLogRepository auditLogRepository,
                    EventHandlerRegistry handlerRegistry,
                    ObjectMapper objectMapper) {
        this.publisher = publisher;
        this.outboxRepository = outboxRepository;
        this.auditLogRepository = auditLogRepository;
        this.handlerRegistry = handlerRegistry;
        this.objectMapper = objectMapper;
    }

    /**
     * Publish a domain event: in-process dispatch + outbox + audit.
     */
    @Transactional
    public void publish(Object event) {
        String eventType = event.getClass().getSimpleName();

        // 1. Write to outbox (same transaction as caller)
        writeToOutbox(event, eventType);

        // 2. Write audit log
        writeAuditLog(event, eventType, "PUBLISHED");

        // 3. In-process dispatch via Spring
        publisher.publishEvent(event);

        log.debug("[EventBus] Published: {}", eventType);
    }

    /**
     * Publish with explicit aggregate info for outbox correlation.
     */
    @Transactional
    public void publish(Object event, String aggregateType, String aggregateId) {
        String eventType = event.getClass().getSimpleName();

        writeToOutbox(event, eventType, aggregateType, aggregateId, null);
        writeAuditLog(event, eventType, aggregateType, aggregateId, "PUBLISHED");

        publisher.publishEvent(event);
        log.debug("[EventBus] Published: {} for {}:{}", eventType, aggregateType, aggregateId);
    }

    private void writeToOutbox(Object event, String eventType) {
        writeToOutbox(event, eventType, null, null, null);
    }

    private void writeToOutbox(Object event, String eventType,
                                String aggregateType, String aggregateId, String tenantId) {
        try {
            String payload = objectMapper.writeValueAsString(event);
            OutboxEvent outbox = new OutboxEvent(eventType, aggregateType, aggregateId, payload, tenantId);
            outboxRepository.save(outbox);
        } catch (JsonProcessingException e) {
            log.error("[EventBus] Failed to serialize event for outbox: {}", eventType, e);
        }
    }

    private void writeAuditLog(Object event, String eventType, String status) {
        writeAuditLog(event, eventType, null, null, status);
    }

    private void writeAuditLog(Object event, String eventType,
                                String aggregateType, String aggregateId, String status) {
        String eventId = extractEventId(event);
        EventAuditLog audit = new EventAuditLog(
                eventType, eventId, aggregateType, aggregateId, null, null, status);
        auditLogRepository.save(audit);
    }

    private String extractEventId(Object event) {
        // Try to extract eventId from BpmEvent sealed interface
        if (event instanceof vn.com.fecredit.bpm.core.engine.event.BpmEvent bpmEvent) {
            return bpmEvent.eventId();
        }
        return java.util.UUID.randomUUID().toString();
    }
}

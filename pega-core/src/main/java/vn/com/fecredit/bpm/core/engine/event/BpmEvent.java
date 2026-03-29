package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

/**
 * Base sealed interface for all BPM platform events.
 * Uses Java 21 sealed interfaces and records for type-safe event handling.
 */
public sealed interface BpmEvent permits
        CaseEvent, WorkflowEvent, RuleEvent, SecurityEvent,
        DataEvent, AIEvent, SLAEvent, NotificationEvent {

    String eventId();
    String eventType();
    Instant timestamp();
    String correlationId();
    String operatorId();
    Map<String, Object> metadata();

    /**
     * Factory method to generate a unique event ID.
     */
    static String generateEventId() {
        return UUID.randomUUID().toString();
    }
}
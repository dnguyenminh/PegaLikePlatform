package vn.com.fecredit.bpm.core.engine.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

/**
 * Central event bus for the BPM platform.
 * Publishes domain events using Spring's ApplicationEventPublisher.
 * All handlers run asynchronously on virtual threads.
 */
@Component
public class BpmEventBus {

    private static final Logger log = LoggerFactory.getLogger(BpmEventBus.class);
    private final ApplicationEventPublisher publisher;

    public BpmEventBus(ApplicationEventPublisher publisher) {
        this.publisher = publisher;
    }

    /**
     * Publish a BPM event to all registered listeners.
     */
    public void publish(BpmEvent event) {
        log.info("[EventBus] Publishing event: {} (id={}, correlationId={})",
                event.eventType(), event.eventId(), event.correlationId());
        publisher.publishEvent(event);
    }

    /**
     * Publish with pattern matching logging for event type.
     */
    public void publishWithTrace(BpmEvent event) {
        String category = switch (event) {
            case CaseEvent e -> "CASE";
            case WorkflowEvent e -> "WORKFLOW";
            case RuleEvent e -> "RULE";
            case SecurityEvent e -> "SECURITY";
            case DataEvent e -> "DATA";
            case AIEvent e -> "AI";
            case SLAEvent e -> "SLA";
            case NotificationEvent e -> "NOTIFICATION";
        };
        log.info("[EventBus][{}] {} (id={})", category, event.eventType(), event.eventId());
        publisher.publishEvent(event);
    }
}
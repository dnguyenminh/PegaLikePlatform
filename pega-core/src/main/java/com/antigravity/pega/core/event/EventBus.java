package com.antigravity.pega.core.event;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

/**
 * Central event bus for the BPM platform.
 * Delegates to Spring's ApplicationEventPublisher so all domain events
 * are dispatched asynchronously via the Virtual Thread executor configured
 * in pega-app.
 */
@Component
public class EventBus {

    private final ApplicationEventPublisher publisher;

    public EventBus(ApplicationEventPublisher publisher) {
        this.publisher = publisher;
    }

    /**
     * Publish any domain event to all registered Spring @EventListener handlers.
     */
    public void publish(Object event) {
        publisher.publishEvent(event);
    }
}

package vn.com.fecredit.bpm.core.core.event;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.context.ApplicationEventPublisher;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit tests for enhanced EventBus — validates outbox, audit, and dispatch.
 */
class EventBusTest {

    private EventBus eventBus;

    @Mock private ApplicationEventPublisher publisher;
    @Mock private OutboxEventRepository outboxRepository;
    @Mock private EventAuditLogRepository auditLogRepository;
    private EventHandlerRegistry handlerRegistry;
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        handlerRegistry = new EventHandlerRegistry();
        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        eventBus = new EventBus(publisher, outboxRepository, auditLogRepository,
                handlerRegistry, objectMapper);
    }

    @Test
    @DisplayName("publish should dispatch event via Spring publisher")
    void publish_dispatchesViaSpring() {
        var event = new TestEvent("test-123", Instant.now());
        eventBus.publish(event);
        verify(publisher).publishEvent(event);
    }

    @Test
    @DisplayName("publish should write to outbox")
    void publish_writesToOutbox() {
        var event = new TestEvent("test-123", Instant.now());
        eventBus.publish(event);

        ArgumentCaptor<OutboxEvent> captor = ArgumentCaptor.forClass(OutboxEvent.class);
        verify(outboxRepository).save(captor.capture());

        OutboxEvent saved = captor.getValue();
        assertEquals("TestEvent", saved.getEventType());
        assertNotNull(saved.getPayload());
        assertEquals(OutboxEvent.OutboxStatus.PENDING, saved.getStatus());
    }

    @Test
    @DisplayName("publish should write audit log")
    void publish_writesAuditLog() {
        var event = new TestEvent("test-123", Instant.now());
        eventBus.publish(event);

        ArgumentCaptor<EventAuditLog> captor = ArgumentCaptor.forClass(EventAuditLog.class);
        verify(auditLogRepository).save(captor.capture());

        EventAuditLog audit = captor.getValue();
        assertEquals("TestEvent", audit.getEventType());
        assertEquals("PUBLISHED", audit.getStatus());
    }

    @Test
    @DisplayName("publish with aggregate info should include in outbox")
    void publishWithAggregate_includesInOutbox() {
        var event = new TestEvent("test-456", Instant.now());
        eventBus.publish(event, "Case", "C-10001");

        ArgumentCaptor<OutboxEvent> captor = ArgumentCaptor.forClass(OutboxEvent.class);
        verify(outboxRepository).save(captor.capture());

        OutboxEvent saved = captor.getValue();
        assertEquals("Case", saved.getAggregateType());
        assertEquals("C-10001", saved.getAggregateId());
    }

    @Test
    @DisplayName("EventHandlerRegistry tracks registered handlers")
    void handlerRegistry_tracksHandlers() {
        handlerRegistry.register("CaseCreated", "CaseService.onCaseCreated");
        handlerRegistry.register("CaseCreated", "SLAService.onCaseCreated");

        var handlers = handlerRegistry.getHandlers("CaseCreated");
        assertEquals(2, handlers.size());
        assertTrue(handlers.contains("CaseService.onCaseCreated"));
        assertTrue(handlers.contains("SLAService.onCaseCreated"));
    }

    @Test
    @DisplayName("EventHandlerRegistry returns empty for unknown event type")
    void handlerRegistry_emptyForUnknown() {
        var handlers = handlerRegistry.getHandlers("UnknownEvent");
        assertTrue(handlers.isEmpty());
    }

    record TestEvent(String id, Instant timestamp) {}
}

package vn.com.fecredit.bpm.core.core.event;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * Audit log for domain events — tracks all events published and consumed.
 */
@Entity
@Table(name = "event_audit_log")
public class EventAuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "event_type", nullable = false)
    private String eventType;

    @Column(name = "event_id")
    private String eventId;

    @Column(name = "aggregate_type")
    private String aggregateType;

    @Column(name = "aggregate_id")
    private String aggregateId;

    @Column(name = "tenant_id")
    private String tenantId;

    @Column(name = "handler_name")
    private String handlerName;

    @Column(nullable = false)
    private String status; // PUBLISHED, CONSUMED, FAILED

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "error_message")
    private String errorMessage;

    protected EventAuditLog() {}

    public EventAuditLog(String eventType, String eventId, String aggregateType,
                         String aggregateId, String tenantId, String handlerName, String status) {
        this.eventType = eventType;
        this.eventId = eventId;
        this.aggregateType = aggregateType;
        this.aggregateId = aggregateId;
        this.tenantId = tenantId;
        this.handlerName = handlerName;
        this.status = status;
    }

    public UUID getId() { return id; }
    public String getEventType() { return eventType; }
    public String getEventId() { return eventId; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
    public String getErrorMessage() { return errorMessage; }

    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    public void setStatus(String status) { this.status = status; }
}

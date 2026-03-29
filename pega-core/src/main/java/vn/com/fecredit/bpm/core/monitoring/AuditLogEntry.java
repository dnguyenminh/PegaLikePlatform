package vn.com.fecredit.bpm.core.monitoring;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * Immutable audit log entry. No UPDATE/DELETE allowed.
 */
@Entity
@Table(name = "audit_log")
public class AuditLogEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private Instant timestamp;

    @Column(name = "tenant_id")
    private String tenantId;

    @Column(name = "operator_id")
    private String operatorId;

    @Column(nullable = false)
    private String action;

    @Column(name = "resource_type")
    private String resourceType;

    @Column(name = "resource_id")
    private String resourceId;

    @Column(name = "old_value", columnDefinition = "jsonb")
    @org.hibernate.annotations.JdbcTypeCode(org.hibernate.type.SqlTypes.JSON)
    private JsonNode oldValue;

    @Column(name = "new_value", columnDefinition = "jsonb")
    @org.hibernate.annotations.JdbcTypeCode(org.hibernate.type.SqlTypes.JSON)
    private JsonNode newValue;

    @Column(name = "ip_address")
    private String ipAddress;

    @Column(name = "trace_id")
    private String traceId;

    protected AuditLogEntry() {}

    public AuditLogEntry(String tenantId, String operatorId, String action,
                         String resourceType, String resourceId,
                         JsonNode oldValue, JsonNode newValue,
                         String ipAddress, String traceId) {
        this.timestamp = Instant.now();
        this.tenantId = tenantId;
        this.operatorId = operatorId;
        this.action = action;
        this.resourceType = resourceType;
        this.resourceId = resourceId;
        this.oldValue = oldValue;
        this.newValue = newValue;
        this.ipAddress = ipAddress;
        this.traceId = traceId;
    }

    public UUID getId() { return id; }
    public Instant getTimestamp() { return timestamp; }
    public String getTenantId() { return tenantId; }
    public String getOperatorId() { return operatorId; }
    public String getAction() { return action; }
    public String getResourceType() { return resourceType; }
    public String getResourceId() { return resourceId; }
    public JsonNode getOldValue() { return oldValue; }
    public JsonNode getNewValue() { return newValue; }
    public String getIpAddress() { return ipAddress; }
    public String getTraceId() { return traceId; }
}

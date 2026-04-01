package vn.com.fecredit.bpm.case_.domain;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.TextNode;
import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.UUID;

/**
 * Immutable audit trail entry for case lifecycle events.
 * No setters — once created, a history record cannot be modified.
 */
@Entity
@Table(name = "case_history")
public class CaseHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "case_id", nullable = false, length = 20)
    private String caseId;

    @Column(name = "event_type", nullable = false, length = 50)
    private String eventType;

    @Column(name = "old_value")
    private String oldValue;

    @Column(name = "new_value")
    private String newValue;

    @Column(name = "performed_by", nullable = false, length = 100)
    private String performedBy;

    @Column(name = "performed_at")
    private Instant performedAt;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column
    private JsonNode details;

    private static final ObjectMapper SHARED_MAPPER = new ObjectMapper();

    protected CaseHistory() {}

    public CaseHistory(String caseId, String eventType, String oldValue,
                       String newValue, String performedBy, JsonNode details) {
        this.caseId = caseId;
        this.eventType = eventType;
        this.oldValue = oldValue;
        this.newValue = newValue;
        this.performedBy = performedBy;
        this.performedAt = Instant.now();
        this.details = details;
    }

    // ─── Getters only (immutable) ────────────────────────────

    public UUID getId() { return id; }
    public String getCaseId() { return caseId; }
    public String getEventType() { return eventType; }
    public String getOldValue() { return oldValue; }
    public String getNewValue() { return newValue; }
    public String getPerformedBy() { return performedBy; }
    public Instant getPerformedAt() { return performedAt; }
    public JsonNode getDetails() {
        if (details instanceof TextNode textNode) {
            try {
                JsonNode parsed = SHARED_MAPPER.readTree(textNode.asText());
                this.details = parsed;
                return parsed;
            } catch (Exception e) { /* not valid JSON — return as-is */ }
        }
        return details;
    }
}

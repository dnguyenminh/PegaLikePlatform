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
 * Case Instance entity — represents a running case.
 * ID format: C-{sequence} (e.g., C-10001).
 * case_data stored as JSONB for dynamic business data.
 * Exposed columns: status, assigned_to, work_queue, urgency, current_stage.
 */
@Entity
@Table(name = "case_instances")
public class CaseInstance {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "case_id", unique = true, nullable = false, length = 20)
    private String caseId;

    @Column(name = "case_type", nullable = false)
    private String caseType;

    @Column(name = "status", nullable = false, length = 100)
    private String status = "New";

    @Column(name = "current_stage", length = 100)
    private String currentStage;

    @Column(name = "urgency")
    private int urgency = 10;

    @Column(name = "assigned_to", length = 100)
    private String assignedTo;

    @Column(name = "work_queue", length = 100)
    private String workQueue;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "case_data", nullable = false)
    private JsonNode caseData;

    @Column(name = "parent_case_id", length = 20)
    private String parentCaseId;

    @Version
    @Column(name = "version_number")
    private Long versionNumber = 0L;

    @Column(name = "tenant_id", nullable = false)
    private UUID tenantId;

    @Column(name = "created_by", nullable = false, length = 100)
    private String createdBy;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "updated_at")
    private Instant updatedAt;

    @Column(name = "resolved_at")
    private Instant resolvedAt;

    private static final ObjectMapper SHARED_MAPPER = new ObjectMapper();

    protected CaseInstance() {}

    public CaseInstance(String caseId, String caseType, JsonNode caseData,
                        UUID tenantId, String createdBy) {
        this.caseId = caseId;
        this.caseType = caseType;
        this.caseData = caseData;
        this.tenantId = tenantId;
        this.createdBy = createdBy;
        this.status = "New";
        this.urgency = 10;
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = Instant.now();
    }

    // ─── Getters ─────────────────────────────────────────────

    public UUID getId() { return id; }
    public String getCaseId() { return caseId; }
    public String getCaseType() { return caseType; }
    public String getStatus() { return status; }
    public String getCurrentStage() { return currentStage; }
    public int getUrgency() { return urgency; }
    public String getAssignedTo() { return assignedTo; }
    public String getWorkQueue() { return workQueue; }
    public JsonNode getCaseData() {
        if (caseData instanceof TextNode textNode) {
            try {
                JsonNode parsed = SHARED_MAPPER.readTree(textNode.asText());
                this.caseData = parsed;
                return parsed;
            } catch (Exception e) { /* not valid JSON — return as-is */ }
        }
        return caseData;
    }
    public UUID getTenantId() { return tenantId; }
    public String getCreatedBy() { return createdBy; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public Instant getResolvedAt() { return resolvedAt; }
    public String getParentCaseId() { return parentCaseId; }
    public Long getVersionNumber() { return versionNumber; }

    // ─── Setters (controlled mutation) ───────────────────────

    public void setStatus(String status) { this.status = status; }
    public void setCurrentStage(String currentStage) { this.currentStage = currentStage; }
    public void setUrgency(int urgency) { this.urgency = urgency; }
    public void setAssignedTo(String assignedTo) { this.assignedTo = assignedTo; }
    public void setWorkQueue(String workQueue) { this.workQueue = workQueue; }
    public void setCaseData(JsonNode caseData) { this.caseData = caseData; }
    public void setResolvedAt(Instant resolvedAt) { this.resolvedAt = resolvedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public void setParentCaseId(String parentCaseId) { this.parentCaseId = parentCaseId; }
}

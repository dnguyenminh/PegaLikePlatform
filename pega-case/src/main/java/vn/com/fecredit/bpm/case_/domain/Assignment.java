package vn.com.fecredit.bpm.case_.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * Assignment entity — represents a work item assigned to an operator or work queue.
 * Managed independently from CaseInstance lifecycle.
 */
@Entity
@Table(name = "assignments")
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "case_id", nullable = false, length = 20)
    private String caseId;

    @Column(name = "flow_name", nullable = false)
    private String flowName;

    @Column(name = "shape_id", nullable = false, length = 100)
    private String shapeId;

    @Column(name = "assigned_to", length = 100)
    private String assignedTo;

    @Column(name = "work_queue", length = 100)
    private String workQueue;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private AssignmentStatus status = AssignmentStatus.OPEN;

    @Column(name = "flow_action")
    private String flowAction;

    @Column(name = "sla_rule")
    private String slaRule;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "completed_at")
    private Instant completedAt;

    protected Assignment() {}

    public Assignment(String caseId, String flowName, String shapeId) {
        this.caseId = caseId;
        this.flowName = flowName;
        this.shapeId = shapeId;
        this.status = AssignmentStatus.OPEN;
        this.createdAt = Instant.now();
    }

    // ─── Getters ─────────────────────────────────────────────

    public UUID getId() { return id; }
    public String getCaseId() { return caseId; }
    public String getFlowName() { return flowName; }
    public String getShapeId() { return shapeId; }
    public String getAssignedTo() { return assignedTo; }
    public String getWorkQueue() { return workQueue; }
    public AssignmentStatus getStatus() { return status; }
    public String getFlowAction() { return flowAction; }
    public String getSlaRule() { return slaRule; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getCompletedAt() { return completedAt; }

    // ─── Setters ─────────────────────────────────────────────

    public void setAssignedTo(String assignedTo) { this.assignedTo = assignedTo; }
    public void setWorkQueue(String workQueue) { this.workQueue = workQueue; }
    public void setStatus(AssignmentStatus status) { this.status = status; }
    public void setFlowAction(String flowAction) { this.flowAction = flowAction; }
    public void setSlaRule(String slaRule) { this.slaRule = slaRule; }
    public void setCompletedAt(Instant completedAt) { this.completedAt = completedAt; }
}

package vn.com.fecredit.bpm.sla.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * SLA Instance entity — tracks an SLA timer attached to an assignment.
 * Maps to the {@code sla_instances} table.
 *
 * <p>Enhanced with escalation tracking: escalation count, urgency, goal/deadline flags,
 * repeating passed-deadline support, and multi-level SLA (case/stage/step).
 *
 * @see SLAStatus
 */
@Entity
@Table(name = "sla_instances",
       indexes = {
           @Index(name = "idx_sla_assignment", columnList = "assignment_id")
       })
public class SLAInstance {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "assignment_id", nullable = false)
    private UUID assignmentId;

    @Column(name = "sla_rule_name", nullable = false)
    private String slaRuleName;

    @Column(name = "goal_at")
    private Instant goalAt;

    @Column(name = "deadline_at")
    private Instant deadlineAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private SLAStatus status = SLAStatus.ACTIVE;

    @Column(name = "paused_at")
    private Instant pausedAt;

    @Column(name = "elapsed_ms", nullable = false)
    private long elapsedMs = 0L;

    @Column(name = "escalation_count")
    private int escalationCount = 0;

    @Column(name = "current_urgency")
    private int currentUrgency = 0;

    @Column(name = "goal_reached")
    private boolean goalReached = false;

    @Column(name = "deadline_reached")
    private boolean deadlineReached = false;

    @Column(name = "next_passed_deadline_at")
    private Instant nextPassedDeadlineAt;

    @Column(name = "case_id")
    private String caseId;

    @Column(name = "sla_level", length = 20)
    private String slaLevel = "STEP";

    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = Instant.now();
        }
    }

    // ── Getters & Setters ──────────────────────────────────────

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getAssignmentId() { return assignmentId; }
    public void setAssignmentId(UUID assignmentId) { this.assignmentId = assignmentId; }

    public String getSlaRuleName() { return slaRuleName; }
    public void setSlaRuleName(String slaRuleName) { this.slaRuleName = slaRuleName; }

    public Instant getGoalAt() { return goalAt; }
    public void setGoalAt(Instant goalAt) { this.goalAt = goalAt; }

    public Instant getDeadlineAt() { return deadlineAt; }
    public void setDeadlineAt(Instant deadlineAt) { this.deadlineAt = deadlineAt; }

    public SLAStatus getStatus() { return status; }
    public void setStatus(SLAStatus status) { this.status = status; }

    public Instant getPausedAt() { return pausedAt; }
    public void setPausedAt(Instant pausedAt) { this.pausedAt = pausedAt; }

    public long getElapsedMs() { return elapsedMs; }
    public void setElapsedMs(long elapsedMs) { this.elapsedMs = elapsedMs; }

    public int getEscalationCount() { return escalationCount; }
    public void setEscalationCount(int escalationCount) { this.escalationCount = escalationCount; }

    public int getCurrentUrgency() { return currentUrgency; }
    public void setCurrentUrgency(int currentUrgency) { this.currentUrgency = currentUrgency; }

    public boolean isGoalReached() { return goalReached; }
    public void setGoalReached(boolean goalReached) { this.goalReached = goalReached; }

    public boolean isDeadlineReached() { return deadlineReached; }
    public void setDeadlineReached(boolean deadlineReached) { this.deadlineReached = deadlineReached; }

    public Instant getNextPassedDeadlineAt() { return nextPassedDeadlineAt; }
    public void setNextPassedDeadlineAt(Instant nextPassedDeadlineAt) { this.nextPassedDeadlineAt = nextPassedDeadlineAt; }

    public String getCaseId() { return caseId; }
    public void setCaseId(String caseId) { this.caseId = caseId; }

    public String getSlaLevel() { return slaLevel; }
    public void setSlaLevel(String slaLevel) { this.slaLevel = slaLevel; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}

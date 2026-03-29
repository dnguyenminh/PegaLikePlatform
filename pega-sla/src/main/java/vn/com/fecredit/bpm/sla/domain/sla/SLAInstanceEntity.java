package vn.com.fecredit.bpm.sla.domain.sla;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * SLA Instance Entity — theo dõi trạng thái SLA của một case cụ thể.
 * Lưu trữ thời gian bắt đầu, pause/resume, elapsed time và trạng thái.
 */
@Entity
@Table(name = "sla_instances",
       indexes = {
           @Index(name = "idx_sla_instances_case_id", columnList = "case_id"),
           @Index(name = "idx_sla_instances_status",  columnList = "status")
       })
public class SLAInstanceEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "sla_definition_id")
    private Long slaDefinitionId;

    @Column(name = "case_id", nullable = false)
    private String caseId;

    @Column(name = "assignment_id")
    private String assignmentId;

    /**
     * Trạng thái: Active, Paused, Met (đạt goal), Breached (vi phạm deadline), Stopped
     */
    @Column(nullable = false)
    private String status = "Active";

    @Column(name = "started_at", nullable = false)
    private Instant startedAt;

    @Column(name = "paused_at")
    private Instant pausedAt;

    @Column(name = "resumed_at")
    private Instant resumedAt;

    /** Thời điểm deadline goal */
    @Column(name = "goal_deadline")
    private Instant goalDeadline;

    /** Thời điểm deadline chính */
    @Column(name = "deadline")
    private Instant deadline;

    /** Thời điểm passed deadline */
    @Column(name = "passed_deadline")
    private Instant passedDeadline;

    /** Thời điểm đạt goal (nếu có) */
    @Column(name = "goal_met_at")
    private Instant goalMetAt;

    /** Thời điểm vi phạm deadline (nếu có) */
    @Column(name = "breached_at")
    private Instant breachedAt;

    /** Tổng số giây đã trôi qua (không tính thời gian pause) */
    @Column(name = "elapsed_seconds", nullable = false)
    private long elapsedSeconds = 0L;

    @Column(name = "created_at")
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        if (startedAt == null) startedAt = Instant.now();
        createdAt = Instant.now();
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getSlaDefinitionId() { return slaDefinitionId; }
    public void setSlaDefinitionId(Long slaDefinitionId) { this.slaDefinitionId = slaDefinitionId; }
    public String getCaseId() { return caseId; }
    public void setCaseId(String caseId) { this.caseId = caseId; }
    public String getAssignmentId() { return assignmentId; }
    public void setAssignmentId(String assignmentId) { this.assignmentId = assignmentId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getStartedAt() { return startedAt; }
    public void setStartedAt(Instant startedAt) { this.startedAt = startedAt; }
    public Instant getPausedAt() { return pausedAt; }
    public void setPausedAt(Instant pausedAt) { this.pausedAt = pausedAt; }
    public Instant getResumedAt() { return resumedAt; }
    public void setResumedAt(Instant resumedAt) { this.resumedAt = resumedAt; }
    public Instant getGoalDeadline() { return goalDeadline; }
    public void setGoalDeadline(Instant goalDeadline) { this.goalDeadline = goalDeadline; }
    public Instant getDeadline() { return deadline; }
    public void setDeadline(Instant deadline) { this.deadline = deadline; }
    public Instant getPassedDeadline() { return passedDeadline; }
    public void setPassedDeadline(Instant passedDeadline) { this.passedDeadline = passedDeadline; }
    public Instant getGoalMetAt() { return goalMetAt; }
    public void setGoalMetAt(Instant goalMetAt) { this.goalMetAt = goalMetAt; }
    public Instant getBreachedAt() { return breachedAt; }
    public void setBreachedAt(Instant breachedAt) { this.breachedAt = breachedAt; }
    public long getElapsedSeconds() { return elapsedSeconds; }
    public void setElapsedSeconds(long elapsedSeconds) { this.elapsedSeconds = elapsedSeconds; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}

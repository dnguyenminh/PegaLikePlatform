package vn.com.fecredit.bpm.sla.domain.sla;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * SLA Definition - equivalent to Pega's Rule-Obj-SLA.
 * Defines service level agreements with Goal, Deadline, and Passed Deadline intervals.
 */
@Entity
@Table(name = "sla_definition")
public class SLADefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 500)
    private String description;

    /** SLA type: Assignment, Case, Stage */
    @Column(nullable = false)
    private String slaType = "Assignment";

    // Goal Interval
    /** Goal interval value */
    private int goalIntervalValue = 4;

    /** Goal interval unit: Hours, Days, Minutes */
    private String goalIntervalUnit = "Hours";

    /** Goal urgency increment (0-100) */
    private int goalUrgencyIncrement = 10;

    // Deadline Interval
    /** Deadline interval value */
    private int deadlineIntervalValue = 8;

    /** Deadline interval unit: Hours, Days, Minutes */
    private String deadlineIntervalUnit = "Hours";

    /** Deadline urgency increment (0-100) */
    private int deadlineUrgencyIncrement = 20;

    // Passed Deadline
    /** Passed Deadline repeat interval value */
    private int passedDeadlineIntervalValue = 2;

    /** Passed Deadline interval unit */
    private String passedDeadlineIntervalUnit = "Hours";

    /** Passed Deadline urgency increment */
    private int passedDeadlineUrgencyIncrement = 5;

    /** Maximum number of passed deadline escalations */
    private int maxEscalations = 5;

    /**
     * JSON escalation actions:
     * {
     *   "onGoal": [{"action": "Notify", "to": ".pxAssignedOperator"}],
     *   "onDeadline": [{"action": "Reassign", "to": "Manager"}, {"action": "Notify", "to": "Manager"}],
     *   "onPassedDeadline": [{"action": "Escalate", "to": "SeniorManager"}]
     * }
     */
    @Column(columnDefinition = "TEXT")
    private String escalationActionsJson;

    /** Whether to use business calendar for SLA calculation */
    private boolean useBusinessCalendar = true;

    /** Business calendar reference */
    private String businessCalendar;

    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;

    @PrePersist
    protected void onCreate() {
        createdAt = Instant.now();
        updatedAt = Instant.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getSlaType() { return slaType; }
    public void setSlaType(String slaType) { this.slaType = slaType; }
    public int getGoalIntervalValue() { return goalIntervalValue; }
    public void setGoalIntervalValue(int goalIntervalValue) { this.goalIntervalValue = goalIntervalValue; }
    public String getGoalIntervalUnit() { return goalIntervalUnit; }
    public void setGoalIntervalUnit(String goalIntervalUnit) { this.goalIntervalUnit = goalIntervalUnit; }
    public int getGoalUrgencyIncrement() { return goalUrgencyIncrement; }
    public void setGoalUrgencyIncrement(int goalUrgencyIncrement) { this.goalUrgencyIncrement = goalUrgencyIncrement; }
    public int getDeadlineIntervalValue() { return deadlineIntervalValue; }
    public void setDeadlineIntervalValue(int deadlineIntervalValue) { this.deadlineIntervalValue = deadlineIntervalValue; }
    public String getDeadlineIntervalUnit() { return deadlineIntervalUnit; }
    public void setDeadlineIntervalUnit(String deadlineIntervalUnit) { this.deadlineIntervalUnit = deadlineIntervalUnit; }
    public int getDeadlineUrgencyIncrement() { return deadlineUrgencyIncrement; }
    public void setDeadlineUrgencyIncrement(int deadlineUrgencyIncrement) { this.deadlineUrgencyIncrement = deadlineUrgencyIncrement; }
    public int getPassedDeadlineIntervalValue() { return passedDeadlineIntervalValue; }
    public void setPassedDeadlineIntervalValue(int passedDeadlineIntervalValue) { this.passedDeadlineIntervalValue = passedDeadlineIntervalValue; }
    public String getPassedDeadlineIntervalUnit() { return passedDeadlineIntervalUnit; }
    public void setPassedDeadlineIntervalUnit(String passedDeadlineIntervalUnit) { this.passedDeadlineIntervalUnit = passedDeadlineIntervalUnit; }
    public int getPassedDeadlineUrgencyIncrement() { return passedDeadlineUrgencyIncrement; }
    public void setPassedDeadlineUrgencyIncrement(int passedDeadlineUrgencyIncrement) { this.passedDeadlineUrgencyIncrement = passedDeadlineUrgencyIncrement; }
    public int getMaxEscalations() { return maxEscalations; }
    public void setMaxEscalations(int maxEscalations) { this.maxEscalations = maxEscalations; }
    public String getEscalationActionsJson() { return escalationActionsJson; }
    public void setEscalationActionsJson(String escalationActionsJson) { this.escalationActionsJson = escalationActionsJson; }
    public boolean isUseBusinessCalendar() { return useBusinessCalendar; }
    public void setUseBusinessCalendar(boolean useBusinessCalendar) { this.useBusinessCalendar = useBusinessCalendar; }
    public String getBusinessCalendar() { return businessCalendar; }
    public void setBusinessCalendar(String businessCalendar) { this.businessCalendar = businessCalendar; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}
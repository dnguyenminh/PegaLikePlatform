package vn.com.fecredit.bpm.sla.domain.sla;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * SLA Definition Entity — định nghĩa SLA cho một loại case.
 * Lưu trữ goal, deadline, passed-deadline theo giờ và các action tương ứng.
 */
@Entity
@Table(name = "sla_definitions",
       uniqueConstraints = @UniqueConstraint(columnNames = {"name", "case_type_name"}))
public class SLADefinitionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "case_type_name", nullable = false)
    private String caseTypeName;

    /** Số giờ để đạt goal */
    @Column(name = "goal_hours")
    private Double goalHours;

    /** Số giờ deadline */
    @Column(name = "deadline_hours")
    private Double deadlineHours;

    /** Số giờ passed-deadline */
    @Column(name = "passed_deadline_hours")
    private Double passedDeadlineHours;

    /** Múi giờ tính SLA */
    @Column(nullable = false)
    private String timezone = "UTC";

    /** Có dùng service calendar không */
    @Column(name = "use_service_calendar", nullable = false)
    private boolean useServiceCalendar = false;

    /** Tên service calendar (nếu useServiceCalendar = true) */
    @Column(name = "service_calendar_name")
    private String serviceCalendarName;

    /** JSON action khi đạt goal */
    @Column(name = "goal_action_json", columnDefinition = "TEXT")
    private String goalActionJson;

    /** JSON action khi đến deadline */
    @Column(name = "deadline_action_json", columnDefinition = "TEXT")
    private String deadlineActionJson;

    /** JSON action khi passed deadline */
    @Column(name = "passed_deadline_action_json", columnDefinition = "TEXT")
    private String passedDeadlineActionJson;

    @Column(name = "created_at")
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = Instant.now();
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCaseTypeName() { return caseTypeName; }
    public void setCaseTypeName(String caseTypeName) { this.caseTypeName = caseTypeName; }
    public Double getGoalHours() { return goalHours; }
    public void setGoalHours(Double goalHours) { this.goalHours = goalHours; }
    public Double getDeadlineHours() { return deadlineHours; }
    public void setDeadlineHours(Double deadlineHours) { this.deadlineHours = deadlineHours; }
    public Double getPassedDeadlineHours() { return passedDeadlineHours; }
    public void setPassedDeadlineHours(Double passedDeadlineHours) { this.passedDeadlineHours = passedDeadlineHours; }
    public String getTimezone() { return timezone; }
    public void setTimezone(String timezone) { this.timezone = timezone; }
    public boolean isUseServiceCalendar() { return useServiceCalendar; }
    public void setUseServiceCalendar(boolean useServiceCalendar) { this.useServiceCalendar = useServiceCalendar; }
    public String getServiceCalendarName() { return serviceCalendarName; }
    public void setServiceCalendarName(String serviceCalendarName) { this.serviceCalendarName = serviceCalendarName; }
    public String getGoalActionJson() { return goalActionJson; }
    public void setGoalActionJson(String goalActionJson) { this.goalActionJson = goalActionJson; }
    public String getDeadlineActionJson() { return deadlineActionJson; }
    public void setDeadlineActionJson(String deadlineActionJson) { this.deadlineActionJson = deadlineActionJson; }
    public String getPassedDeadlineActionJson() { return passedDeadlineActionJson; }
    public void setPassedDeadlineActionJson(String passedDeadlineActionJson) { this.passedDeadlineActionJson = passedDeadlineActionJson; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}

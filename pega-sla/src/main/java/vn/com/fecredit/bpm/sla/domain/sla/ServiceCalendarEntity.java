package vn.com.fecredit.bpm.sla.domain.sla;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Service Calendar Entity — lịch làm việc dùng để tính SLA theo giờ hành chính.
 * Hỗ trợ múi giờ, giờ bắt đầu/kết thúc, ngày làm việc và ngày nghỉ lễ.
 */
@Entity
@Table(name = "service_calendars")
public class ServiceCalendarEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    /** Múi giờ (VD: "Asia/Ho_Chi_Minh", "UTC") */
    @Column(nullable = false)
    private String timezone = "UTC";

    /** Giờ bắt đầu làm việc (0-23) */
    @Column(name = "work_start_hour", nullable = false)
    private int workStartHour = 9;

    /** Giờ kết thúc làm việc (0-23) */
    @Column(name = "work_end_hour", nullable = false)
    private int workEndHour = 17;

    /**
     * JSON array các ngày làm việc trong tuần (1=Thứ 2, 7=Chủ nhật).
     * Mặc định: [1,2,3,4,5] (Thứ 2 đến Thứ 6)
     */
    @Column(name = "work_days_json", nullable = false, columnDefinition = "TEXT")
    private String workDaysJson = "[1,2,3,4,5]";

    /**
     * JSON array các ngày nghỉ lễ (định dạng "YYYY-MM-DD").
     * VD: ["2025-01-01", "2025-04-30"]
     */
    @Column(name = "holidays_json", columnDefinition = "TEXT")
    private String holidaysJson = "[]";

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
    public String getTimezone() { return timezone; }
    public void setTimezone(String timezone) { this.timezone = timezone; }
    public int getWorkStartHour() { return workStartHour; }
    public void setWorkStartHour(int workStartHour) { this.workStartHour = workStartHour; }
    public int getWorkEndHour() { return workEndHour; }
    public void setWorkEndHour(int workEndHour) { this.workEndHour = workEndHour; }
    public String getWorkDaysJson() { return workDaysJson; }
    public void setWorkDaysJson(String workDaysJson) { this.workDaysJson = workDaysJson; }
    public String getHolidaysJson() { return holidaysJson; }
    public void setHolidaysJson(String holidaysJson) { this.holidaysJson = holidaysJson; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}

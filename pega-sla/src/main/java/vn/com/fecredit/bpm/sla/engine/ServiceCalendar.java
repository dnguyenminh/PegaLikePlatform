package vn.com.fecredit.bpm.sla.engine;

import vn.com.fecredit.bpm.sla.domain.sla.ServiceCalendarEntity;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.*;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * ServiceCalendar — tính toán deadline SLA theo giờ hành chính, ngày nghỉ và múi giờ.
 * Chỉ tính thời gian làm việc thực tế (bỏ qua giờ ngoài giờ hành chính và ngày nghỉ).
 */
public class ServiceCalendar {

    private static final Logger log = LoggerFactory.getLogger(ServiceCalendar.class);

    private final ZoneId zoneId;
    private final int workStartHour;
    private final int workEndHour;
    private final Set<DayOfWeek> workDays;
    private final Set<LocalDate> holidays;

    /**
     * Tạo ServiceCalendar từ entity.
     *
     * @param entity ServiceCalendarEntity từ database
     */
    public ServiceCalendar(ServiceCalendarEntity entity) {
        this.zoneId = ZoneId.of(entity.getTimezone());
        this.workStartHour = entity.getWorkStartHour();
        this.workEndHour = entity.getWorkEndHour();
        this.workDays = parseWorkDays(entity.getWorkDaysJson());
        this.holidays = parseHolidays(entity.getHolidaysJson());
    }

    /**
     * Constructor trực tiếp (dùng cho test).
     */
    public ServiceCalendar(ZoneId zoneId, int workStartHour, int workEndHour,
                            Set<DayOfWeek> workDays, Set<LocalDate> holidays) {
        this.zoneId = zoneId;
        this.workStartHour = workStartHour;
        this.workEndHour = workEndHour;
        this.workDays = workDays;
        this.holidays = holidays;
    }

    /**
     * Tính deadline bằng cách cộng thêm số giờ làm việc vào thời điểm bắt đầu.
     * Bỏ qua giờ ngoài giờ hành chính và ngày nghỉ.
     *
     * @param startTime  thời điểm bắt đầu
     * @param workHours  số giờ làm việc cần cộng thêm
     * @return thời điểm deadline
     */
    public Instant addWorkingHours(Instant startTime, double workHours) {
        if (workHours <= 0) return startTime;

        ZonedDateTime current = startTime.atZone(zoneId);
        double remainingMinutes = workHours * 60.0;

        // Nếu bắt đầu ngoài giờ làm việc, nhảy đến đầu ngày làm việc tiếp theo
        current = advanceToWorkingTime(current);

        while (remainingMinutes > 0) {
            // Tính số phút còn lại trong ngày làm việc hiện tại
            ZonedDateTime endOfWorkDay = current.withHour(workEndHour).withMinute(0).withSecond(0).withNano(0);
            long minutesLeftToday = Duration.between(current, endOfWorkDay).toMinutes();

            if (minutesLeftToday <= 0) {
                // Hết giờ làm việc hôm nay, chuyển sang ngày tiếp theo
                current = advanceToNextWorkDay(current);
                continue;
            }

            if (remainingMinutes <= minutesLeftToday) {
                // Deadline nằm trong ngày hôm nay
                current = current.plusMinutes((long) remainingMinutes);
                remainingMinutes = 0;
            } else {
                // Cần sang ngày tiếp theo
                remainingMinutes -= minutesLeftToday;
                current = advanceToNextWorkDay(current);
            }
        }

        return current.toInstant();
    }

    /**
     * Kiểm tra thời điểm có phải giờ làm việc không.
     *
     * @param instant thời điểm cần kiểm tra
     * @return true nếu là giờ làm việc
     */
    public boolean isWorkingTime(Instant instant) {
        ZonedDateTime zdt = instant.atZone(zoneId);
        LocalDate date = zdt.toLocalDate();
        int hour = zdt.getHour();

        return isWorkingDay(date) && hour >= workStartHour && hour < workEndHour;
    }

    /**
     * Kiểm tra ngày có phải ngày làm việc không (không phải cuối tuần và không phải ngày nghỉ lễ).
     */
    public boolean isWorkingDay(LocalDate date) {
        DayOfWeek dow = date.getDayOfWeek();
        return workDays.contains(dow) && !holidays.contains(date);
    }

    // ==================== Private helpers ====================

    /**
     * Nếu thời điểm hiện tại ngoài giờ làm việc, nhảy đến đầu ngày làm việc tiếp theo.
     */
    private ZonedDateTime advanceToWorkingTime(ZonedDateTime current) {
        LocalDate date = current.toLocalDate();
        int hour = current.getHour();

        // Nếu không phải ngày làm việc hoặc sau giờ làm việc
        if (!isWorkingDay(date) || hour >= workEndHour) {
            return advanceToNextWorkDay(current);
        }

        // Nếu trước giờ làm việc
        if (hour < workStartHour) {
            return current.withHour(workStartHour).withMinute(0).withSecond(0).withNano(0);
        }

        return current;
    }

    /**
     * Nhảy đến đầu ngày làm việc tiếp theo.
     */
    private ZonedDateTime advanceToNextWorkDay(ZonedDateTime current) {
        ZonedDateTime next = current.plusDays(1)
                .withHour(workStartHour).withMinute(0).withSecond(0).withNano(0);

        // Tìm ngày làm việc tiếp theo (tối đa 14 ngày để tránh vòng lặp vô hạn)
        int maxDays = 14;
        while (!isWorkingDay(next.toLocalDate()) && maxDays-- > 0) {
            next = next.plusDays(1);
        }

        return next;
    }

    /**
     * Parse JSON array ngày làm việc: [1,2,3,4,5] → Set<DayOfWeek>
     * 1=Thứ 2, 2=Thứ 3, .., 7=Chủ nhật (theo ISO-8601)
     */
    private Set<DayOfWeek> parseWorkDays(String json) {
        if (json == null || json.isBlank()) {
            return Set.of(DayOfWeek.MONDAY, DayOfWeek.TUESDAY, DayOfWeek.WEDNESDAY,
                          DayOfWeek.THURSDAY, DayOfWeek.FRIDAY);
        }
        try {
            // Parse đơn giản: loại bỏ [ ] và split theo ,
            String cleaned = json.replaceAll("[\\[\\]\\s]", "");
            return java.util.Arrays.stream(cleaned.split(","))
                    .filter(s -> !s.isBlank())
                    .map(s -> DayOfWeek.of(Integer.parseInt(s.trim())))
                    .collect(Collectors.toSet());
        } catch (Exception e) {
            log.warn("Không thể parse work_days_json: {}, dùng mặc định T2-T6", json);
            return Set.of(DayOfWeek.MONDAY, DayOfWeek.TUESDAY, DayOfWeek.WEDNESDAY,
                          DayOfWeek.THURSDAY, DayOfWeek.FRIDAY);
        }
    }

    /**
     * Parse JSON array ngày nghỉ lễ: ["2025-01-01", "2025-04-30"] → Set<LocalDate>
     */
    private Set<LocalDate> parseHolidays(String json) {
        if (json == null || json.isBlank() || json.equals("[]")) {
            return Set.of();
        }
        try {
            String cleaned = json.replaceAll("[\\[\\]\"\\s]", "");
            return java.util.Arrays.stream(cleaned.split(","))
                    .filter(s -> !s.isBlank())
                    .map(s -> LocalDate.parse(s.trim()))
                    .collect(Collectors.toSet());
        } catch (Exception e) {
            log.warn("Không thể parse holidays_json: {}, bỏ qua ngày nghỉ lễ", json);
            return Set.of();
        }
    }

    // Getters cho test
    public ZoneId getZoneId() { return zoneId; }
    public int getWorkStartHour() { return workStartHour; }
    public int getWorkEndHour() { return workEndHour; }
    public Set<DayOfWeek> getWorkDays() { return workDays; }
}

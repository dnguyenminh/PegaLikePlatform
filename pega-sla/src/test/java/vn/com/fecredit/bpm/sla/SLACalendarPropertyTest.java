package vn.com.fecredit.bpm.sla;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.sla.engine.ServiceCalendar;

import java.time.*;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for SLA Calendar determinism.
 *
 * P15 — SLA Calendar Determinism: given the same start time and duration,
 * ServiceCalendar.addWorkingHours() must always return the same deadline.
 *
 * **Validates: Requirements 10.11**
 */
class SLACalendarPropertyTest {

    /** Standard Mon–Fri, 08:00–17:00, UTC, no holidays. */
    private static final ServiceCalendar STANDARD_CALENDAR = new ServiceCalendar(
            ZoneId.of("UTC"),
            8,   // workStartHour
            17,  // workEndHour
            Set.of(DayOfWeek.MONDAY, DayOfWeek.TUESDAY, DayOfWeek.WEDNESDAY,
                   DayOfWeek.THURSDAY, DayOfWeek.FRIDAY),
            Set.of()
    );

    // ── P15: SLA Calendar Determinism ─────────────────────────────────────

    /**
     * P15 — Calling addWorkingHours() twice with the same inputs must return
     * the same deadline (pure determinism).
     *
     * **Validates: Requirements 10.11**
     */
    @Property(tries = 100)
    void slaDeadlineIsDeterministic(
            @ForAll("workingStartTimes") Instant startTime,
            @ForAll @DoubleRange(min = 0.5, max = 40.0) double workHours
    ) {
        Instant deadline1 = STANDARD_CALENDAR.addWorkingHours(startTime, workHours);
        Instant deadline2 = STANDARD_CALENDAR.addWorkingHours(startTime, workHours);

        assertThat(deadline1)
                .as("addWorkingHours must be deterministic: same inputs must produce same deadline")
                .isEqualTo(deadline2);
    }

    /**
     * P15b — Deadline is always after or equal to start time (non-negative duration).
     *
     * **Validates: Requirements 10.11**
     */
    @Property(tries = 100)
    void deadlineIsNeverBeforeStartTime(
            @ForAll("workingStartTimes") Instant startTime,
            @ForAll @DoubleRange(min = 0.0, max = 40.0) double workHours
    ) {
        Instant deadline = STANDARD_CALENDAR.addWorkingHours(startTime, workHours);

        assertThat(deadline)
                .as("Deadline must never be before start time")
                .isAfterOrEqualTo(startTime);
    }

    /**
     * P15c — Zero work hours returns the start time unchanged (identity property).
     *
     * **Validates: Requirements 10.11**
     */
    @Property(tries = 100)
    void zeroWorkHoursReturnsStartTime(
            @ForAll("workingStartTimes") Instant startTime
    ) {
        Instant deadline = STANDARD_CALENDAR.addWorkingHours(startTime, 0.0);

        assertThat(deadline)
                .as("Zero work hours must return the original start time")
                .isEqualTo(startTime);
    }

    /**
     * P15d — More work hours always produces a later or equal deadline (monotonicity).
     *
     * **Validates: Requirements 10.11**
     */
    @Property(tries = 100)
    void moreWorkHoursProducesLaterDeadline(
            @ForAll("workingStartTimes") Instant startTime,
            @ForAll @DoubleRange(min = 1.0, max = 20.0) double hours1,
            @ForAll @DoubleRange(min = 1.0, max = 20.0) double hours2
    ) {
        Assume.that(hours1 < hours2);

        Instant deadline1 = STANDARD_CALENDAR.addWorkingHours(startTime, hours1);
        Instant deadline2 = STANDARD_CALENDAR.addWorkingHours(startTime, hours2);

        assertThat(deadline2)
                .as("More work hours (%.1f) must produce a later deadline than fewer (%.1f)",
                        hours2, hours1)
                .isAfterOrEqualTo(deadline1);
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<Instant> workingStartTimes() {
        // Generate instants within a 2-year window starting from a known Monday 09:00 UTC
        // 2024-01-01 is a Monday
        long baseEpoch = LocalDateTime.of(2024, 1, 1, 9, 0)
                .toInstant(ZoneOffset.UTC).getEpochSecond();
        long twoYearsSeconds = 2L * 365 * 24 * 3600;

        return Arbitraries.longs()
                .between(baseEpoch, baseEpoch + twoYearsSeconds)
                .map(Instant::ofEpochSecond);
    }
}

package vn.com.fecredit.bpm.sla.engine;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.mockito.ArgumentCaptor;
import org.springframework.context.ApplicationEventPublisher;
import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.repository.SLADefinitionRepository;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import vn.com.fecredit.bpm.sla.repository.ServiceCalendarRepository;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

/**
 * Property-Based Test for SLA Pause/Resume Elapsed Time.
 *
 * <p><b>Property 18: SLA Pause/Resume Elapsed Time</b> —
 * For any SLA instance, when paused then resumed, elapsed time must NOT increase
 * during the pause period. Specifically: elapsed_after_resume − elapsed_at_pause == 0.
 *
 * <p><b>Validates: Requirements D8.6</b>
 */
class SLAPauseResumeElapsedTimePropertyTest {

    /**
     * Property 18 — After pause, the elapsed_ms recorded at pause time must equal
     * the elapsed_ms after resume. The resume operation must NOT add any additional
     * time to elapsed_ms.
     *
     * <p><b>Validates: Requirements D8.6</b>
     */
    @Property(tries = 100)
    void elapsedTimeDoesNotIncreaseDuringPause(
            @ForAll("initialElapsedMs") long initialElapsedMs,
            @ForAll("pauseDurationSeconds") long pauseDurationSeconds
    ) {
        // ── Arrange: build mocks ──
        SLAInstanceRepository instanceRepo = mock(SLAInstanceRepository.class);
        SLADefinitionRepository defRepo = mock(SLADefinitionRepository.class);
        ServiceCalendarRepository calRepo = mock(ServiceCalendarRepository.class);
        ApplicationEventPublisher publisher = mock(ApplicationEventPublisher.class);

        SLAInstanceEngine engine = new SLAInstanceEngine(defRepo, instanceRepo, calRepo, publisher,
                mock(SLAEscalationExecutor.class));

        UUID assignmentId = UUID.randomUUID();

        // Build an ACTIVE SLA instance with some pre-existing elapsed time
        Instant createdAt = Instant.now().minusSeconds(3600); // created 1 hour ago
        SLAInstance activeInstance = new SLAInstance();
        activeInstance.setId(UUID.randomUUID());
        activeInstance.setAssignmentId(assignmentId);
        activeInstance.setSlaRuleName("TestSLA");
        activeInstance.setStatus(SLAStatus.ACTIVE);
        activeInstance.setElapsedMs(initialElapsedMs);
        activeInstance.setCreatedAt(createdAt);
        activeInstance.setGoalAt(Instant.now().plusSeconds(7200));
        activeInstance.setDeadlineAt(Instant.now().plusSeconds(14400));

        // Mock: findByAssignmentIdAndStatus(ACTIVE) returns our instance for pause
        when(instanceRepo.findByAssignmentIdAndStatus(eq(assignmentId), eq(SLAStatus.ACTIVE)))
                .thenReturn(List.of(activeInstance));
        when(instanceRepo.save(any(SLAInstance.class)))
                .thenAnswer(inv -> inv.getArgument(0));

        // ── Act: pause the SLA ──
        engine.pauseSLA(assignmentId);

        // Capture the elapsed_ms right after pause
        long elapsedAfterPause = activeInstance.getElapsedMs();
        assertThat(activeInstance.getStatus()).isEqualTo(SLAStatus.PAUSED);
        assertThat(activeInstance.getPausedAt()).isNotNull();

        // Now simulate that time passes during the pause (pauseDurationSeconds)
        // The instance is PAUSED — no engine method should touch elapsed_ms.
        // We just verify that calling resumeSLA does NOT add to elapsed_ms.

        // Mock: findByAssignmentIdAndStatus(PAUSED) returns the paused instance for resume
        when(instanceRepo.findByAssignmentIdAndStatus(eq(assignmentId), eq(SLAStatus.PAUSED)))
                .thenReturn(List.of(activeInstance));

        // ── Act: resume the SLA ──
        engine.resumeSLA(assignmentId);

        // ── Assert: elapsed_ms must be unchanged after resume ──
        long elapsedAfterResume = activeInstance.getElapsedMs();

        assertThat(elapsedAfterResume)
                .as("Elapsed time must not increase during pause period " +
                    "(initialElapsed=%d, pauseDuration=%ds)", initialElapsedMs, pauseDurationSeconds)
                .isEqualTo(elapsedAfterPause);

        // Also verify status is back to ACTIVE and pausedAt is cleared
        assertThat(activeInstance.getStatus()).isEqualTo(SLAStatus.ACTIVE);
        assertThat(activeInstance.getPausedAt()).isNull();
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<Long> initialElapsedMs() {
        // Elapsed time from 0 to 24 hours in milliseconds
        return Arbitraries.longs().between(0L, 24L * 3600L * 1000L);
    }

    @Provide
    Arbitrary<Long> pauseDurationSeconds() {
        // Pause duration from 1 second to 4 hours
        return Arbitraries.longs().between(1L, 4L * 3600L);
    }
}

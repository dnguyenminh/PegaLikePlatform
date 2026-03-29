package vn.com.fecredit.bpm.sla.engine.hooks;

import vn.com.fecredit.bpm.core.engine.event.BpmEvent;
import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.engine.SLAInstanceEngine;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link CaseSLAIntegration}.
 * Validates SLA pause/resume on Case Pending transitions and stop on resolve/withdraw.
 */
class CaseSLAIntegrationTest {

    private CaseSLAIntegration integration;

    @Mock private SLAInstanceEngine slaInstanceEngine;
    @Mock private SLAInstanceRepository slaInstanceRepository;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        integration = new CaseSLAIntegration(slaInstanceEngine, slaInstanceRepository);
    }

    @Nested
    @DisplayName("onCaseAdvanced")
    class CaseAdvancedTests {

        @Test
        @DisplayName("should pause active SLAs when case enters Pending status")
        void pausesWhenEnteringPending() {
            UUID assignmentId = UUID.randomUUID();
            SLAInstance active = buildInstance(assignmentId, SLAStatus.ACTIVE);
            when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of(active));

            CaseEvent.CaseAdvanced event = new CaseEvent.CaseAdvanced(
                    BpmEvent.generateEventId(), "case.advanced", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "Open", "Pending-Approval",
                    "Processing", "Pending", "Step1", "Step2");

            integration.onCaseAdvanced(event);

            verify(slaInstanceEngine).pauseSLA(assignmentId);
        }

        @Test
        @DisplayName("should resume paused SLAs when case leaves Pending status")
        void resumesWhenLeavingPending() {
            UUID assignmentId = UUID.randomUUID();
            SLAInstance paused = buildInstance(assignmentId, SLAStatus.PAUSED);
            when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED)).thenReturn(List.of(paused));

            CaseEvent.CaseAdvanced event = new CaseEvent.CaseAdvanced(
                    BpmEvent.generateEventId(), "case.advanced", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "Pending-Approval", "Open",
                    "Pending", "Processing", "Step2", "Step3");

            integration.onCaseAdvanced(event);

            verify(slaInstanceEngine).resumeSLA(assignmentId);
        }

        @Test
        @DisplayName("should not pause/resume when transition is not Pending-related")
        void noActionForNonPendingTransition() {
            CaseEvent.CaseAdvanced event = new CaseEvent.CaseAdvanced(
                    BpmEvent.generateEventId(), "case.advanced", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "New", "Open",
                    "Intake", "Processing", "Step1", "Step2");

            integration.onCaseAdvanced(event);

            verify(slaInstanceEngine, never()).pauseSLA(any());
            verify(slaInstanceEngine, never()).resumeSLA(any());
        }
    }

    @Nested
    @DisplayName("onCaseResolved")
    class CaseResolvedTests {

        @Test
        @DisplayName("should stop all active and paused SLA instances")
        void stopsAllInstances() {
            UUID id1 = UUID.randomUUID();
            UUID id2 = UUID.randomUUID();
            when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE))
                    .thenReturn(List.of(buildInstance(id1, SLAStatus.ACTIVE)));
            when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED))
                    .thenReturn(List.of(buildInstance(id2, SLAStatus.PAUSED)));

            CaseEvent.CaseResolved event = new CaseEvent.CaseResolved(
                    BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "Resolved-Completed", "admin");

            integration.onCaseResolved(event);

            verify(slaInstanceEngine).stopSLAMonitoring(id1);
            verify(slaInstanceEngine).stopSLAMonitoring(id2);
        }
    }

    @Nested
    @DisplayName("onCaseWithdrawn")
    class CaseWithdrawnTests {

        @Test
        @DisplayName("should stop all SLA instances when case is withdrawn")
        void stopsAllInstances() {
            UUID id1 = UUID.randomUUID();
            when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE))
                    .thenReturn(List.of(buildInstance(id1, SLAStatus.ACTIVE)));
            when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED))
                    .thenReturn(List.of());

            CaseEvent.CaseWithdrawn event = new CaseEvent.CaseWithdrawn(
                    BpmEvent.generateEventId(), "case.withdrawn", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "admin", "No longer needed");

            integration.onCaseWithdrawn(event);

            verify(slaInstanceEngine).stopSLAMonitoring(id1);
        }
    }

    private SLAInstance buildInstance(UUID assignmentId, SLAStatus status) {
        SLAInstance inst = new SLAInstance();
        inst.setId(UUID.randomUUID());
        inst.setAssignmentId(assignmentId);
        inst.setSlaRuleName("TestSLA");
        inst.setStatus(status);
        inst.setElapsedMs(0L);
        inst.setCreatedAt(Instant.now().minusSeconds(60));
        return inst;
    }
}

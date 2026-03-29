package vn.com.fecredit.bpm.sla.service;

import vn.com.fecredit.bpm.core.engine.event.BpmEvent;
import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.domain.sla.SLADefinitionEntity;
import vn.com.fecredit.bpm.sla.engine.SLAInstanceEngine;
import vn.com.fecredit.bpm.sla.repository.SLADefinitionRepository;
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
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link SLAServiceImpl}.
 * Validates: Requirements A14.2, D8.1-D8.6.
 */
class SLAServiceImplTest {

    private SLAServiceImpl slaService;

    @Mock private SLAInstanceEngine slaInstanceEngine;
    @Mock private SLADefinitionRepository slaDefinitionRepository;
    @Mock private SLAInstanceRepository slaInstanceRepository;

    private static final UUID ASSIGNMENT_ID = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        slaService = new SLAServiceImpl(slaInstanceEngine, slaDefinitionRepository, slaInstanceRepository);
    }

    @Nested
    @DisplayName("attachSLA")
    class AttachSLATests {

        @Test
        @DisplayName("should look up definition by name and delegate to engine")
        void attachSLA_delegatesToEngine() {
            SLADefinitionEntity def = new SLADefinitionEntity();
            def.setId(42L);
            def.setName("StandardSLA");
            def.setCaseTypeName("Work-Loan");

            SLAInstance expected = new SLAInstance();
            expected.setId(UUID.randomUUID());
            expected.setAssignmentId(ASSIGNMENT_ID);
            expected.setSlaRuleName("StandardSLA");
            expected.setStatus(SLAStatus.ACTIVE);

            when(slaDefinitionRepository.findByName("StandardSLA")).thenReturn(Optional.of(def));
            when(slaInstanceEngine.attachSLA(ASSIGNMENT_ID, "StandardSLA", 42L)).thenReturn(expected);

            SLAInstance result = slaService.attachSLA(ASSIGNMENT_ID, "StandardSLA");

            assertEquals(expected, result);
            verify(slaInstanceEngine).attachSLA(ASSIGNMENT_ID, "StandardSLA", 42L);
        }

        @Test
        @DisplayName("should throw when SLA definition not found")
        void attachSLA_throwsWhenNotFound() {
            when(slaDefinitionRepository.findByName("NonExistent")).thenReturn(Optional.empty());

            assertThrows(IllegalArgumentException.class,
                    () -> slaService.attachSLA(ASSIGNMENT_ID, "NonExistent"));

            verify(slaInstanceEngine, never()).attachSLA(any(), any(), any());
        }
    }

    @Nested
    @DisplayName("pauseSLA / resumeSLA")
    class PauseResumeSLATests {

        @Test
        @DisplayName("pauseSLA should delegate to engine")
        void pauseSLA_delegatesToEngine() {
            slaService.pauseSLA(ASSIGNMENT_ID);
            verify(slaInstanceEngine).pauseSLA(ASSIGNMENT_ID);
        }

        @Test
        @DisplayName("resumeSLA should delegate to engine")
        void resumeSLA_delegatesToEngine() {
            slaService.resumeSLA(ASSIGNMENT_ID);
            verify(slaInstanceEngine).resumeSLA(ASSIGNMENT_ID);
        }
    }

    @Nested
    @DisplayName("checkAndEscalate")
    class CheckAndEscalateTests {

        @Test
        @DisplayName("should delegate to engine")
        void checkAndEscalate_delegatesToEngine() {
            slaService.checkAndEscalate();
            verify(slaInstanceEngine).checkAndEscalate();
        }
    }

    @Nested
    @DisplayName("Event Listeners")
    class EventListenerTests {

        @Test
        @DisplayName("onCaseAssigned should not throw")
        void onCaseAssigned_logsEvent() {
            CaseEvent.CaseAssigned event = new CaseEvent.CaseAssigned(
                    BpmEvent.generateEventId(), "case.assigned", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "operator1", "queue1", "ToWorklist");

            assertDoesNotThrow(() -> slaService.onCaseAssigned(event));
        }

        @Test
        @DisplayName("onCaseResolved should stop all active and paused SLA instances")
        void onCaseResolved_stopsAllSLAInstances() {
            UUID assignmentId1 = UUID.randomUUID();
            UUID assignmentId2 = UUID.randomUUID();

            SLAInstance active = buildInstance(assignmentId1, SLAStatus.ACTIVE);
            SLAInstance paused = buildInstance(assignmentId2, SLAStatus.PAUSED);

            when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of(active));
            when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED)).thenReturn(List.of(paused));

            CaseEvent.CaseResolved event = new CaseEvent.CaseResolved(
                    BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "Resolved-Completed", "admin");

            slaService.onCaseResolved(event);

            verify(slaInstanceEngine).stopSLAMonitoring(assignmentId1);
            verify(slaInstanceEngine).stopSLAMonitoring(assignmentId2);
        }

        @Test
        @DisplayName("onCaseResolved with no active instances should not call engine")
        void onCaseResolved_noInstances() {
            when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of());
            when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED)).thenReturn(List.of());

            CaseEvent.CaseResolved event = new CaseEvent.CaseResolved(
                    BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                    "C-10001", "admin", Map.of(),
                    "C-10001", "Resolved-Completed", "admin");

            slaService.onCaseResolved(event);

            verify(slaInstanceEngine, never()).stopSLAMonitoring(any());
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

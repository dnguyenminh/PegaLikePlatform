package vn.com.fecredit.bpm.sla.engine;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.domain.sla.SLADefinitionEntity;
import vn.com.fecredit.bpm.sla.repository.SLADefinitionRepository;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import vn.com.fecredit.bpm.sla.repository.ServiceCalendarRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.context.ApplicationEventPublisher;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit tests for SLAInstanceEngine — validates escalation, urgency, and repeating passed-deadline.
 */
class SLAInstanceEngineTest {

    private SLAInstanceEngine engine;

    @Mock private SLADefinitionRepository slaDefinitionRepository;
    @Mock private SLAInstanceRepository slaInstanceRepository;
    @Mock private ServiceCalendarRepository serviceCalendarRepository;
    @Mock private ApplicationEventPublisher eventPublisher;
    @Mock private SLAEscalationExecutor escalationExecutor;

    private static final UUID ASSIGNMENT_ID = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        engine = new SLAInstanceEngine(
                slaDefinitionRepository, slaInstanceRepository,
                serviceCalendarRepository, eventPublisher, escalationExecutor);
    }

    private SLADefinitionEntity buildDef(double goalHours, double deadlineHours) {
        SLADefinitionEntity def = new SLADefinitionEntity();
        def.setId(1L);
        def.setName("TestSLA");
        def.setCaseTypeName("TestCase");
        def.setGoalHours(goalHours);
        def.setDeadlineHours(deadlineHours);
        def.setPassedDeadlineHours(1.0);
        def.setUseServiceCalendar(false);
        return def;
    }

    private SLAInstance buildActiveInstance(UUID assignmentId, Instant deadlineAt) {
        SLAInstance inst = new SLAInstance();
        inst.setId(UUID.randomUUID());
        inst.setAssignmentId(assignmentId);
        inst.setSlaRuleName("TestSLA");
        inst.setStatus(SLAStatus.ACTIVE);
        inst.setGoalAt(deadlineAt.minusSeconds(3600));
        inst.setDeadlineAt(deadlineAt);
        inst.setElapsedMs(0L);
        inst.setEscalationCount(0);
        inst.setCurrentUrgency(0);
        inst.setCreatedAt(Instant.now().minusSeconds(60));
        return inst;
    }

    @Test
    void attachSLA_createsActiveInstance() {
        SLADefinitionEntity def = buildDef(4.0, 8.0);
        when(slaDefinitionRepository.findById(1L)).thenReturn(Optional.of(def));
        when(serviceCalendarRepository.findByName(any())).thenReturn(Optional.empty());

        ArgumentCaptor<SLAInstance> captor = ArgumentCaptor.forClass(SLAInstance.class);
        when(slaInstanceRepository.save(captor.capture())).thenAnswer(inv -> {
            SLAInstance e = inv.getArgument(0);
            if (e.getId() == null) e.setId(UUID.randomUUID());
            return e;
        });

        SLAInstance result = engine.attachSLA(ASSIGNMENT_ID, "TestSLA", 1L);

        SLAInstance saved = captor.getValue();
        assertEquals(SLAStatus.ACTIVE, saved.getStatus());
        assertEquals(ASSIGNMENT_ID, saved.getAssignmentId());
        assertEquals("TestSLA", saved.getSlaRuleName());
        assertEquals(0L, saved.getElapsedMs());
        assertEquals(0, saved.getEscalationCount());
        assertEquals(0, saved.getCurrentUrgency());
        assertNotNull(saved.getGoalAt());
        assertNotNull(saved.getDeadlineAt());
        verify(eventPublisher).publishEvent(any(SLAInstanceEngine.SLATimerStartedEvent.class));
    }

    @Test
    void serviceCalendarConsistency_sameInputSameOutput() {
        when(serviceCalendarRepository.findByName(any())).thenReturn(Optional.empty());
        Instant start = Instant.parse("2025-01-15T08:00:00Z");
        Instant result1 = engine.calculateDeadline(start, 4.0, null);
        Instant result2 = engine.calculateDeadline(start, 4.0, null);
        assertEquals(result1, result2, "calculateDeadline must be deterministic");
    }

    @Test
    void serviceCalendarConsistency_deadlineAfterStart() {
        when(serviceCalendarRepository.findByName(any())).thenReturn(Optional.empty());
        Instant start = Instant.now();
        Instant deadline = engine.calculateDeadline(start, 8.0, null);
        assertTrue(deadline.isAfter(start), "Deadline must be after start time");
    }

    @Test
    void stopSLA_beforeDeadline_statusCompleted() {
        Instant futureDeadline = Instant.now().plusSeconds(3600);
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, futureDeadline);

        when(slaInstanceRepository.findByAssignmentIdAndStatus(ASSIGNMENT_ID, SLAStatus.ACTIVE))
                .thenReturn(List.of(instance));
        when(slaInstanceRepository.findByAssignmentIdAndStatus(ASSIGNMENT_ID, SLAStatus.PAUSED))
                .thenReturn(List.of());

        ArgumentCaptor<SLAInstance> captor = ArgumentCaptor.forClass(SLAInstance.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.stopSLAMonitoring(ASSIGNMENT_ID);

        SLAInstance saved = captor.getValue();
        assertEquals(SLAStatus.COMPLETED, saved.getStatus());
    }

    @Test
    void stopSLA_afterDeadline_statusBreached() {
        Instant pastDeadline = Instant.now().minusSeconds(3600);
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, pastDeadline);

        when(slaInstanceRepository.findByAssignmentIdAndStatus(ASSIGNMENT_ID, SLAStatus.ACTIVE))
                .thenReturn(List.of(instance));
        when(slaInstanceRepository.findByAssignmentIdAndStatus(ASSIGNMENT_ID, SLAStatus.PAUSED))
                .thenReturn(List.of());

        ArgumentCaptor<SLAInstance> captor = ArgumentCaptor.forClass(SLAInstance.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.stopSLAMonitoring(ASSIGNMENT_ID);

        SLAInstance saved = captor.getValue();
        assertEquals(SLAStatus.BREACHED, saved.getStatus());
    }

    @Test
    void pauseSLA_setsStatusPausedAndAccumulatesElapsed() {
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, Instant.now().plusSeconds(7200));
        instance.setCreatedAt(Instant.now().minusSeconds(120));

        when(slaInstanceRepository.findByAssignmentIdAndStatus(ASSIGNMENT_ID, SLAStatus.ACTIVE))
                .thenReturn(List.of(instance));

        ArgumentCaptor<SLAInstance> captor = ArgumentCaptor.forClass(SLAInstance.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.pauseSLA(ASSIGNMENT_ID);

        SLAInstance saved = captor.getValue();
        assertEquals(SLAStatus.PAUSED, saved.getStatus());
        assertNotNull(saved.getPausedAt());
        assertTrue(saved.getElapsedMs() > 0, "Elapsed ms should be accumulated");
    }

    @Test
    void resumeSLA_setsStatusActiveAndShiftsDeadlines() {
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, Instant.now().plusSeconds(7200));
        instance.setStatus(SLAStatus.PAUSED);
        Instant pausedAt = Instant.now().minusSeconds(60);
        instance.setPausedAt(pausedAt);
        instance.setElapsedMs(60_000L);
        Instant originalDeadline = instance.getDeadlineAt();

        when(slaInstanceRepository.findByAssignmentIdAndStatus(ASSIGNMENT_ID, SLAStatus.PAUSED))
                .thenReturn(List.of(instance));

        ArgumentCaptor<SLAInstance> captor = ArgumentCaptor.forClass(SLAInstance.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.resumeSLA(ASSIGNMENT_ID);

        SLAInstance resumed = captor.getValue();
        assertEquals(SLAStatus.ACTIVE, resumed.getStatus());
        assertNull(resumed.getPausedAt(), "pausedAt should be cleared after resume");
        // Deadline should be shifted forward by ~60 seconds
        assertTrue(resumed.getDeadlineAt().isAfter(originalDeadline),
                "Deadline should be shifted forward after resume");
    }

    @Test
    void checkAndEscalate_goalReached_incrementsUrgency() {
        Instant pastGoal = Instant.now().minusSeconds(60);
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, Instant.now().plusSeconds(3600));
        instance.setGoalAt(pastGoal);
        instance.setGoalReached(false);

        SLADefinitionEntity def = buildDef(1.0, 8.0);
        when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of(instance));
        when(slaDefinitionRepository.findByName("TestSLA")).thenReturn(Optional.of(def));
        when(slaInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        engine.checkAndEscalate();

        assertTrue(instance.isGoalReached());
        assertTrue(instance.getCurrentUrgency() > 0, "Urgency should increase after goal");
        verify(eventPublisher).publishEvent(any(SLAInstanceEngine.SLAGoalReachedEvent.class));
        verify(escalationExecutor).executeActions(any(), eq(instance), eq("GOAL"));
    }

    @Test
    void checkAndEscalate_deadlineReached_executesEscalation() {
        Instant pastDeadline = Instant.now().minusSeconds(60);
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, pastDeadline);
        instance.setGoalReached(true); // goal already reached
        instance.setCurrentUrgency(10);

        SLADefinitionEntity def = buildDef(1.0, 2.0);
        when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of(instance));
        when(slaDefinitionRepository.findByName("TestSLA")).thenReturn(Optional.of(def));
        when(slaInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        engine.checkAndEscalate();

        assertTrue(instance.isDeadlineReached());
        assertTrue(instance.getCurrentUrgency() > 10, "Urgency should increase after deadline");
        verify(eventPublisher).publishEvent(any(SLAInstanceEngine.SLADeadlineReachedEvent.class));
        verify(escalationExecutor).executeActions(any(), eq(instance), eq("DEADLINE"));
    }

    @Test
    void checkAndEscalate_passedDeadline_repeatsAndIncrementsCount() {
        Instant pastDeadline = Instant.now().minusSeconds(7200);
        SLAInstance instance = buildActiveInstance(ASSIGNMENT_ID, pastDeadline);
        instance.setGoalReached(true);
        instance.setDeadlineReached(true);
        instance.setNextPassedDeadlineAt(Instant.now().minusSeconds(60));
        instance.setEscalationCount(1);
        instance.setCurrentUrgency(30);

        SLADefinitionEntity def = buildDef(1.0, 2.0);
        def.setPassedDeadlineHours(1.0);
        when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of(instance));
        when(slaDefinitionRepository.findByName("TestSLA")).thenReturn(Optional.of(def));
        when(slaInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        engine.checkAndEscalate();

        assertEquals(2, instance.getEscalationCount());
        assertTrue(instance.getCurrentUrgency() > 30);
        assertNotNull(instance.getNextPassedDeadlineAt(), "Next passed deadline should be scheduled");
        verify(eventPublisher).publishEvent(any(SLAInstanceEngine.SLAPassedDeadlineEvent.class));
        verify(escalationExecutor).executeActions(any(), eq(instance), eq("PASSED_DEADLINE"));
    }
}

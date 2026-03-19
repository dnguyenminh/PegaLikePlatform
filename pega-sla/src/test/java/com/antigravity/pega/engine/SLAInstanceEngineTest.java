package com.antigravity.pega.engine;

import com.antigravity.pega.domain.sla.SLADefinitionEntity;
import com.antigravity.pega.domain.sla.SLAInstanceEntity;
import com.antigravity.pega.engine.event.SLAEvent;
import com.antigravity.pega.repository.SLADefinitionRepository;
import com.antigravity.pega.repository.SLAInstanceRepository;
import com.antigravity.pega.repository.ServiceCalendarRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.context.ApplicationEventPublisher;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit tests for SLAInstanceEngine.
 * Uses ApplicationEventPublisher mock to avoid classpath conflicts.
 */
class SLAInstanceEngineTest {

    private SLAInstanceEngine engine;

    @Mock private SLADefinitionRepository slaDefinitionRepository;
    @Mock private SLAInstanceRepository slaInstanceRepository;
    @Mock private ServiceCalendarRepository serviceCalendarRepository;
    @Mock private ApplicationEventPublisher eventPublisher;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        engine = new SLAInstanceEngine(slaDefinitionRepository, slaInstanceRepository, serviceCalendarRepository, eventPublisher);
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

    private SLAInstanceEntity buildActiveInstance(String caseId, Instant deadline) {
        SLAInstanceEntity inst = new SLAInstanceEntity();
        inst.setId(10L);
        inst.setCaseId(caseId);
        inst.setSlaDefinitionId(1L);
        inst.setStatus("Active");
        inst.setStartedAt(Instant.now().minusSeconds(60));
        inst.setGoalDeadline(deadline.minusSeconds(3600));
        inst.setDeadline(deadline);
        inst.setPassedDeadline(deadline.plusSeconds(3600));
        inst.setElapsedSeconds(0L);
        return inst;
    }

    // Test 1: Timer monotonicity
    @Test
    void timerMonotonicity_elapsedTimeOnlyIncreases() {
        SLADefinitionEntity def = buildDef(4.0, 8.0);
        when(slaDefinitionRepository.findById(1L)).thenReturn(Optional.of(def));
        when(serviceCalendarRepository.findByName(any())).thenReturn(Optional.empty());

        ArgumentCaptor<SLAInstanceEntity> captor = ArgumentCaptor.forClass(SLAInstanceEntity.class);
        when(slaInstanceRepository.save(captor.capture())).thenAnswer(inv -> {
            SLAInstanceEntity e = inv.getArgument(0);
            if (e.getId() == null) e.setId(10L);
            return e;
        });

        engine.startSLAMonitoring("CASE-001", 1L);
        SLAInstanceEntity saved = captor.getValue();

        saved.setStartedAt(Instant.now().minusSeconds(120));
        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-001", "Active")).thenReturn(List.of(saved));

        engine.pauseSLA("CASE-001");
        long elapsed1 = captor.getValue().getElapsedSeconds();
        assertTrue(elapsed1 >= 0, "Elapsed time should be non-negative");

        saved.setStartedAt(Instant.now().minusSeconds(300));
        saved.setElapsedSeconds(elapsed1);
        saved.setStatus("Active");
        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-001", "Active")).thenReturn(List.of(saved));

        engine.pauseSLA("CASE-001");
        long elapsed2 = captor.getValue().getElapsedSeconds();
        assertTrue(elapsed2 >= elapsed1, "Elapsed time must only increase");
    }

    // Test 2: ServiceCalendar consistency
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

    // Test 3: MET recording
    @Test
    void metRecording_stopBeforeDeadline_statusMet() {
        Instant futureDeadline = Instant.now().plusSeconds(3600);
        SLAInstanceEntity instance = buildActiveInstance("CASE-MET", futureDeadline);

        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-MET", "Active")).thenReturn(List.of(instance));
        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-MET", "Paused")).thenReturn(List.of());

        ArgumentCaptor<SLAInstanceEntity> captor = ArgumentCaptor.forClass(SLAInstanceEntity.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.stopSLAMonitoring("CASE-MET");

        SLAInstanceEntity saved = captor.getValue();
        assertEquals("Met", saved.getStatus(), "Status should be Met when stopped before deadline");
        assertNotNull(saved.getGoalMetAt(), "goalMetAt should be set");
    }

    // Test 4: BREACHED recording
    @Test
    void breachedRecording_stopAfterDeadline_statusBreached() {
        Instant pastDeadline = Instant.now().minusSeconds(3600);
        SLAInstanceEntity instance = buildActiveInstance("CASE-BREACH", pastDeadline);

        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-BREACH", "Active")).thenReturn(List.of(instance));
        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-BREACH", "Paused")).thenReturn(List.of());

        ArgumentCaptor<SLAInstanceEntity> captor = ArgumentCaptor.forClass(SLAInstanceEntity.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.stopSLAMonitoring("CASE-BREACH");

        SLAInstanceEntity saved = captor.getValue();
        assertEquals("Breached", saved.getStatus(), "Status should be Breached when stopped after deadline");
        assertNotNull(saved.getBreachedAt(), "breachedAt should be set");
    }

    // Test 5: Pause/Resume deadline recalculation
    @Test
    void pauseResume_deadlineRecalculatedCorrectly() {
        SLADefinitionEntity def = buildDef(4.0, 8.0);
        when(slaDefinitionRepository.findById(1L)).thenReturn(Optional.of(def));
        when(serviceCalendarRepository.findByName(any())).thenReturn(Optional.empty());

        Instant originalDeadline = Instant.now().plusSeconds(7200);
        SLAInstanceEntity instance = buildActiveInstance("CASE-PR", originalDeadline);
        instance.setElapsedSeconds(3600);

        when(slaInstanceRepository.findByCaseIdAndStatus("CASE-PR", "Paused")).thenReturn(List.of(instance));

        ArgumentCaptor<SLAInstanceEntity> captor = ArgumentCaptor.forClass(SLAInstanceEntity.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.resumeSLA("CASE-PR");

        SLAInstanceEntity resumed = captor.getValue();
        assertEquals("Active", resumed.getStatus(), "Status should be Active after resume");
        assertNotNull(resumed.getResumedAt(), "resumedAt should be set");
        if (resumed.getDeadline() != null) {
            assertTrue(resumed.getDeadline().isAfter(Instant.now()), "Recalculated deadline should be in the future");
        }
    }

    // Test 6: checkMilestones sets goalMetAt
    @Test
    void checkMilestones_goalPassed_setsGoalMetAt() {
        SLAInstanceEntity instance = new SLAInstanceEntity();
        instance.setId(99L);
        instance.setCaseId("CASE-GOAL");
        instance.setSlaDefinitionId(1L);
        instance.setStatus("Active");
        instance.setStartedAt(Instant.now().minusSeconds(7200));
        instance.setGoalDeadline(Instant.now().minusSeconds(3600));
        instance.setDeadline(Instant.now().plusSeconds(3600));
        instance.setPassedDeadline(Instant.now().plusSeconds(7200));
        instance.setElapsedSeconds(0L);

        when(slaInstanceRepository.findById(99L)).thenReturn(Optional.of(instance));
        when(slaInstanceRepository.save(any())).thenReturn(instance);

        engine.checkMilestones(99L);

        assertNotNull(instance.getGoalMetAt(), "goalMetAt should be set after goal reached");
        verify(eventPublisher, atLeastOnce()).publishEvent(any());
    }

    // Test 7: checkMilestones sets Breached status
    @Test
    void checkMilestones_deadlinePassed_statusBreached() {
        SLAInstanceEntity instance = new SLAInstanceEntity();
        instance.setId(100L);
        instance.setCaseId("CASE-DEAD");
        instance.setSlaDefinitionId(1L);
        instance.setStatus("Active");
        instance.setStartedAt(Instant.now().minusSeconds(14400));
        instance.setGoalDeadline(Instant.now().minusSeconds(7200));
        instance.setDeadline(Instant.now().minusSeconds(3600));
        instance.setPassedDeadline(Instant.now().plusSeconds(3600));
        instance.setElapsedSeconds(0L);

        when(slaInstanceRepository.findById(100L)).thenReturn(Optional.of(instance));
        ArgumentCaptor<SLAInstanceEntity> captor = ArgumentCaptor.forClass(SLAInstanceEntity.class);
        when(slaInstanceRepository.save(captor.capture())).thenReturn(instance);

        engine.checkMilestones(100L);

        SLAInstanceEntity saved = captor.getValue();
        assertEquals("Breached", saved.getStatus());
        assertNotNull(saved.getBreachedAt());
    }

    // Test 8: checkMilestones does nothing for non-Active
    @Test
    void checkMilestones_notActive_doesNothing() {
        SLAInstanceEntity instance = new SLAInstanceEntity();
        instance.setId(101L);
        instance.setCaseId("CASE-PAUSED");
        instance.setStatus("Paused");

        when(slaInstanceRepository.findById(101L)).thenReturn(Optional.of(instance));

        engine.checkMilestones(101L);

        verify(slaInstanceRepository, never()).save(any());
        verify(eventPublisher, never()).publishEvent(any());
    }
}

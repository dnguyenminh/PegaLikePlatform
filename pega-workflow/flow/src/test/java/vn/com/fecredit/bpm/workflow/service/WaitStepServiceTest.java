package vn.com.fecredit.bpm.workflow.service;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowInstance;
import vn.com.fecredit.bpm.workflow.engine.WorkflowEngine;
import vn.com.fecredit.bpm.core.engine.event.BpmEvent;
import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.workflow.repository.FlowInstanceRepository;
import vn.com.fecredit.bpm.workflow.repository.WaitStepRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

class WaitStepServiceTest {

    private WaitStepService waitStepService;

    @Mock
    private FlowInstanceRepository flowInstanceRepository;

    @Mock
    private WaitStepRepository waitStepRepository;

    @Mock
    private WorkflowEngine workflowEngine;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        waitStepService = new WaitStepService(flowInstanceRepository, waitStepRepository, workflowEngine);
    }

    @Test
    void shouldResumeFlowIfStatusMatches() {
        // Arrange
        String caseId = "CASE-1";
        String status = "Resolved-Completed";
        
        CaseEvent.CaseResolved event = new CaseEvent.CaseResolved(
                "evt-123", "case.resolved", Instant.now(), 
                caseId, "admin", Map.of(), caseId, status, "admin");

        FlowInstance instance = new FlowInstance();
        instance.setId(100L);
        instance.setWaitType("CASE_DEPENDENCY");
        instance.setWaitCondition(status);

        when(flowInstanceRepository.findByCaseIdAndIsWaitingTrue(caseId))
                .thenReturn(List.of(instance));

        // Act
        waitStepService.onCaseEvent(event);

        // Assert
        // Resumption happens in a virtual thread, so we might need a tiny sleep or use verify with timeout
        verify(workflowEngine, timeout(1000)).advanceFlow(eq(100L), anyString(), anyString());
    }

    @Test
    void shouldNotResumeFlowIfStatusDoesNotMatch() {
        // Arrange
        String caseId = "CASE-1";
        String status = "Resolved-Completed";
        
        CaseEvent.CaseResolved event = new CaseEvent.CaseResolved(
                "evt-123", "case.resolved", Instant.now(), 
                caseId, "admin", Map.of(), caseId, "Resolved-Rejected", "admin");

        FlowInstance instance = new FlowInstance();
        instance.setId(100L);
        instance.setWaitType("CASE_DEPENDENCY");
        instance.setWaitCondition(status);

        when(flowInstanceRepository.findByCaseIdAndIsWaitingTrue(caseId))
                .thenReturn(List.of(instance));

        // Act
        waitStepService.onCaseEvent(event);

        // Assert
        verify(workflowEngine, never()).advanceFlow(anyLong(), anyString(), anyString());
    }

    @Test
    void shouldResumeIfConditionIsNull() {
        // Arrange
        String caseId = "CASE-1";
        CaseEvent.CaseResolved event = new CaseEvent.CaseResolved(
                "evt-123", "case.resolved", Instant.now(), 
                caseId, "admin", Map.of(), caseId, "Anything", "admin");

        FlowInstance instance = new FlowInstance();
        instance.setId(100L);
        instance.setWaitType("CASE_DEPENDENCY");
        instance.setWaitCondition(null); // Null means resume on any resolution

        when(flowInstanceRepository.findByCaseIdAndIsWaitingTrue(caseId))
                .thenReturn(List.of(instance));

        // Act
        waitStepService.onCaseEvent(event);

        // Assert
        verify(workflowEngine, timeout(1000)).advanceFlow(eq(100L), anyString(), anyString());
    }
}

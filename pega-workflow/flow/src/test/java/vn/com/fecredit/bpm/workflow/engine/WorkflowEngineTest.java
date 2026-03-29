package vn.com.fecredit.bpm.workflow.engine;

import vn.com.fecredit.bpm.workflow.domain.workflow.*;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.workflow.repository.*;
import vn.com.fecredit.bpm.workflow.service.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("WorkflowEngine — Unit Tests")
class WorkflowEngineTest {

    @Mock FlowInstanceRepository flowInstanceRepository;
    @Mock BpmEventBus eventBus;
    @Mock FlowDefinitionService definitionService;
    @Mock FlowHistoryService historyService;
    @Mock WaitStepService waitStepService;

    WorkflowEngine engine;
    FlowDefinition sampleFlowDef;

    @BeforeEach
    void setUp() {
        engine = new WorkflowEngine(
                flowInstanceRepository, eventBus,
                definitionService, historyService, waitStepService);

        sampleFlowDef = FlowDefinition.builder()
                .id(1L)
                .name("LoanApprovalFlow")
                .rulesetName("Banking")
                .rulesetVersion("1.0")
                .shapesJson("[]")
                .connectorsJson("[]")
                .build();
    }

    // ─── startFlow ────────────────────────────────────────────────────────────

    @Test
    @DisplayName("startFlow — tạo FlowInstance với status=Active và currentShape=start")
    void startFlow_createsActiveInstance() {
        when(definitionService.getFlowDefinition(1L)).thenReturn(sampleFlowDef);
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> {
            FlowInstance fi = inv.getArgument(0);
            fi.setId(100L);
            return fi;
        });

        FlowInstance result = engine.startFlow(1L, "C-1", "op-001");

        assertThat(result.getStatus()).isEqualTo("Active");
        assertThat(result.getCurrentShapeId()).isEqualTo("start");
        assertThat(result.getCaseId()).isEqualTo("C-1");
    }

    @Test
    @DisplayName("startFlow — publish FlowStarted event")
    void startFlow_publishesEvent() {
        when(definitionService.getFlowDefinition(1L)).thenReturn(sampleFlowDef);
        FlowInstance[] savedRef = new FlowInstance[1];
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> {
            FlowInstance fi = inv.getArgument(0);
            fi.setId(100L);
            savedRef[0] = fi;
            return fi;
        });
        // Stub findById để virtual thread processFlow không ném exception và publish FlowErrored
        when(flowInstanceRepository.findById(100L)).thenAnswer(inv -> Optional.ofNullable(savedRef[0]));

        engine.startFlow(1L, "C-1", "op-001");

        // Đợi virtual thread hoàn thành
        try { Thread.sleep(100); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }

        verify(eventBus, atLeastOnce()).publishWithTrace(any());
    }

    @Test
    @DisplayName("startFlow — ném RuntimeException khi flow definition không tồn tại")
    void startFlow_throwsWhenFlowDefNotFound() {
        when(definitionService.getFlowDefinition(99L))
                .thenThrow(new RuntimeException("Flow definition not found: 99"));

        assertThatThrownBy(() -> engine.startFlow(99L, "C-1", "op-001"))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("99");
    }

    // ─── advanceFlow ──────────────────────────────────────────────────────────

    @Test
    @DisplayName("advanceFlow — cập nhật currentShapeId và clear wait state")
    void advanceFlow_updatesShapeAndClearsWait() {
        FlowInstance instance = buildInstance(100L, "assignment_1", "Active", true);
        when(flowInstanceRepository.findById(100L)).thenReturn(Optional.of(instance));
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FlowInstance result = engine.advanceFlow(100L, "Approve", "op-001");

        assertThat(result.isWaiting()).isFalse();
        assertThat(result.getCurrentShapeId()).isNotEqualTo("assignment_1");
    }

    @Test
    @DisplayName("advanceFlow — determinism: cùng outcome luôn cho cùng nextShape")
    void advanceFlow_deterministic() {
        FlowInstance i1 = buildInstance(100L, "step_A", "Active", false);
        FlowInstance i2 = buildInstance(101L, "step_A", "Active", false);

        when(flowInstanceRepository.findById(100L)).thenReturn(Optional.of(i1));
        when(flowInstanceRepository.findById(101L)).thenReturn(Optional.of(i2));
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FlowInstance r1 = engine.advanceFlow(100L, "Approve", "op-001");
        FlowInstance r2 = engine.advanceFlow(101L, "Approve", "op-002");

        assertThat(r1.getCurrentShapeId()).isEqualTo(r2.getCurrentShapeId());
    }

    // ─── suspendFlow / resumeFlow ─────────────────────────────────────────────

    @Test
    @DisplayName("suspendFlow — status chuyển thành Suspended")
    void suspendFlow_setsStatusSuspended() {
        FlowInstance instance = buildInstance(100L, "step_1", "Active", false);
        when(flowInstanceRepository.findById(100L)).thenReturn(Optional.of(instance));
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FlowInstance result = engine.suspendFlow(100L, "Waiting for approval", "op-001");

        assertThat(result.getStatus()).isEqualTo("Suspended");
    }

    @Test
    @DisplayName("resumeFlow — status chuyển lại Active và isWaiting=false")
    void resumeFlow_setsStatusActive() {
        FlowInstance instance = buildInstance(100L, "step_1", "Suspended", true);
        when(flowInstanceRepository.findById(100L)).thenReturn(Optional.of(instance));
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FlowInstance result = engine.resumeFlow(100L, "op-001");

        assertThat(result.getStatus()).isEqualTo("Active");
        assertThat(result.isWaiting()).isFalse();
    }

    // ─── fireTicket ───────────────────────────────────────────────────────────

    @Test
    @DisplayName("fireTicket — nhảy đến targetShape từ ticketsJson")
    void fireTicket_jumpsToTargetShape() {
        FlowDefinition flowWithTickets = FlowDefinition.builder()
                .id(1L).name("TicketFlow")
                .rulesetName("Test").rulesetVersion("1.0")
                .shapesJson("[]").connectorsJson("[]")
                .ticketsJson("{\"EscalateTicket\":\"escalation_shape\"}")
                .build();

        FlowInstance instance = FlowInstance.builder()
                .id(100L).flowDefinition(flowWithTickets)
                .caseId("C-1").currentShapeId("wait_step")
                .status("Active").isWaiting(true).build();

        when(flowInstanceRepository.findById(100L)).thenReturn(Optional.of(instance));
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FlowInstance result = engine.fireTicket(100L, "EscalateTicket", "op-001");

        assertThat(result.getCurrentShapeId()).isEqualTo("escalation_shape");
        assertThat(result.isWaiting()).isFalse();
    }

    @Test
    @DisplayName("fireTicket — fallback về 'end' khi ticket không tồn tại trong ticketsJson")
    void fireTicket_fallbackToEnd() {
        FlowDefinition flowWithTickets = FlowDefinition.builder()
                .id(1L).name("TicketFlow")
                .rulesetName("Test").rulesetVersion("1.0")
                .shapesJson("[]").connectorsJson("[]")
                .ticketsJson("{}")
                .build();

        FlowInstance instance = buildInstance(100L, "wait_step", "Active", true);
        instance.setFlowDefinition(flowWithTickets);

        when(flowInstanceRepository.findById(100L)).thenReturn(Optional.of(instance));
        when(flowInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FlowInstance result = engine.fireTicket(100L, "UnknownTicket", "op-001");

        assertThat(result.getCurrentShapeId()).isEqualTo("end");
    }

    // ─── Fork/Join ────────────────────────────────────────────────────────────

    @Test
    @DisplayName("executeFork — tất cả nhánh hoàn thành và trả về kết quả đúng")
    void executeFork_allBranchesComplete() {
        List<String> branches = List.of("branch_A", "branch_B", "branch_C");

        List<String> results = engine.executeFork(100L, branches, "op-001");

        assertThat(results).hasSize(3);
        assertThat(results).containsExactlyInAnyOrder(
                "branch_A_done", "branch_B_done", "branch_C_done");
    }

    @Test
    @DisplayName("executeFork — Fork/Join integrity: số kết quả = số nhánh đầu vào")
    void executeFork_integrityCheck() {
        List<String> branches = List.of("s1", "s2", "s3", "s4", "s5");

        List<String> results = engine.executeFork(100L, branches, "op-001");

        assertThat(results).hasSize(branches.size());
    }

    // ─── FlowShape sealed interface ───────────────────────────────────────────

    @Test
    @DisplayName("FlowShape.AssignmentShape — outcomes và connectors đúng")
    void flowShape_assignmentShape() {
        var shape = new FlowShape.AssignmentShape(
                "assign_1", "Review Application",
                "ReviewStep", "Worklist", "op-001",
                "ReviewSection",
                List.of("Approve", "Reject"),
                java.util.Map.of("Approve", "notify_1", "Reject", "end_1"));

        assertThat(shape.outcomes()).containsExactly("Approve", "Reject");
        assertThat(shape.connectors().get("Approve")).isEqualTo("notify_1");
    }

    @Test
    @DisplayName("FlowShape.DecisionShape — branches đúng")
    void flowShape_decisionShape() {
        var shape = new FlowShape.DecisionShape(
                "decision_1", "Check Amount",
                List.of(new FlowShape.DecisionShape.DecisionBranch(
                        "IsHighValue", "WhenRule-HighValue", "high_value_path")),
                "default_path");

        assertThat(shape.conditions()).hasSize(1);
        assertThat(shape.defaultShapeId()).isEqualTo("default_path");
    }

    @Test
    @DisplayName("FlowShape.WaitShape — waitType TIMER đúng")
    void flowShape_waitShape() {
        var shape = new FlowShape.WaitShape(
                "wait_1", "Wait 5 minutes",
                FlowShape.WaitShape.WaitType.TIMER,
                300L, null, null, null, "next_shape");

        assertThat(shape.waitType()).isEqualTo(FlowShape.WaitShape.WaitType.TIMER);
        assertThat(shape.durationSeconds()).isEqualTo(300L);
    }

    // ─── Helpers ──────────────────────────────────────────────────────────────

    private FlowInstance buildInstance(Long id, String shapeId, String status, boolean waiting) {
        return FlowInstance.builder()
                .id(id)
                .flowDefinition(sampleFlowDef)
                .caseId("C-1")
                .currentShapeId(shapeId)
                .status(status)
                .isWaiting(waiting)
                .build();
    }
}

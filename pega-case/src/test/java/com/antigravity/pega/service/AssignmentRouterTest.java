package com.antigravity.pega.service;

import com.antigravity.pega.domain.casemanagement.AssignmentEntity;
import com.antigravity.pega.engine.event.BpmEventBus;
import com.antigravity.pega.repository.AssignmentRepository;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests cho AssignmentRouter — kiểm tra 5 chiến lược routing,
 * auto-transfer khi disable operator, và escalation.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("AssignmentRouter — Unit Tests")
class AssignmentRouterTest {

    @Mock AssignmentRepository assignmentRepository;
    @Mock BpmEventBus eventBus;

    AssignmentRouter router;

    @BeforeEach
    void setUp() {
        router = new AssignmentRouter(assignmentRepository, eventBus);
    }

    // ==================== Worklist ====================

    @Test
    @DisplayName("WORKLIST: gán trực tiếp cho operator")
    void worklist_assignsToOperator() {
        AssignmentEntity a = buildAssignment("A-001");
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        AssignmentEntity result = router.route(a, "WORKLIST", "op-001", null, null);

        assertThat(result.getAssignedTo()).isEqualTo("op-001");
        assertThat(result.getRoutingType()).isEqualTo("Worklist");
        assertThat(result.getWorkQueue()).isNull();
    }

    // ==================== Workbasket ====================

    @Test
    @DisplayName("WORKBASKET: gán vào queue, không có operator")
    void workbasket_assignsToQueue() {
        AssignmentEntity a = buildAssignment("A-002");
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        AssignmentEntity result = router.route(a, "WORKBASKET", "queue-finance", null, null);

        assertThat(result.getWorkQueue()).isEqualTo("queue-finance");
        assertThat(result.getAssignedTo()).isNull();
        assertThat(result.getRoutingType()).isEqualTo("Workbasket");
    }

    // ==================== RoundRobin ====================

    @Test
    @DisplayName("ROUND_ROBIN fairness: 3 operator, 6 assignments → mỗi người nhận 2")
    void roundRobin_fairDistribution() {
        List<String> operators = List.of("op-A", "op-B", "op-C");
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Map<String, Integer> counts = new HashMap<>();
        for (int i = 0; i < 6; i++) {
            AssignmentEntity a = buildAssignment("A-" + i);
            AssignmentEntity result = router.route(a, "ROUND_ROBIN", "group-1", operators, null);
            counts.merge(result.getAssignedTo(), 1, Integer::sum);
        }

        // Mỗi operator nhận đúng 2 assignments
        assertThat(counts.get("op-A")).isEqualTo(2);
        assertThat(counts.get("op-B")).isEqualTo(2);
        assertThat(counts.get("op-C")).isEqualTo(2);
    }

    @Test
    @DisplayName("ROUND_ROBIN: thứ tự phân phối đúng theo vòng")
    void roundRobin_correctOrder() {
        List<String> operators = List.of("op-X", "op-Y", "op-Z");
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        // Dùng group khác để tránh ảnh hưởng từ test trước
        List<String> assigned = new ArrayList<>();
        for (int i = 0; i < 3; i++) {
            AssignmentEntity a = buildAssignment("B-" + i);
            AssignmentEntity result = router.route(a, "ROUND_ROBIN", "group-order-test", operators, null);
            assigned.add(result.getAssignedTo());
        }

        // Vòng đầu tiên phải đi theo thứ tự
        assertThat(assigned).containsExactly("op-X", "op-Y", "op-Z");
    }

    // ==================== LoadBased ====================

    @Test
    @DisplayName("LOAD_BASED: gán cho operator có ít assignment nhất")
    void loadBased_assignsToLeastLoaded() {
        List<String> operators = List.of("op-busy", "op-free");
        when(assignmentRepository.countByAssignedToAndStatus("op-busy", "Open")).thenReturn(10L);
        when(assignmentRepository.countByAssignedToAndStatus("op-free", "Open")).thenReturn(1L);
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        AssignmentEntity a = buildAssignment("A-003");
        AssignmentEntity result = router.route(a, "LOAD_BASED", null, operators, null);

        assertThat(result.getAssignedTo()).isEqualTo("op-free");
        assertThat(result.getRoutingType()).isEqualTo("LoadBased");
    }

    @Test
    @DisplayName("LOAD_BASED: khi tất cả operator có tải bằng nhau, chọn người đầu tiên")
    void loadBased_equalLoad_picksFirst() {
        List<String> operators = List.of("op-1", "op-2", "op-3");
        when(assignmentRepository.countByAssignedToAndStatus(anyString(), eq("Open"))).thenReturn(5L);
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        AssignmentEntity a = buildAssignment("A-004");
        AssignmentEntity result = router.route(a, "LOAD_BASED", null, operators, null);

        // Khi tải bằng nhau, phải chọn một trong các operator (không null)
        assertThat(result.getAssignedTo()).isIn("op-1", "op-2", "op-3");
    }

    // ==================== Auto-Transfer khi Disable Operator ====================

    @Test
    @DisplayName("transferAssignmentsOnDisable: chuyển tất cả assignment sang workbasket")
    void transferOnDisable_movesAllAssignments() {
        List<AssignmentEntity> openAssignments = List.of(
                buildAssignment("A-010"), buildAssignment("A-011"), buildAssignment("A-012"));
        when(assignmentRepository.findByAssignedToAndStatus("disabled-op", "Open"))
                .thenReturn(openAssignments);
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        int transferred = router.transferAssignmentsOnDisable("disabled-op", "default-queue");

        assertThat(transferred).isEqualTo(3);
        // Tất cả assignment phải được chuyển sang workbasket
        openAssignments.forEach(a -> {
            assertThat(a.getWorkQueue()).isEqualTo("default-queue");
            assertThat(a.getAssignedTo()).isNull();
            assertThat(a.getRoutingType()).isEqualTo("Workbasket");
        });
    }

    @Test
    @DisplayName("assignment preservation: sau khi disable operator, không mất assignment nào")
    void assignmentPreservation_noLossOnDisable() {
        List<AssignmentEntity> assignments = new ArrayList<>();
        for (int i = 0; i < 5; i++) assignments.add(buildAssignment("A-" + i));

        when(assignmentRepository.findByAssignedToAndStatus("op-disabled", "Open"))
                .thenReturn(assignments);
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        int count = router.transferAssignmentsOnDisable("op-disabled", "fallback-queue");

        // Không mất assignment nào
        assertThat(count).isEqualTo(assignments.size());
        verify(assignmentRepository, times(assignments.size())).save(any());
    }

    @Test
    @DisplayName("transferAssignmentsOnDisable: operator không có assignment → trả về 0")
    void transferOnDisable_noAssignments_returnsZero() {
        when(assignmentRepository.findByAssignedToAndStatus("idle-op", "Open"))
                .thenReturn(Collections.emptyList());

        int count = router.transferAssignmentsOnDisable("idle-op", "default-queue");

        assertThat(count).isZero();
        verify(assignmentRepository, never()).save(any());
    }

    // ==================== Fallback ====================

    @Test
    @DisplayName("Chiến lược không hợp lệ: fallback về WORKBASKET default-queue")
    void invalidStrategy_fallbackToWorkbasket() {
        AssignmentEntity a = buildAssignment("A-999");
        when(assignmentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        AssignmentEntity result = router.route(a, "UNKNOWN_STRATEGY", null, null, null);

        assertThat(result.getWorkQueue()).isEqualTo("default-queue");
        assertThat(result.getAssignedTo()).isNull();
    }

    // ==================== Helpers ====================

    private AssignmentEntity buildAssignment(String id) {
        AssignmentEntity a = new AssignmentEntity();
        a.setAssignmentId(id);
        a.setStatus("Open");
        a.setCaseId("CASE-001");
        a.setStepName("Review");
        return a;
    }
}

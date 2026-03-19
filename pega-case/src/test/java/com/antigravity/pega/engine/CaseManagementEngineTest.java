package com.antigravity.pega.engine;

import com.antigravity.pega.domain.casemanagement.CaseHistory;
import com.antigravity.pega.domain.casemanagement.CaseInstance;
import com.antigravity.pega.domain.casemanagement.CaseType;
import com.antigravity.pega.engine.event.BpmEventBus;
import com.antigravity.pega.repository.CaseHistoryRepository;
import com.antigravity.pega.repository.CaseInstanceRepository;
import com.antigravity.pega.repository.CaseTypeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("CaseManagementEngine — Unit Tests")
class CaseManagementEngineTest {

    @Mock CaseTypeRepository caseTypeRepository;
    @Mock CaseInstanceRepository caseInstanceRepository;
    @Mock CaseHistoryRepository caseHistoryRepository;
    @Mock BpmEventBus eventBus;

    CaseManagementEngine engine;

    CaseType sampleCaseType;

    @BeforeEach
    void setUp() {
        engine = new CaseManagementEngine(
                caseTypeRepository, caseInstanceRepository, caseHistoryRepository, eventBus);

        sampleCaseType = CaseType.builder()
                .id(1L)
                .name("LoanApplication")
                .label("Loan Application")
                .appName("BankApp")
                .rulesetName("Banking")
                .rulesetVersion("1.0")
                .dataClass("Work-LoanApplication")
                .status("Available")
                .build();
    }

    // ─── createCase ───────────────────────────────────────────────────────────

    @Test
    @DisplayName("createCase — trả về CaseInstance với status=New và stage=Create")
    void createCase_returnsNewInstance() {
        when(caseTypeRepository.findById(1L)).thenReturn(Optional.of(sampleCaseType));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(caseHistoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        CaseInstance result = engine.createCase(1L, "op-001", Map.of("amount", 50000));

        assertThat(result.getStatus()).isEqualTo("New");
        assertThat(result.getCurrentStage()).isEqualTo("Create");
        assertThat(result.getCreatedBy()).isEqualTo("op-001");
        assertThat(result.getId()).startsWith("C-");
    }

    @Test
    @DisplayName("createCase — ID uniqueness: 100 cases đồng thời có ID khác nhau")
    void createCase_idUniqueness() {
        when(caseTypeRepository.findById(1L)).thenReturn(Optional.of(sampleCaseType));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(caseHistoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Set<String> ids = IntStream.range(0, 100)
                .mapToObj(i -> engine.createCase(1L, "op-" + i, Map.of()))
                .map(CaseInstance::getId)
                .collect(Collectors.toSet());

        assertThat(ids).hasSize(100);
    }

    @Test
    @DisplayName("createCase — publish CaseCreated event")
    void createCase_publishesEvent() {
        when(caseTypeRepository.findById(1L)).thenReturn(Optional.of(sampleCaseType));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(caseHistoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        engine.createCase(1L, "op-001", Map.of());

        verify(eventBus, times(1)).publishWithTrace(any());
    }

    @Test
    @DisplayName("createCase — ghi history với action=Case Created")
    void createCase_recordsHistory() {
        when(caseTypeRepository.findById(1L)).thenReturn(Optional.of(sampleCaseType));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        ArgumentCaptor<CaseHistory> historyCaptor = ArgumentCaptor.forClass(CaseHistory.class);
        when(caseHistoryRepository.save(historyCaptor.capture())).thenAnswer(inv -> inv.getArgument(0));

        engine.createCase(1L, "op-001", Map.of());

        CaseHistory recorded = historyCaptor.getValue();
        assertThat(recorded.getAction()).isEqualTo("Case Created");
        assertThat(recorded.getToStatus()).isEqualTo("New");
    }

    // ─── advanceStage ─────────────────────────────────────────────────────────

    @Test
    @DisplayName("advanceStage — cập nhật stage và status=Open")
    void advanceStage_updatesStageAndStatus() {
        CaseInstance existing = buildCase("C-1", "New", "Create");
        when(caseInstanceRepository.findById("C-1")).thenReturn(Optional.of(existing));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(caseHistoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        CaseInstance result = engine.advanceStage("C-1", "Underwriting", "op-001");

        assertThat(result.getCurrentStage()).isEqualTo("Underwriting");
        assertThat(result.getStatus()).isEqualTo("Open");
    }

    @Test
    @DisplayName("advanceStage — publish 2 events: StageExited + StageEntered")
    void advanceStage_publishesTwoEvents() {
        CaseInstance existing = buildCase("C-1", "New", "Create");
        when(caseInstanceRepository.findById("C-1")).thenReturn(Optional.of(existing));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(caseHistoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        engine.advanceStage("C-1", "Underwriting", "op-001");

        verify(eventBus, times(2)).publishWithTrace(any());
    }

    // ─── resolveCase ──────────────────────────────────────────────────────────

    @Test
    @DisplayName("resolveCase — status chuyển thành Resolved-Completed")
    void resolveCase_setsResolvedStatus() {
        CaseInstance existing = buildCase("C-1", "Open", "Underwriting");
        when(caseInstanceRepository.findById("C-1")).thenReturn(Optional.of(existing));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(caseHistoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        CaseInstance result = engine.resolveCase("C-1", "Approved", "op-001");

        assertThat(result.getStatus()).isEqualTo("Resolved-Completed");
        assertThat(result.getCurrentStage()).isEqualTo("Resolution");
    }

    @Test
    @DisplayName("resolveCase — immutable history: không thể xóa history entry")
    void resolveCase_historyIsImmutable() {
        CaseInstance existing = buildCase("C-1", "Open", "Underwriting");
        when(caseInstanceRepository.findById("C-1")).thenReturn(Optional.of(existing));
        when(caseInstanceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        ArgumentCaptor<CaseHistory> captor = ArgumentCaptor.forClass(CaseHistory.class);
        when(caseHistoryRepository.save(captor.capture())).thenAnswer(inv -> inv.getArgument(0));

        engine.resolveCase("C-1", "Approved", "op-001");

        // History được save (không bị delete)
        verify(caseHistoryRepository, never()).deleteById(any());
        assertThat(captor.getValue().getAction()).isEqualTo("Case Resolved");
    }

    // ─── getCaseDetails ───────────────────────────────────────────────────────

    @Test
    @DisplayName("getCaseDetails — ném RuntimeException khi không tìm thấy case")
    void getCaseDetails_throwsWhenNotFound() {
        when(caseInstanceRepository.findById("UNKNOWN")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> engine.getCaseDetails("UNKNOWN"))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("UNKNOWN");
    }

    // ─── getWorklist / getWorkbasket ──────────────────────────────────────────

    @Test
    @DisplayName("getWorklist — chỉ trả về cases chưa Resolved-Completed")
    void getWorklist_excludesResolved() {
        List<CaseInstance> openCases = List.of(buildCase("C-1", "Open", "Review"));
        when(caseInstanceRepository.findByAssignedToAndStatusNot("op-001", "Resolved-Completed"))
                .thenReturn(openCases);

        List<CaseInstance> result = engine.getWorklist("op-001");

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getStatus()).isNotEqualTo("Resolved-Completed");
    }

    @Test
    @DisplayName("getWorkbasket — trả về cases theo workQueue")
    void getWorkbasket_returnsByQueue() {
        List<CaseInstance> queueCases = List.of(buildCase("C-2", "New", "Create"));
        when(caseInstanceRepository.findByWorkQueue("QUEUE-LOANS")).thenReturn(queueCases);

        List<CaseInstance> result = engine.getWorkbasket("QUEUE-LOANS");

        assertThat(result).hasSize(1);
    }

    // ─── StageTransition sealed interface ────────────────────────────────────

    @Test
    @DisplayName("StageTransition.AutoAdvance — fromStage và toStage đúng")
    void stageTransition_autoAdvance() {
        var t = new StageTransition.AutoAdvance("Create", "Underwriting");
        assertThat(t.fromStage()).isEqualTo("Create");
        assertThat(t.toStage()).isEqualTo("Underwriting");
    }

    @Test
    @DisplayName("StageTransition.ConditionalAdvance — evaluate condition đúng")
    void stageTransition_conditionalAdvance() {
        var t = new StageTransition.ConditionalAdvance(
                "Underwriting", "Approval",
                "IsHighValue",
                json -> json.contains("\"amount\":100000"));

        assertThat(t.evaluate("{\"amount\":100000}")).isTrue();
        assertThat(t.evaluate("{\"amount\":5000}")).isFalse();
    }

    // ─── Helpers ──────────────────────────────────────────────────────────────

    private CaseInstance buildCase(String id, String status, String stage) {
        return CaseInstance.builder()
                .id(id)
                .caseType(sampleCaseType)
                .status(status)
                .currentStage(stage)
                .priority("Medium")
                .urgency(10)
                .createdBy("op-001")
                .caseDataJson("{}")
                .build();
    }
}

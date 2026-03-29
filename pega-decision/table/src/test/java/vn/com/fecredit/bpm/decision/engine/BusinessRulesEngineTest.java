package vn.com.fecredit.bpm.decision.engine;

import vn.com.fecredit.bpm.decision.domain.rules.*;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.decision.repository.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("BusinessRulesEngine — Unit Tests")
class BusinessRulesEngineTest {

    @Mock DecisionTableRepository decisionTableRepo;
    @Mock DecisionTreeRepository decisionTreeRepo;
    @Mock WhenRuleRepository whenRuleRepo;
    @Mock DataTransformRepository dataTransformRepo;
    @Mock BpmEventBus eventBus;

    BusinessRulesEngine engine;
    ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        engine = new BusinessRulesEngine(
                decisionTableRepo, decisionTreeRepo,
                whenRuleRepo, dataTransformRepo,
                eventBus, objectMapper);
    }

    // ─── Decision Table: FIRST_HIT ────────────────────────────────────────

    @Test
    @DisplayName("evaluateDecisionTable — FIRST_HIT: chỉ trả về kết quả đầu tiên khớp")
    void decisionTable_firstHit_returnsOnlyFirstMatch() throws Exception {
        // Bảng: nếu Amount > 1000 → "High", nếu Amount > 500 → "Medium"
        String columnsJson = """
                [{"property":".Amount","operator":"greaterThan","type":"condition"},
                 {"name":"tier","type":"result"}]
                """;
        String rowsJson = """
                [["1000","High"],["500","Medium"]]
                """;
        String resultColumnsJson = """
                [{"name":"tier"}]
                """;

        DecisionTableDefinition table = buildDecisionTable(1L, "TierTable", "FIRST_HIT",
                columnsJson, rowsJson, resultColumnsJson, "{}");

        when(decisionTableRepo.findById(1L)).thenReturn(Optional.of(table));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> result = engine.evaluateDecisionTable(1L, Map.of("Amount", "2000"));

        assertThat(result.get("evaluationMode")).isEqualTo("FIRST_HIT");
        assertThat(result.get("matched")).isEqualTo(true);
        // FIRST_HIT: chỉ 1 kết quả
        assertThat((int) result.get("resultCount")).isEqualTo(1);
    }

    @Test
    @DisplayName("evaluateDecisionTable — FIRST_HIT determinism: cùng input luôn cho cùng kết quả")
    void decisionTable_firstHit_deterministic() throws Exception {
        String columnsJson = """
                [{"property":".Status","operator":"equals","type":"condition"},
                 {"name":"action","type":"result"}]
                """;
        String rowsJson = """
                [["Open","Assign"],["Closed","Archive"]]
                """;
        String resultColumnsJson = """
                [{"name":"action"}]
                """;

        DecisionTableDefinition table = buildDecisionTable(2L, "StatusTable", "FIRST_HIT",
                columnsJson, rowsJson, resultColumnsJson, "{}");

        when(decisionTableRepo.findById(2L)).thenReturn(Optional.of(table));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> r1 = engine.evaluateDecisionTable(2L, Map.of("Status", "Open"));
        Map<String, Object> r2 = engine.evaluateDecisionTable(2L, Map.of("Status", "Open"));

        // Determinism: cùng input → cùng resultCount
        assertThat(r1.get("resultCount")).isEqualTo(r2.get("resultCount"));
        assertThat(r1.get("matched")).isEqualTo(r2.get("matched"));
    }

    @Test
    @DisplayName("evaluateDecisionTable — ALL_HITS: trả về tất cả hàng khớp")
    void decisionTable_allHits_returnsAllMatches() throws Exception {
        // Bảng ALL_HITS: 2 hàng đều khớp với Amount > 0
        String columnsJson = """
                [{"property":".Amount","operator":"greaterThan","type":"condition"},
                 {"name":"flag","type":"result"}]
                """;
        String rowsJson = """
                [["0","FlagA"],["0","FlagB"]]
                """;
        String resultColumnsJson = """
                [{"name":"flag"}]
                """;

        DecisionTableDefinition table = buildDecisionTable(3L, "AllHitsTable", "ALL_HITS",
                columnsJson, rowsJson, resultColumnsJson, "{}");

        when(decisionTableRepo.findById(3L)).thenReturn(Optional.of(table));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> result = engine.evaluateDecisionTable(3L, Map.of("Amount", "100"));

        assertThat(result.get("evaluationMode")).isEqualTo("ALL_HITS");
        // ALL_HITS: cả 2 hàng đều khớp
        assertThat((int) result.get("resultCount")).isEqualTo(2);
    }

    @Test
    @DisplayName("evaluateDecisionTable — otherwise: trả về default khi không có hàng khớp")
    void decisionTable_otherwise_returnsDefault() throws Exception {
        String columnsJson = """
                [{"property":".Status","operator":"equals","type":"condition"},
                 {"name":"action","type":"result"}]
                """;
        String rowsJson = """
                [["Open","Assign"]]
                """;
        String resultColumnsJson = """
                [{"name":"action"}]
                """;
        String otherwiseJson = """
                {"action":"Default"}
                """;

        DecisionTableDefinition table = buildDecisionTable(4L, "OtherwiseTable", "FIRST_HIT",
                columnsJson, rowsJson, resultColumnsJson, otherwiseJson);

        when(decisionTableRepo.findById(4L)).thenReturn(Optional.of(table));
        doNothing().when(eventBus).publish(any());

        // Input không khớp hàng nào → otherwise
        Map<String, Object> result = engine.evaluateDecisionTable(4L, Map.of("Status", "Unknown"));

        assertThat(result.get("matched")).isEqualTo(false);
        assertThat((int) result.get("resultCount")).isEqualTo(1); // otherwise result
    }

    @Test
    @DisplayName("evaluateDecisionTable — ném RuntimeException khi table không tồn tại")
    void decisionTable_throwsWhenNotFound() {
        when(decisionTableRepo.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> engine.evaluateDecisionTable(99L, Map.of()))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("99");
    }

    // ─── When Rule ────────────────────────────────────────────────────────

    @Test
    @DisplayName("evaluateWhenRule — AND logic: true khi tất cả điều kiện đúng")
    void whenRule_andLogic_trueWhenAllMatch() throws Exception {
        String conditionJson = """
                {
                  "logic": "AND",
                  "conditions": [
                    {"property": ".Amount", "operator": "greaterThan", "value": "1000"},
                    {"property": ".Status", "operator": "equals", "value": "Open"}
                  ]
                }
                """;

        WhenRuleDefinition rule = buildWhenRule(1L, "IsHighValueOpen", conditionJson);
        when(whenRuleRepo.findById(1L)).thenReturn(Optional.of(rule));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> result = engine.evaluateWhenRule(1L,
                Map.of("Amount", "5000", "Status", "Open"));

        assertThat(result.get("result")).isEqualTo(true);
    }

    @Test
    @DisplayName("evaluateWhenRule — AND logic: false khi một điều kiện sai")
    void whenRule_andLogic_falseWhenOneFails() throws Exception {
        String conditionJson = """
                {
                  "logic": "AND",
                  "conditions": [
                    {"property": ".Amount", "operator": "greaterThan", "value": "1000"},
                    {"property": ".Status", "operator": "equals", "value": "Open"}
                  ]
                }
                """;

        WhenRuleDefinition rule = buildWhenRule(2L, "IsHighValueOpen", conditionJson);
        when(whenRuleRepo.findById(2L)).thenReturn(Optional.of(rule));
        doNothing().when(eventBus).publish(any());

        // Amount đúng nhưng Status sai
        Map<String, Object> result = engine.evaluateWhenRule(2L,
                Map.of("Amount", "5000", "Status", "Closed"));

        assertThat(result.get("result")).isEqualTo(false);
    }

    @Test
    @DisplayName("evaluateWhenRule — OR logic: true khi ít nhất một điều kiện đúng")
    void whenRule_orLogic_trueWhenOneMatches() throws Exception {
        String conditionJson = """
                {
                  "logic": "OR",
                  "conditions": [
                    {"property": ".Priority", "operator": "equals", "value": "High"},
                    {"property": ".Priority", "operator": "equals", "value": "Critical"}
                  ]
                }
                """;

        WhenRuleDefinition rule = buildWhenRule(3L, "IsUrgent", conditionJson);
        when(whenRuleRepo.findById(3L)).thenReturn(Optional.of(rule));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> result = engine.evaluateWhenRule(3L, Map.of("Priority", "High"));

        assertThat(result.get("result")).isEqualTo(true);
    }

    // ─── Data Transform ───────────────────────────────────────────────────

    @Test
    @DisplayName("executeDataTransform — Set action: gán giá trị từ source sang target")
    void dataTransform_setAction_copiesValue() throws Exception {
        String actionsJson = """
                [{"action":"Set","target":".ApprovedAmount","source":".RequestedAmount"}]
                """;

        DataTransformDefinition dt = buildDataTransform(1L, "CopyAmount", actionsJson);
        when(dataTransformRepo.findById(1L)).thenReturn(Optional.of(dt));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> result = engine.executeDataTransform(1L,
                Map.of("RequestedAmount", "5000"));

        @SuppressWarnings("unchecked")
        Map<String, Object> output = (Map<String, Object>) result.get("result");
        assertThat(output.get("ApprovedAmount")).isEqualTo("5000");
    }

    @Test
    @DisplayName("executeDataTransform — idempotency: chạy 2 lần với cùng input cho cùng output")
    void dataTransform_idempotent() throws Exception {
        String actionsJson = """
                [{"action":"Set","target":".Status","staticValue":"Processed"}]
                """;

        DataTransformDefinition dt = buildDataTransform(2L, "SetStatus", actionsJson);
        when(dataTransformRepo.findById(2L)).thenReturn(Optional.of(dt));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> r1 = engine.executeDataTransform(2L, Map.of("Id", "C-001"));
        Map<String, Object> r2 = engine.executeDataTransform(2L, Map.of("Id", "C-001"));

        // Idempotency: cùng input → cùng output
        assertThat(r1.get("outputFields")).isEqualTo(r2.get("outputFields"));
        @SuppressWarnings("unchecked")
        Map<String, Object> out1 = (Map<String, Object>) r1.get("result");
        @SuppressWarnings("unchecked")
        Map<String, Object> out2 = (Map<String, Object>) r2.get("result");
        assertThat(out1.get("Status")).isEqualTo(out2.get("Status"));
    }

    @Test
    @DisplayName("executeDataTransform — Remove action: xóa property khỏi output")
    void dataTransform_removeAction_deletesProperty() throws Exception {
        String actionsJson = """
                [{"action":"Remove","target":".TempData"}]
                """;

        DataTransformDefinition dt = buildDataTransform(3L, "CleanUp", actionsJson);
        when(dataTransformRepo.findById(3L)).thenReturn(Optional.of(dt));
        doNothing().when(eventBus).publish(any());

        Map<String, Object> result = engine.executeDataTransform(3L,
                Map.of("Id", "C-001", "TempData", "should-be-removed"));

        @SuppressWarnings("unchecked")
        Map<String, Object> output = (Map<String, Object>) result.get("result");
        assertThat(output).doesNotContainKey("TempData");
        assertThat(output).containsKey("Id");
    }

    // ─── Cache idempotency ────────────────────────────────────────────────

    @Test
    @DisplayName("resolveRule — cache idempotency: gọi 2 lần chỉ query DB 1 lần")
    void resolveRule_cacheIdempotency() {
        DecisionTableDefinition table = buildDecisionTable(10L, "CachedTable", "FIRST_HIT",
                "[]", "[]", "[]", "{}");
        table.setClassName("Work-");

        when(decisionTableRepo.findByNameAndClassName("CachedTable", "Work-"))
                .thenReturn(Optional.of(table));

        // Gọi lần 1
        Optional<Long> r1 = engine.resolveRule("CachedTable", "DecisionTable", "Work-", null);
        // Gọi lần 2 — phải lấy từ cache
        Optional<Long> r2 = engine.resolveRule("CachedTable", "DecisionTable", "Work-", null);

        assertThat(r1).isEqualTo(r2);
        assertThat(r1).contains(10L);
        // DB chỉ được query 1 lần (lần 2 từ cache)
        verify(decisionTableRepo, times(1)).findByNameAndClassName("CachedTable", "Work-");
    }

    // ─── Helpers ──────────────────────────────────────────────────────────

    private DecisionTableDefinition buildDecisionTable(Long id, String name, String mode,
            String columnsJson, String rowsJson, String resultColumnsJson, String otherwiseJson) {
        DecisionTableDefinition dt = new DecisionTableDefinition();
        dt.setId(id);
        dt.setName(name);
        dt.setClassName("Work-");
        dt.setEvaluationMode(mode);
        dt.setColumnsJson(columnsJson);
        dt.setRowsJson(rowsJson);
        dt.setResultColumnsJson(resultColumnsJson);
        dt.setOtherwiseResultJson(otherwiseJson);
        dt.setRulesetName("default");
        dt.setRulesetVersion("01-01-01");
        return dt;
    }

    private WhenRuleDefinition buildWhenRule(Long id, String name, String conditionJson) {
        WhenRuleDefinition wr = new WhenRuleDefinition();
        wr.setId(id);
        wr.setName(name);
        wr.setClassName("Work-");
        wr.setConditionJson(conditionJson);
        wr.setUsageContext("Flow");
        return wr;
    }

    private DataTransformDefinition buildDataTransform(Long id, String name, String actionsJson) {
        DataTransformDefinition dt = new DataTransformDefinition();
        dt.setId(id);
        dt.setName(name);
        dt.setClassName("Work-");
        dt.setActionsJson(actionsJson);
        return dt;
    }
}

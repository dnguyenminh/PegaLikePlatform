package vn.com.fecredit.bpm.decision.domain;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * JSONB content schema for Rule-Declare-DecisionTable (G8).
 * Stored inside Rule.content as JSONB.
 */
public record DecisionTableContent(
        EvaluationStrategy evaluationStrategy,
        List<ConditionColumn> conditionColumns,
        List<ResultColumn> resultColumns,
        List<DecisionRow> rows,
        DecisionRow otherwiseRow,
        String returnType  // SINGLE_VALUE, PAGE, PAGE_LIST
) {
    public record ConditionColumn(String id, String property, String operator, String label) {}

    public record ResultColumn(String id, String property, String dataType, String label) {}

    public record DecisionRow(
            String id,
            int order,
            Map<String, Object> conditions,
            Map<String, Object> results,
            BigDecimal weight,
            boolean enabled
    ) {}
}

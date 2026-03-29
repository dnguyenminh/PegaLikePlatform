package vn.com.fecredit.bpm.decision.domain;

import java.util.List;

/**
 * JSONB content schema for Rule-Declare-Expression (G11).
 * Stored inside Rule.content as JSONB.
 */
public record ExpressionContent(
        String targetProperty,
        String expressionType,                // SIMPLE, CUSTOM
        SimpleExpression simpleExpression,
        String customExpression,              // SpEL
        String changeTracking,                // WHENEVER_USED, WHENEVER_CHANGED
        ChainingStrategy chainingStrategy
) {
    public record SimpleExpression(String function, List<String> sourceProperties) {}
    // function: SUM, AVERAGE, COUNT, MAX, MIN, CONCAT, SUBTRACT, MULTIPLY, DIVIDE
}

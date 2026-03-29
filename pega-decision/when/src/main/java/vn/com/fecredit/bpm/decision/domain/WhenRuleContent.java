package vn.com.fecredit.bpm.decision.domain;

import java.util.List;

/**
 * JSONB content schema for Rule-Obj-When (G10).
 * Stored inside Rule.content as JSONB.
 */
public record WhenRuleContent(
        String expressionType,                // SIMPLE, ADVANCED
        List<SimpleCondition> simpleConditions,
        String logicString,                   // "(A AND B) OR C"
        String advancedExpression             // SpEL
) {
    public record SimpleCondition(
            String label,
            String property,
            String operator,
            String value,
            String valueType  // LITERAL, PROPERTY, PARAM
    ) {}
}

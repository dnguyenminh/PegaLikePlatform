package vn.com.fecredit.bpm.agentic.domain;

import java.util.List;

/**
 * AI-generated Decision Rule from a GenAI Blueprint.
 * Can represent a Decision Table or a When Rule.
 *
 * @param name           rule name
 * @param description    human-readable description
 * @param ruleType       "DECISION_TABLE" or "WHEN_RULE"
 * @param evaluationStrategy for decision tables: "FIRST_HIT", "ALL_HITS", "WEIGHTED"
 * @param conditions     list of conditions
 * @param defaultResult  default result when no condition matches
 */
public record GeneratedDecisionRule(
        String name,
        String description,
        String ruleType,
        String evaluationStrategy,
        List<Condition> conditions,
        String defaultResult
) {
    public GeneratedDecisionRule {
        if (name == null || name.isBlank()) throw new IllegalArgumentException("name must not be blank");
        if (ruleType == null || ruleType.isBlank()) ruleType = "DECISION_TABLE";
        if (conditions == null) conditions = List.of();
    }

    /**
     * A condition row in a decision rule.
     *
     * @param property property to evaluate
     * @param operator comparison operator: "EQUALS", "NOT_EQUALS", "GREATER_THAN", "LESS_THAN", "CONTAINS", "IS_TRUE"
     * @param value    comparison value
     * @param result   result when this condition matches
     */
    public record Condition(String property, String operator, String value, String result) {
        public Condition {
            if (property == null || property.isBlank())
                throw new IllegalArgumentException("property must not be blank");
            if (operator == null || operator.isBlank()) operator = "EQUALS";
        }
    }
}

package vn.com.fecredit.bpm.decision.service;

import java.util.Map;

/**
 * Decision Service — evaluates business rules stored as Rule entities with JSONB content.
 * <p>
 * Supports 4 rule types:
 * <ul>
 *   <li>Decision Table (Rule-Declare-DecisionTable) — tabular condition/result matching</li>
 *   <li>When Rule (Rule-Obj-When) — boolean condition evaluation</li>
 *   <li>Declare Expression (Rule-Declare-Expression) — computed property evaluation</li>
 *   <li>Map Value (Rule-Declare-MapValue) — matrix lookup</li>
 * </ul>
 *
 * @see vn.com.fecredit.bpm.decision.domain.DecisionTableContent
 * @see vn.com.fecredit.bpm.decision.domain.WhenRuleContent
 * @see vn.com.fecredit.bpm.decision.domain.ExpressionContent
 * @see vn.com.fecredit.bpm.decision.domain.MapValueContent
 */
public interface DecisionService {

    /**
     * Evaluate a Decision Table rule.
     * <p>
     * Strategies: FIRST_HIT (return first matching row), ALL_HITS (return all matching),
     * WEIGHTED (weighted scoring). Returns defaultReturn when no row matches.
     *
     * @param ruleName  name of the Decision Table rule
     * @param className class the rule applies to (e.g. "Work-Loan")
     * @param inputs    property values to evaluate against condition columns
     * @return evaluation result (single value for FIRST_HIT, list for ALL_HITS/WEIGHTED)
     */
    Object evaluateDecisionTable(String ruleName, String className, Map<String, Object> inputs);

    /**
     * Evaluate a Decision Tree rule.
     *
     * @param ruleName  name of the Decision Tree rule
     * @param className class the rule applies to
     * @param inputs    property values for branch evaluation
     * @return evaluation result from the matched leaf node
     */
    Object evaluateDecisionTree(String ruleName, String className, Map<String, Object> inputs);

    /**
     * Evaluate a When Rule — returns a boolean.
     * <p>
     * Parses logic string like "A AND B OR C" where AND has higher precedence than OR.
     * Each condition label (A, B, C) maps to a SimpleCondition with property, operator, value.
     *
     * @param ruleName  name of the When Rule
     * @param className class the rule applies to
     * @param context   property values for condition evaluation
     * @return true if the when rule conditions are satisfied
     */
    boolean evaluateWhenRule(String ruleName, String className, Map<String, Object> context);

    /**
     * Evaluate a Declare Expression — returns a computed value.
     * <p>
     * Supports FORWARD_CHAINING (evaluate dependencies first) and
     * BACKWARD_CHAINING (resolve dependencies on demand).
     *
     * @param ruleName  name of the Expression rule
     * @param className class the rule applies to
     * @param context   property values used as source for computation
     * @return computed result
     */
    Object evaluateExpression(String ruleName, String className, Map<String, Object> context);

    /**
     * Evaluate a Map Value — matrix lookup.
     * <p>
     * 1D matrix: rowKey only (colKey is null). 2D matrix: rowKey + colKey.
     * Returns default value when no match is found.
     *
     * @param ruleName  name of the MapValue rule
     * @param className class the rule applies to
     * @param rowKey    row key for lookup
     * @param colKey    column key for 2D lookup (null for 1D)
     * @return matched value or default
     */
    Object evaluateMapValue(String ruleName, String className, String rowKey, String colKey);
}

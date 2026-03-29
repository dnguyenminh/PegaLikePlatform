package vn.com.fecredit.bpm.decision.domain;

/**
 * Strategy for evaluating Decision Tables.
 * <ul>
 *   <li>FIRST_HIT — return the result of the first matching row</li>
 *   <li>ALL_HITS — return results of all matching rows</li>
 *   <li>WEIGHTED — weighted scoring across all matching rows</li>
 * </ul>
 */
public enum EvaluationStrategy {
    FIRST_HIT,
    ALL_HITS,
    WEIGHTED
}

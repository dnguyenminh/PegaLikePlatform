package vn.com.fecredit.bpm.data.service;

/**
 * Comparison operators for weighted match criteria in CaseMatch.
 */
public enum MatchOperator {
    /** Exact string equality (case-insensitive) */
    EXACT,
    /** Target value contains the source value (case-insensitive) */
    CONTAINS,
    /** Target value starts with the source value (case-insensitive) */
    STARTS_WITH
}

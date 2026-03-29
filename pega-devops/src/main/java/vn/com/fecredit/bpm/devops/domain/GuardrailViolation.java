package vn.com.fecredit.bpm.devops.domain;

/**
 * A single guardrail violation found during compliance check.
 */
public record GuardrailViolation(
    String category,    // NAMING, PERFORMANCE, SECURITY, BEST_PRACTICE
    String severity,    // ERROR, WARNING
    String ruleType,
    String ruleName,
    String message
) {}

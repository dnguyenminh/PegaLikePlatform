package vn.com.fecredit.bpm.devops.domain;

import java.util.List;

/**
 * Result of guardrail compliance check (D11.6).
 * Score 0-100, with violations categorized by naming, performance, security, best practices.
 */
public record GuardrailResult(
    int overallScore,
    boolean passed,
    List<GuardrailViolation> violations
) {
    public GuardrailResult {
        violations = violations != null ? List.copyOf(violations) : List.of();
    }

    public long errorCount() {
        return violations.stream().filter(v -> "ERROR".equals(v.severity())).count();
    }

    public long warningCount() {
        return violations.stream().filter(v -> "WARNING".equals(v.severity())).count();
    }
}

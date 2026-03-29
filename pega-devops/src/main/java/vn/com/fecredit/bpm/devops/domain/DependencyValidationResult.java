package vn.com.fecredit.bpm.devops.domain;

import java.util.List;

/**
 * Result of dependency validation when deploying a RAP (D11.5).
 * Checks that all referenced rules exist in the package or target system.
 */
public record DependencyValidationResult(
    boolean valid,
    List<MissingDependency> missingDependencies
) {
    public DependencyValidationResult {
        missingDependencies = missingDependencies != null
            ? List.copyOf(missingDependencies)
            : List.of();
    }

    /**
     * A single missing dependency: a rule references another rule that doesn't exist.
     */
    public record MissingDependency(
        String sourceRuleType,
        String sourceRuleName,
        String referencedRuleType,
        String referencedRuleName,
        String referencedAppliesTo
    ) {}
}

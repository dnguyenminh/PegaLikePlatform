package vn.com.fecredit.bpm.devops.domain;

import java.util.List;

/**
 * Rule-Admin-Patch — defines a hotfix package containing a specific list of rules.
 * Used for emergency fixes without requiring a full RAP deployment.
 *
 * @see <a href="requirements-G08-remaining.md#G84">G84: Rule-Admin-Patch</a>
 */
public record PatchDefinition(
    String name,
    String description,
    List<PatchRule> includedRules
) {
    public PatchDefinition {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Patch name must not be blank");
        }
        if (includedRules == null || includedRules.isEmpty()) {
            throw new IllegalArgumentException("includedRules must not be empty");
        }
        includedRules = List.copyOf(includedRules);
    }

    /**
     * A reference to a rule included in the patch.
     */
    public record PatchRule(
        String ruleClass,
        String ruleName
    ) {
        public PatchRule {
            if (ruleClass == null || ruleClass.isBlank()) {
                throw new IllegalArgumentException("ruleClass must not be blank");
            }
            if (ruleName == null || ruleName.isBlank()) {
                throw new IllegalArgumentException("ruleName must not be blank");
            }
        }
    }
}

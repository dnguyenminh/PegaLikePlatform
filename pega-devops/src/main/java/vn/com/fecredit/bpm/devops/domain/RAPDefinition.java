package vn.com.fecredit.bpm.devops.domain;

import java.util.List;

/**
 * Rule-Admin-Product definition — defines what to include in a RAP package.
 * Maps to the Pega Rule-Admin-Product rule type.
 */
public record RAPDefinition(
    String productName,
    String productVersion,
    List<String> applications,
    boolean includeDataTypes,
    boolean includeOperators,
    boolean includeAccessGroups,
    List<String> rulesetFilter
) {
    public RAPDefinition {
        if (productName == null || productName.isBlank()) {
            throw new IllegalArgumentException("productName must not be blank");
        }
        if (applications == null || applications.isEmpty()) {
            throw new IllegalArgumentException("applications must not be empty");
        }
        rulesetFilter = rulesetFilter != null ? List.copyOf(rulesetFilter) : List.of();
        applications = List.copyOf(applications);
    }
}

package vn.com.fecredit.bpm.devops.domain;

import java.time.Instant;
import java.util.List;

/**
 * Manifest included in the RAP ZIP file describing its contents.
 */
public record RAPManifest(
    String productName,
    String productVersion,
    List<String> applications,
    int totalRules,
    List<String> ruleTypes,
    Instant createdAt,
    String createdBy,
    GuardrailResult guardrailResult,
    DependencyValidationResult dependencyResult
) {}

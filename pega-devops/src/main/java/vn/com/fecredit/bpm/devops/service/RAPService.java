package vn.com.fecredit.bpm.devops.service;

import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.devops.domain.*;

import java.util.List;

/**
 * RAP (Rule Application Package) service — packages rules for deployment.
 * Corresponds to Rule-Admin-Product in Pega Infinity '25.
 *
 * @see RAPDefinition
 */
public interface RAPService {

    /**
     * Export a RAP as a ZIP file containing JSON rules + manifest.
     *
     * @param definition the Rule-Admin-Product definition
     * @param operatorId the operator performing the export
     * @return ZIP bytes
     */
    byte[] exportRAP(RAPDefinition definition, String operatorId);

    /**
     * Collect all rules matching the RAP definition criteria.
     */
    List<Rule> collectRules(RAPDefinition definition);

    /**
     * Validate that all dependencies referenced by the collected rules exist (D11.5).
     */
    DependencyValidationResult validateDependencies(List<Rule> rules);

    /**
     * Run guardrail compliance checks on the collected rules (D11.6).
     * Checks naming conventions, performance patterns, security patterns.
     */
    GuardrailResult checkGuardrails(List<Rule> rules);

    /**
     * Build the manifest for the RAP package.
     */
    RAPManifest buildManifest(RAPDefinition definition, List<Rule> rules,
                              GuardrailResult guardrailResult,
                              DependencyValidationResult depResult,
                              String operatorId);
}

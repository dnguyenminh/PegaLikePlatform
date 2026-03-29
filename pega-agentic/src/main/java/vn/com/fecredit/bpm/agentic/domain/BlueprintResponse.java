package vn.com.fecredit.bpm.agentic.domain;

import java.time.Instant;
import java.util.List;

/**
 * Response from the GenAI Blueprint endpoint.
 * Contains all generated artifacts: Case Type, Data Model, UI Sections, and Decision Rules.
 *
 * @param description     the original natural language description
 * @param caseType        generated case type definition
 * @param dataModel       generated data model
 * @param uiSections      generated UI sections
 * @param decisionRules   generated decision rules
 * @param status          generation status: "GENERATED", "FAILED"
 * @param llmProvider     the LLM provider used
 * @param modelName       the model used
 * @param tokensUsed      approximate token count
 * @param generatedAt     timestamp of generation
 */
public record BlueprintResponse(
        String description,
        GeneratedCaseType caseType,
        GeneratedDataModel dataModel,
        List<GeneratedUISection> uiSections,
        List<GeneratedDecisionRule> decisionRules,
        String status,
        LLMProvider llmProvider,
        String modelName,
        int tokensUsed,
        Instant generatedAt
) {
    public BlueprintResponse {
        if (description == null || description.isBlank())
            throw new IllegalArgumentException("description must not be blank");
        if (status == null || status.isBlank()) status = "GENERATED";
        if (uiSections == null) uiSections = List.of();
        if (decisionRules == null) decisionRules = List.of();
        if (generatedAt == null) generatedAt = Instant.now();
    }
}

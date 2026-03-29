package vn.com.fecredit.bpm.agentic.domain;

/**
 * Inbound request for the GenAI Blueprint endpoint.
 * Takes a natural language description and optional configuration to generate
 * a complete BPM application blueprint (Case Type, Data Model, UI Sections, Decision Rules).
 *
 * @param description  natural language description of the business process (Vietnamese or English)
 * @param llmProvider  the LLM provider to use for generation (defaults to OPENAI if null)
 * @param modelName    the specific model name (e.g. "gpt-4o"); optional
 * @param language     preferred output language: "vi" or "en" (defaults to "en")
 */
public record BlueprintRequest(
        String description,
        LLMProvider llmProvider,
        String modelName,
        String language
) {
    public BlueprintRequest {
        if (description == null || description.isBlank())
            throw new IllegalArgumentException("description must not be blank");
        if (llmProvider == null) llmProvider = LLMProvider.OPENAI;
        if (language == null || language.isBlank()) language = "en";
    }
}

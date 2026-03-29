package vn.com.fecredit.bpm.agentic.domain;

/**
 * Represents the JSONB content of a Rule-Agentic-Copilot rule.
 * Deserialized from {@code Rule.content} when {@code rule_type = 'Rule-Agentic-Copilot'}.
 *
 * @param persona      the AI persona (REVIEWER, ASSISTANT, ADVISOR)
 * @param llmProvider  the LLM provider to use
 * @param modelName    the specific model name (e.g. "gpt-4o", "claude-3-sonnet")
 * @param systemPrompt the system prompt that shapes copilot behavior
 * @param temperature  sampling temperature (0.0–2.0)
 * @param maxTokens    maximum tokens in the response
 */
public record CopilotDefinition(
        CopilotPersona persona,
        LLMProvider llmProvider,
        String modelName,
        String systemPrompt,
        double temperature,
        int maxTokens
) {
    /** Default temperature when not specified. */
    public static final double DEFAULT_TEMPERATURE = 0.7;
    /** Default max tokens when not specified. */
    public static final int DEFAULT_MAX_TOKENS = 2048;

    /**
     * Compact constructor with validation.
     */
    public CopilotDefinition {
        if (persona == null) throw new IllegalArgumentException("persona must not be null");
        if (llmProvider == null) throw new IllegalArgumentException("llmProvider must not be null");
        if (modelName == null || modelName.isBlank()) throw new IllegalArgumentException("modelName must not be blank");
        if (temperature < 0.0 || temperature > 2.0) throw new IllegalArgumentException("temperature must be between 0.0 and 2.0");
        if (maxTokens <= 0) throw new IllegalArgumentException("maxTokens must be positive");
    }
}

package vn.com.fecredit.bpm.agentic.domain;

/**
 * Supported LLM providers for the Agentic Copilot.
 * Stored in Rule-Agentic-Copilot JSONB content field {@code llmProvider}.
 */
public enum LLMProvider {
    OPENAI,
    ANTHROPIC,
    GOOGLE,
    AZURE,
    AWS_BEDROCK
}

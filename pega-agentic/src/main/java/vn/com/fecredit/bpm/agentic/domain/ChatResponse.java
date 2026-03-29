package vn.com.fecredit.bpm.agentic.domain;

import java.time.Instant;

/**
 * Outbound chat response from the Agentic Copilot.
 *
 * @param reply         the assistant's reply text
 * @param persona       the persona that generated the reply
 * @param llmProvider   the LLM provider used
 * @param modelName     the model used
 * @param tokensUsed    approximate token count of the response
 * @param respondedAt   timestamp of the response
 */
public record ChatResponse(
        String reply,
        CopilotPersona persona,
        LLMProvider llmProvider,
        String modelName,
        int tokensUsed,
        Instant respondedAt
) {
    public ChatResponse {
        if (reply == null) throw new IllegalArgumentException("reply must not be null");
        if (respondedAt == null) respondedAt = Instant.now();
    }
}

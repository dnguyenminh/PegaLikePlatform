package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.CopilotDefinition;
import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import vn.com.fecredit.bpm.agentic.domain.LLMProvider;

import java.util.List;

/**
 * Abstraction over LLM provider APIs.
 * Each provider (OpenAI, Anthropic, Google, Azure, AWS Bedrock) implements this interface.
 * Actual HTTP calls are stubbed for now — implementations return simulated responses.
 */
public interface LLMClient {

    /** Which provider this client handles. */
    LLMProvider provider();

    /**
     * Send a chat completion request to the LLM.
     *
     * @param definition the copilot definition containing model config
     * @param messages   the conversation messages
     * @return the LLM completion result
     */
    LLMCompletionResult complete(CopilotDefinition definition, List<ChatMessage> messages);

    /**
     * Result from an LLM completion call.
     *
     * @param text       the generated text
     * @param tokensUsed approximate token count
     */
    record LLMCompletionResult(String text, int tokensUsed) {
        public LLMCompletionResult {
            if (text == null) throw new IllegalArgumentException("text must not be null");
            if (tokensUsed < 0) throw new IllegalArgumentException("tokensUsed must not be negative");
        }
    }
}

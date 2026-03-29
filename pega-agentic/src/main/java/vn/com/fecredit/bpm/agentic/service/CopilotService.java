package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.ChatRequest;
import vn.com.fecredit.bpm.agentic.domain.ChatResponse;

/**
 * Service for the Agentic Copilot (Rule-Agentic-Copilot).
 * Resolves copilot rule definitions from the rules table, builds LLM requests,
 * and forwards them to the appropriate LLM provider.
 */
public interface CopilotService {

    /**
     * Process a chat request: resolve the copilot rule, build the LLM prompt,
     * call the provider, and return the response.
     *
     * @param request the inbound chat request
     * @return the copilot chat response
     */
    ChatResponse chat(ChatRequest request);
}

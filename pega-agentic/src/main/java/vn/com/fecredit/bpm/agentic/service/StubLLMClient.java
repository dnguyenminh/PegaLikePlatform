package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.CopilotDefinition;
import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import vn.com.fecredit.bpm.agentic.domain.LLMProvider;

import java.util.List;

/**
 * Stub LLM client that returns simulated responses.
 * Replace with real HTTP-based implementations per provider when API keys are configured.
 */
public class StubLLMClient implements LLMClient {

    private final LLMProvider llmProvider;

    public StubLLMClient(LLMProvider llmProvider) {
        this.llmProvider = llmProvider;
    }

    @Override
    public LLMProvider provider() {
        return llmProvider;
    }

    @Override
    public LLMCompletionResult complete(CopilotDefinition definition, List<ChatMessage> messages) {
        String lastUserMessage = messages.stream()
                .filter(m -> "user".equalsIgnoreCase(m.role()))
                .reduce((first, second) -> second)
                .map(ChatMessage::content)
                .orElse("");

        String reply = "[%s/%s] Stub response for persona %s: processed \"%s\"".formatted(
                llmProvider, definition.modelName(), definition.persona(),
                lastUserMessage.length() > 80 ? lastUserMessage.substring(0, 80) + "..." : lastUserMessage
        );

        int estimatedTokens = reply.length() / 4;
        return new LLMCompletionResult(reply, estimatedTokens);
    }
}

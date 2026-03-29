package vn.com.fecredit.bpm.agentic.domain;

import java.util.List;

/**
 * Inbound chat request for the Agentic Copilot endpoint.
 *
 * @param copilotRuleName the name of the Rule-Agentic-Copilot rule to resolve
 * @param className       the class context for rule resolution (e.g. "Work-Loan")
 * @param messages        conversation history (user/assistant turns)
 */
public record ChatRequest(
        String copilotRuleName,
        String className,
        List<ChatMessage> messages
) {
    /**
     * A single message in the conversation.
     *
     * @param role    "user", "assistant", or "system"
     * @param content the message text
     */
    public record ChatMessage(String role, String content) {
        public ChatMessage {
            if (role == null || role.isBlank()) throw new IllegalArgumentException("role must not be blank");
            if (content == null) throw new IllegalArgumentException("content must not be null");
        }
    }

    public ChatRequest {
        if (copilotRuleName == null || copilotRuleName.isBlank())
            throw new IllegalArgumentException("copilotRuleName must not be blank");
        if (className == null || className.isBlank())
            throw new IllegalArgumentException("className must not be blank");
        if (messages == null || messages.isEmpty())
            throw new IllegalArgumentException("messages must not be empty");
    }
}

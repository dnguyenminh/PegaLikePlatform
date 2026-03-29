package vn.com.fecredit.bpm.agentic.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Default implementation of {@link CopilotService}.
 * <ol>
 *   <li>Resolves the Rule-Agentic-Copilot rule from the rules table</li>
 *   <li>Deserializes JSONB content into {@link CopilotDefinition}</li>
 *   <li>Prepends the system prompt from the definition</li>
 *   <li>Delegates to the appropriate {@link LLMClient} via {@link LLMClientRegistry}</li>
 * </ol>
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CopilotServiceImpl implements CopilotService {

    static final String RULE_TYPE = "Rule-Agentic-Copilot";

    private final RuleRepository ruleRepository;
    private final LLMClientRegistry llmClientRegistry;
    private final ObjectMapper objectMapper;

    @Override
    public ChatResponse chat(ChatRequest request) {
        log.info("Copilot chat: rule={}, class={}", request.copilotRuleName(), request.className());

        // 1. Resolve the copilot rule
        Rule rule = resolveCopilotRule(request.copilotRuleName(), request.className());

        // 2. Deserialize JSONB content → CopilotDefinition
        CopilotDefinition definition = parseCopilotDefinition(rule.getContent());

        // 3. Build messages list with system prompt prepended
        List<ChatMessage> llmMessages = buildMessages(definition, request.messages());

        // 4. Call LLM provider
        LLMClient client = llmClientRegistry.getClient(definition.llmProvider());
        LLMClient.LLMCompletionResult result = client.complete(definition, llmMessages);

        log.info("Copilot response: provider={}, model={}, tokens={}",
                definition.llmProvider(), definition.modelName(), result.tokensUsed());

        return new ChatResponse(
                result.text(),
                definition.persona(),
                definition.llmProvider(),
                definition.modelName(),
                result.tokensUsed(),
                Instant.now()
        );
    }

    /**
     * Resolve the copilot rule from the rules table.
     * Looks for rule_type = 'Rule-Agentic-Copilot' with matching name and appliesTo,
     * status AVAILABLE or CHECKED_IN, highest version first.
     */
    Rule resolveCopilotRule(String ruleName, String className) {
        List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
                RULE_TYPE, ruleName, className,
                List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN)
        );

        if (candidates.isEmpty()) {
            throw new IllegalArgumentException(
                    "No Rule-Agentic-Copilot found: name=%s, appliesTo=%s".formatted(ruleName, className));
        }

        // findForResolutionNoTenant returns ordered by version DESC — take first
        return candidates.getFirst();
    }

    /**
     * Parse the JSONB content node into a CopilotDefinition record.
     */
    CopilotDefinition parseCopilotDefinition(JsonNode content) {
        try {
            return objectMapper.treeToValue(content, CopilotDefinition.class);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to parse Rule-Agentic-Copilot content: " + e.getMessage(), e);
        }
    }

    /**
     * Build the full message list: system prompt first, then user conversation.
     */
    List<ChatMessage> buildMessages(CopilotDefinition definition, List<ChatMessage> userMessages) {
        List<ChatMessage> messages = new ArrayList<>();

        // Prepend system prompt if defined
        String systemPrompt = definition.systemPrompt();
        if (systemPrompt != null && !systemPrompt.isBlank()) {
            messages.add(new ChatMessage("system", systemPrompt));
        }

        messages.addAll(userMessages);
        return List.copyOf(messages);
    }
}

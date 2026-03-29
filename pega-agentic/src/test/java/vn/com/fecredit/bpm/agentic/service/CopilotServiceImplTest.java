package vn.com.fecredit.bpm.agentic.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CopilotServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private LLMClientRegistry llmClientRegistry;
    private CopilotServiceImpl copilotService;

    @BeforeEach
    void setUp() {
        // Register a stub client for OPENAI
        llmClientRegistry = new LLMClientRegistry(
                List.of(new StubLLMClient(LLMProvider.OPENAI))
        );
        copilotService = new CopilotServiceImpl(ruleRepository, llmClientRegistry, objectMapper);
    }

    @Test
    void chat_resolvesRuleAndReturnsResponse() throws Exception {
        // Given: a copilot rule in the rules table
        CopilotDefinition def = new CopilotDefinition(
                CopilotPersona.ASSISTANT, LLMProvider.OPENAI, "gpt-4o",
                "You are a helpful BPM assistant.", 0.7, 2048
        );
        JsonNode content = objectMapper.valueToTree(def);

        Rule rule = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Agentic-Copilot")
                .name("DefaultCopilot")
                .appliesTo("Work-Loan")
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();

        when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Agentic-Copilot"), eq("DefaultCopilot"), eq("Work-Loan"), anyList()
        )).thenReturn(List.of(rule));

        ChatRequest request = new ChatRequest(
                "DefaultCopilot", "Work-Loan",
                List.of(new ChatMessage("user", "How do I create a new case?"))
        );

        // When
        ChatResponse response = copilotService.chat(request);

        // Then
        assertNotNull(response);
        assertNotNull(response.reply());
        assertFalse(response.reply().isBlank());
        assertEquals(CopilotPersona.ASSISTANT, response.persona());
        assertEquals(LLMProvider.OPENAI, response.llmProvider());
        assertEquals("gpt-4o", response.modelName());
        assertTrue(response.tokensUsed() >= 0);
        assertNotNull(response.respondedAt());
    }

    @Test
    void chat_throwsWhenRuleNotFound() {
        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

        ChatRequest request = new ChatRequest(
                "NonExistent", "Work-Loan",
                List.of(new ChatMessage("user", "Hello"))
        );

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> copilotService.chat(request));
        assertTrue(ex.getMessage().contains("No Rule-Agentic-Copilot found"));
    }

    @Test
    void chat_prependsSystemPromptFromDefinition() {
        CopilotDefinition def = new CopilotDefinition(
                CopilotPersona.REVIEWER, LLMProvider.OPENAI, "gpt-4o",
                "Review all rules carefully.", 0.3, 1024
        );

        List<ChatMessage> userMessages = List.of(new ChatMessage("user", "Check my decision table"));

        // Verify buildMessages includes system prompt
        List<ChatMessage> built = copilotService.buildMessages(def, userMessages);
        assertEquals(2, built.size());
        assertEquals("system", built.get(0).role());
        assertEquals("Review all rules carefully.", built.get(0).content());
        assertEquals("user", built.get(1).role());
    }

    @Test
    void chat_selectsHighestVersionRule() throws Exception {
        CopilotDefinition defV1 = new CopilotDefinition(
                CopilotPersona.ADVISOR, LLMProvider.ANTHROPIC, "claude-3-sonnet",
                "Old prompt", 0.5, 512
        );
        CopilotDefinition defV2 = new CopilotDefinition(
                CopilotPersona.ADVISOR, LLMProvider.ANTHROPIC, "claude-3-opus",
                "New prompt", 0.7, 2048
        );

        Rule ruleV2 = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Agentic-Copilot")
                .name("AdvisorCopilot")
                .appliesTo("Work-Loan")
                .version("01.02.01")
                .status(RuleStatus.AVAILABLE)
                .content(objectMapper.valueToTree(defV2))
                .build();

        Rule ruleV1 = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Agentic-Copilot")
                .name("AdvisorCopilot")
                .appliesTo("Work-Loan")
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(objectMapper.valueToTree(defV1))
                .build();

        // Repository returns ordered by version DESC
        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of(ruleV2, ruleV1));

        ChatRequest request = new ChatRequest(
                "AdvisorCopilot", "Work-Loan",
                List.of(new ChatMessage("user", "Optimize my process"))
        );

        ChatResponse response = copilotService.chat(request);

        // Should use V2 (highest version)
        assertEquals("claude-3-opus", response.modelName());
        assertEquals(CopilotPersona.ADVISOR, response.persona());
    }

    @Test
    void chat_fallsBackToStubForUnregisteredProvider() throws Exception {
        // Registry only has OPENAI, but rule uses GOOGLE
        CopilotDefinition def = new CopilotDefinition(
                CopilotPersona.ASSISTANT, LLMProvider.GOOGLE, "gemini-pro",
                "Help with BPM.", 0.7, 2048
        );
        JsonNode content = objectMapper.valueToTree(def);

        Rule rule = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Agentic-Copilot")
                .name("GoogleCopilot")
                .appliesTo("Work-Loan")
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();

        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of(rule));

        ChatRequest request = new ChatRequest(
                "GoogleCopilot", "Work-Loan",
                List.of(new ChatMessage("user", "Hello"))
        );

        // Should not throw — falls back to stub
        ChatResponse response = copilotService.chat(request);
        assertNotNull(response.reply());
        assertEquals(LLMProvider.GOOGLE, response.llmProvider());
    }
}

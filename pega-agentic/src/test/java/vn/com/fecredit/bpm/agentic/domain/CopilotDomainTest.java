package vn.com.fecredit.bpm.agentic.domain;

import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class CopilotDomainTest {

    @Test
    void copilotDefinition_validConstruction() {
        CopilotDefinition def = new CopilotDefinition(
                CopilotPersona.REVIEWER, LLMProvider.ANTHROPIC, "claude-3-opus",
                "Review rules.", 0.3, 1024
        );
        assertEquals(CopilotPersona.REVIEWER, def.persona());
        assertEquals(LLMProvider.ANTHROPIC, def.llmProvider());
        assertEquals("claude-3-opus", def.modelName());
        assertEquals(0.3, def.temperature());
        assertEquals(1024, def.maxTokens());
    }

    @Test
    void copilotDefinition_rejectsNullPersona() {
        assertThrows(IllegalArgumentException.class, () ->
                new CopilotDefinition(null, LLMProvider.OPENAI, "gpt-4", "prompt", 0.7, 2048));
    }

    @Test
    void copilotDefinition_rejectsInvalidTemperature() {
        assertThrows(IllegalArgumentException.class, () ->
                new CopilotDefinition(CopilotPersona.ASSISTANT, LLMProvider.OPENAI, "gpt-4", "prompt", 3.0, 2048));
    }

    @Test
    void copilotDefinition_rejectsNonPositiveMaxTokens() {
        assertThrows(IllegalArgumentException.class, () ->
                new CopilotDefinition(CopilotPersona.ASSISTANT, LLMProvider.OPENAI, "gpt-4", "prompt", 0.7, 0));
    }

    @Test
    void copilotDefinition_rejectsBlankModelName() {
        assertThrows(IllegalArgumentException.class, () ->
                new CopilotDefinition(CopilotPersona.ASSISTANT, LLMProvider.OPENAI, "  ", "prompt", 0.7, 2048));
    }

    @Test
    void chatRequest_validConstruction() {
        ChatRequest req = new ChatRequest("MyCopilot", "Work-Loan",
                List.of(new ChatMessage("user", "Hello")));
        assertEquals("MyCopilot", req.copilotRuleName());
        assertEquals("Work-Loan", req.className());
        assertEquals(1, req.messages().size());
    }

    @Test
    void chatRequest_rejectsEmptyMessages() {
        assertThrows(IllegalArgumentException.class, () ->
                new ChatRequest("MyCopilot", "Work-Loan", List.of()));
    }

    @Test
    void chatRequest_rejectsBlankRuleName() {
        assertThrows(IllegalArgumentException.class, () ->
                new ChatRequest("", "Work-Loan", List.of(new ChatMessage("user", "Hi"))));
    }

    @Test
    void chatMessage_rejectsBlankRole() {
        assertThrows(IllegalArgumentException.class, () ->
                new ChatMessage("", "Hello"));
    }

    @Test
    void chatResponse_setsDefaultTimestamp() {
        ChatResponse resp = new ChatResponse("reply", CopilotPersona.ASSISTANT,
                LLMProvider.OPENAI, "gpt-4o", 10, null);
        assertNotNull(resp.respondedAt());
    }

    @Test
    void llmProvider_allValuesPresent() {
        assertEquals(5, LLMProvider.values().length);
        assertNotNull(LLMProvider.valueOf("OPENAI"));
        assertNotNull(LLMProvider.valueOf("ANTHROPIC"));
        assertNotNull(LLMProvider.valueOf("GOOGLE"));
        assertNotNull(LLMProvider.valueOf("AZURE"));
        assertNotNull(LLMProvider.valueOf("AWS_BEDROCK"));
    }

    @Test
    void copilotPersona_allValuesPresent() {
        assertEquals(3, CopilotPersona.values().length);
        assertNotNull(CopilotPersona.valueOf("REVIEWER"));
        assertNotNull(CopilotPersona.valueOf("ASSISTANT"));
        assertNotNull(CopilotPersona.valueOf("ADVISOR"));
    }
}

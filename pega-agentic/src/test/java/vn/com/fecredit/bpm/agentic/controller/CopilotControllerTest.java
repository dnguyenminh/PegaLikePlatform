package vn.com.fecredit.bpm.agentic.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import vn.com.fecredit.bpm.agentic.service.CopilotService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CopilotController.class)
class CopilotControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private CopilotService copilotService;

    @Test
    void postChat_returnsOkWithResponse() throws Exception {
        ChatResponse response = new ChatResponse(
                "Here is how to create a case...",
                CopilotPersona.ASSISTANT,
                LLMProvider.OPENAI,
                "gpt-4o",
                42,
                Instant.parse("2025-01-15T10:00:00Z")
        );

        when(copilotService.chat(any(ChatRequest.class))).thenReturn(response);

        ChatRequest request = new ChatRequest(
                "DefaultCopilot", "Work-Loan",
                List.of(new ChatMessage("user", "How do I create a case?"))
        );

        mockMvc.perform(post("/api/v1/ai/copilot/chat")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reply").value("Here is how to create a case..."))
                .andExpect(jsonPath("$.persona").value("ASSISTANT"))
                .andExpect(jsonPath("$.llmProvider").value("OPENAI"))
                .andExpect(jsonPath("$.modelName").value("gpt-4o"))
                .andExpect(jsonPath("$.tokensUsed").value(42));
    }
}

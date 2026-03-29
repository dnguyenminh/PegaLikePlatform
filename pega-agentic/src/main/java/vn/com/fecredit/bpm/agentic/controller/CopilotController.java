package vn.com.fecredit.bpm.agentic.controller;

import vn.com.fecredit.bpm.agentic.domain.ChatRequest;
import vn.com.fecredit.bpm.agentic.domain.ChatResponse;
import vn.com.fecredit.bpm.agentic.service.CopilotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for the Agentic Copilot chat endpoint.
 */
@RestController
@RequestMapping("/api/v1/ai/copilot")
@RequiredArgsConstructor
public class CopilotController {

    private final CopilotService copilotService;

    /**
     * Chat with the Agentic Copilot.
     * Resolves the copilot rule, forwards to the configured LLM provider,
     * and returns the assistant's reply.
     */
    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest request) {
        ChatResponse response = copilotService.chat(request);
        return ResponseEntity.ok(response);
    }
}

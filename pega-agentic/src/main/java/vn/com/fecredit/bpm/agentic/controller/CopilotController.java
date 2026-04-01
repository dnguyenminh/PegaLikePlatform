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

    /**
     * GET /api/v1/ai/copilot/history/{sessionId} — Get chat history for a session.
     */
    @GetMapping("/history/{sessionId}")
    public ResponseEntity<java.util.Map<String, Object>> getHistory(@PathVariable String sessionId) {
        return ResponseEntity.ok(java.util.Map.of(
                "sessionId", sessionId,
                "messages", java.util.List.of()));
    }
}

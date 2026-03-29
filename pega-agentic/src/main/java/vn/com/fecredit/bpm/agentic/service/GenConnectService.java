package vn.com.fecredit.bpm.agentic.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.Map;

@Service
@Slf4j
public class GenConnectService {

    public String generateCompletion(String provider, String model, String systemPrompt, String userPrompt) {
        log.info("Requesting GenAI completion from {}: model={}, prompt={}", provider, model, userPrompt);
        
        // Mocking LLM response
        if (userPrompt.toLowerCase().contains("blueprint")) {
            return "{\"caseType\": \"LoanApplication\", \"stages\": [\"Submission\", \"Review\", \"Approval\"], \"fields\": [\"CustomerName\", \"Amount\", \"Term\"]}";
        }
        
        if (userPrompt.toLowerCase().contains("reason") || systemPrompt.toLowerCase().contains("agent")) {
            return "{\"reasoning\": \"The case " + userPrompt.substring(0, Math.min(10, userPrompt.length())) + " requires an address verification tool.\", \"action\": \"VERIFY_ADDRESS\", \"confidence\": 0.98, \"parameters\": {\"type\": \"postal\"}}";
        }
        
        return "Generic AI response for: " + userPrompt;
    }

    public Map<String, String> listAvailableProviders() {
        return Map.of(
            "OPENAI", "GPT-4, GPT-3.5-Turbo",
            "ANTHROPIC", "Claude-3-Opus, Claude-3-Sonnet",
            "GOOGLE_VERTEX", "Gemini-Pro, Gemini-Ultra",
            "AZURE_OPENAI", "GPT-4 (Azure)"
        );
    }
}

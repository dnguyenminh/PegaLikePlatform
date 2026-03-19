package com.antigravity.pega.service;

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

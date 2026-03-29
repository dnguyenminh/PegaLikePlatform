package vn.com.fecredit.bpm.agentic.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class BlueprintGeneratorService {

    private final GenConnectService genConnectService;

    public Map<String, Object> generateBlueprint(String businessObjective) {
        log.info("Generating blueprint for objective: {}", businessObjective);
        
        String systemPrompt = "You are a Pega LSA. Generate a JSON blueprint for a BPM application. Output keys: caseType, description, stages (list), steps (map of stage to list), dataModel (list of objects with name/type).";
        
        String aiResponse = genConnectService.generateCompletion("GOOGLE_VERTEX", "Gemini-Pro", systemPrompt, businessObjective);
        
        log.info("AI Blueprint raw response: {}", aiResponse);
        
        // In a real system, we'd use Jackson to parse and then potentially 
        // call CaseService/WorkflowEngine to actually create records.
        return Map.of(
            "objective", businessObjective,
            "blueprint", aiResponse,
            "status", "GENERATED",
            "nextSteps", List.of("Review Data Model", "Approve Stages", "Generate Rulesets")
        );
    }

    public String suggestRules(String context) {
        log.info("Suggesting rules for context: {}", context);
        return genConnectService.generateCompletion("OPENAI", "GPT-4", "Suggest Decision Tables or Validation rules.", context);
    }
}

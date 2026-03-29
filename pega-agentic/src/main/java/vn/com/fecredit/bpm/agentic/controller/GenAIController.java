package vn.com.fecredit.bpm.agentic.controller;

import vn.com.fecredit.bpm.agentic.service.BlueprintGeneratorService;
import vn.com.fecredit.bpm.agentic.service.GenConnectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/genai")
@RequiredArgsConstructor
public class GenAIController {

    private final GenConnectService genConnectService;
    private final BlueprintGeneratorService blueprintGeneratorService;

    @GetMapping("/providers")
    public ResponseEntity<Map<String, String>> getProviders() {
        return ResponseEntity.ok(genConnectService.listAvailableProviders());
    }

    @PostMapping("/blueprint")
    public ResponseEntity<Map<String, Object>> generateBlueprint(@RequestBody Map<String, String> request) {
        String objective = request.getOrDefault("objective", "New BPM App");
        return ResponseEntity.ok(blueprintGeneratorService.generateBlueprint(objective));
    }

    @PostMapping("/suggest-rules")
    public ResponseEntity<String> suggestRules(@RequestBody Map<String, String> request) {
        String context = request.getOrDefault("context", "");
        return ResponseEntity.ok(blueprintGeneratorService.suggestRules(context));
    }
}

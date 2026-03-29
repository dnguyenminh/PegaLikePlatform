package vn.com.fecredit.bpm.agentic.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.agentic.domain.AdaptiveModelDefinition;
import vn.com.fecredit.bpm.agentic.domain.PredictionRequest;
import vn.com.fecredit.bpm.agentic.domain.PredictionResult;
import vn.com.fecredit.bpm.agentic.service.AdaptiveModelService;

/**
 * REST controller for Adaptive Model operations.
 * Provides endpoints for resolving models, making predictions,
 * recording outcomes, and checking performance.
 */
@RestController
@RequestMapping("/api/v1/ai/adaptive-models")
@RequiredArgsConstructor
public class AdaptiveModelController {

    private final AdaptiveModelService adaptiveModelService;

    @GetMapping("/{modelRuleName}")
    public ResponseEntity<AdaptiveModelDefinition> resolveModel(
            @PathVariable String modelRuleName,
            @RequestParam String contextClass) {
        return adaptiveModelService.resolveModel(modelRuleName, contextClass)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/predict")
    public ResponseEntity<PredictionResult> predict(@RequestBody PredictionRequest request) {
        return ResponseEntity.ok(adaptiveModelService.predict(request));
    }

    @PostMapping("/{modelRuleName}/outcomes")
    public ResponseEntity<Void> recordOutcome(
            @PathVariable String modelRuleName,
            @RequestParam String caseId,
            @RequestParam String actualOutcome) {
        adaptiveModelService.recordOutcome(modelRuleName, caseId, actualOutcome);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{modelRuleName}/performance")
    public ResponseEntity<Double> getPerformance(
            @PathVariable String modelRuleName,
            @RequestParam String contextClass) {
        return adaptiveModelService.getPerformanceScore(modelRuleName, contextClass)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}

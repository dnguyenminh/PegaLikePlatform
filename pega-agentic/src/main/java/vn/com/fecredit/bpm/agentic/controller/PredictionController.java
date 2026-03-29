package vn.com.fecredit.bpm.agentic.controller;

import vn.com.fecredit.bpm.agentic.domain.MLModelEntity;
import vn.com.fecredit.bpm.agentic.domain.MLPredictionResultEntity;
import vn.com.fecredit.bpm.agentic.service.PredictionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/predictions")
@RequiredArgsConstructor
public class PredictionController {

    private final PredictionService predictionService;

    @PostMapping("/models")
    public ResponseEntity<MLModelEntity> registerModel(@RequestBody MLModelEntity model) {
        return ResponseEntity.ok(predictionService.registerModel(model));
    }

    @PostMapping("/models/{id}/predict")
    public ResponseEntity<MLPredictionResultEntity> predict(
            @PathVariable Long id,
            @RequestParam String caseId,
            @RequestBody Map<String, Object> features) {
        return ResponseEntity.ok(predictionService.predict(id, caseId, features));
    }

    @PostMapping("/results/{id}/outcome")
    public ResponseEntity<Void> recordOutcome(
            @PathVariable Long id,
            @RequestParam String actualOutcome) {
        predictionService.recordOutcome(id, actualOutcome);
        return ResponseEntity.ok().build();
    }
}

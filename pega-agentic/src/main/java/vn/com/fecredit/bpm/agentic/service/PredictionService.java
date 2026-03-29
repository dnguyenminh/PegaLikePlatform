package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.MLModelEntity;
import vn.com.fecredit.bpm.agentic.domain.MLPredictionResultEntity;
import vn.com.fecredit.bpm.agentic.repository.MLModelRepository;
import vn.com.fecredit.bpm.agentic.repository.MLPredictionResultRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Map;
import java.util.Random;

@Service
@RequiredArgsConstructor
@Slf4j
public class PredictionService {

    private final MLModelRepository modelRepository;
    private final MLPredictionResultRepository resultRepository;
    private final Random random = new Random();

    public MLModelEntity registerModel(MLModelEntity model) {
        log.info("Registering ML Model: {} [type={}]", model.getName(), model.getModelType());
        return modelRepository.save(model);
    }

    @Transactional
    public MLPredictionResultEntity predict(Long modelId, String caseId, Map<String, Object> features) {
        MLModelEntity model = modelRepository.findById(modelId)
                .orElseThrow(() -> new RuntimeException("Model not found: " + modelId));

        log.info("Executing prediction for model: {} on case: {}", model.getName(), caseId);

        // Mock prediction logic
        double propensity = random.nextDouble();
        String predictedValue = propensity > 0.5 ? "APPROVE" : "REJECT";

        MLPredictionResultEntity result = MLPredictionResultEntity.builder()
                .model(model)
                .caseId(caseId)
                .inputFeatures(features.toString())
                .predictedValue(predictedValue)
                .propensity(propensity)
                .timestamp(Instant.now())
                .build();

        return resultRepository.save(result);
    }

    @Transactional
    public void recordOutcome(Long resultId, String actualOutcome) {
        MLPredictionResultEntity result = resultRepository.findById(resultId)
                .orElseThrow(() -> new RuntimeException("Prediction result not found: " + resultId));

        log.info("Recording outcome for prediction {}: actual={}", resultId, actualOutcome);
        result.setActualOutcome(actualOutcome);
        result.setFeedbackReceivedAt(Instant.now());

        // For Adaptive Models, this is where we would trigger incremental learning
        if ("ADAPTIVE".equals(result.getModel().getModelType())) {
            updateAdaptiveModel(result.getModel(), result);
        }

        resultRepository.save(result);
    }

    private void updateAdaptiveModel(MLModelEntity model, MLPredictionResultEntity result) {
        log.info("Updating Adaptive Model {} based on outcome: {}", model.getName(), result.getActualOutcome());
        // Incremental learning logic would go here
    }
}

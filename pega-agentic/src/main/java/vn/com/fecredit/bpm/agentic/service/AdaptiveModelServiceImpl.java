package vn.com.fecredit.bpm.agentic.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Implementation of {@link AdaptiveModelService}.
 * <p>
 * Resolves Rule-Decision-AdaptiveModel rules from the rules table,
 * performs stub predictions (weighted random based on predictors),
 * and tracks performance via in-memory outcome recording.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AdaptiveModelServiceImpl implements AdaptiveModelService {

    static final String RULE_TYPE = "Rule-Decision-AdaptiveModel";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    /**
     * In-memory store for outcome tracking: key = modelRuleName:caseId, value = actual outcome.
     * In production, this would be persisted to the database.
     */
    private final Map<String, String> outcomeStore = new ConcurrentHashMap<>();

    /**
     * In-memory store for prediction history: key = modelRuleName:caseId, value = predicted outcome.
     */
    private final Map<String, String> predictionStore = new ConcurrentHashMap<>();

    private final Random random = new Random();

    @Override
    public Optional<AdaptiveModelDefinition> resolveModel(String modelRuleName, String contextClass) {
        log.info("Resolving Adaptive Model: name={}, contextClass={}", modelRuleName, contextClass);

        List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
            RULE_TYPE, modelRuleName, contextClass,
            List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN)
        );

        if (candidates.isEmpty()) {
            log.warn("No Adaptive Model found: name={}, contextClass={}", modelRuleName, contextClass);
            return Optional.empty();
        }

        // findForResolutionNoTenant returns ordered by version DESC — take first (highest version)
        Rule rule = candidates.getFirst();
        return Optional.of(parseDefinition(rule.getContent()));
    }

    @Override
    public PredictionResult predict(PredictionRequest request) {
        log.info("Predicting: model={}, contextClass={}, caseId={}",
            request.modelRuleName(), request.contextClass(), request.caseId());

        AdaptiveModelDefinition definition = resolveModel(request.modelRuleName(), request.contextClass())
            .orElseThrow(() -> new IllegalArgumentException(
                "Adaptive Model not found: name=%s, contextClass=%s"
                    .formatted(request.modelRuleName(), request.contextClass())));

        // Compute weighted scores for each outcome based on predictors
        Map<String, Double> outcomeScores = computeOutcomeScores(definition, request.inputs());

        // Select the outcome with the highest score
        String predictedOutcome = outcomeScores.entrySet().stream()
            .max(Map.Entry.comparingByValue())
            .map(Map.Entry::getKey)
            .orElse(definition.outcomes().getFirst().label());

        double propensity = outcomeScores.getOrDefault(predictedOutcome, 0.5);

        // Store prediction for later outcome tracking
        String storeKey = request.modelRuleName() + ":" + request.caseId();
        predictionStore.put(storeKey, predictedOutcome);

        log.info("Prediction result: outcome={}, propensity={}", predictedOutcome, propensity);

        return new PredictionResult(
            request.modelRuleName(),
            request.caseId(),
            predictedOutcome,
            propensity,
            outcomeScores,
            Instant.now()
        );
    }

    @Override
    public void recordOutcome(String modelRuleName, String caseId, String actualOutcome) {
        log.info("Recording outcome: model={}, caseId={}, outcome={}", modelRuleName, caseId, actualOutcome);
        String storeKey = modelRuleName + ":" + caseId;
        outcomeStore.put(storeKey, actualOutcome);
    }

    @Override
    public Optional<Double> getPerformanceScore(String modelRuleName, String contextClass) {
        // Calculate accuracy from recorded outcomes vs predictions
        long total = 0;
        long correct = 0;

        for (Map.Entry<String, String> entry : outcomeStore.entrySet()) {
            if (entry.getKey().startsWith(modelRuleName + ":")) {
                total++;
                String predicted = predictionStore.get(entry.getKey());
                if (predicted != null && predicted.equals(entry.getValue())) {
                    correct++;
                }
            }
        }

        if (total == 0) {
            return Optional.empty();
        }

        return Optional.of((double) correct / total);
    }

    /**
     * Compute outcome scores using a weighted random approach based on predictors.
     * This is a stub implementation — in production, this would call an actual ML model.
     */
    Map<String, Double> computeOutcomeScores(AdaptiveModelDefinition definition, Map<String, Object> inputs) {
        Map<String, Double> scores = new LinkedHashMap<>();
        List<Outcome> outcomes = definition.outcomes();
        List<Predictor> predictors = definition.predictors();

        if (outcomes.isEmpty()) {
            return scores;
        }

        // Calculate a base score influenced by how many predictors have matching inputs
        double totalWeight = predictors.stream().mapToDouble(Predictor::weight).sum();
        double matchedWeight = 0.0;

        for (Predictor predictor : predictors) {
            if (inputs.containsKey(predictor.property()) && inputs.get(predictor.property()) != null) {
                matchedWeight += predictor.weight();
            }
        }

        double inputCoverage = totalWeight > 0 ? matchedWeight / totalWeight : 0.5;

        // Distribute scores across outcomes, biasing positive outcomes when input coverage is high
        for (Outcome outcome : outcomes) {
            double baseScore;
            if (outcome.positive()) {
                baseScore = 0.3 + (inputCoverage * 0.4) + (random.nextDouble() * 0.1);
            } else {
                baseScore = 0.2 + ((1.0 - inputCoverage) * 0.3) + (random.nextDouble() * 0.1);
            }
            scores.put(outcome.label(), Math.min(1.0, Math.max(0.0, baseScore)));
        }

        // Normalize scores to sum to 1.0
        double sum = scores.values().stream().mapToDouble(Double::doubleValue).sum();
        if (sum > 0) {
            scores.replaceAll((k, v) -> v / sum);
        }

        return scores;
    }

    /**
     * Parse the JSONB content node into an AdaptiveModelDefinition record.
     */
    AdaptiveModelDefinition parseDefinition(JsonNode content) {
        try {
            return objectMapper.treeToValue(content, AdaptiveModelDefinition.class);
        } catch (Exception e) {
            throw new IllegalStateException(
                "Failed to parse Rule-Decision-AdaptiveModel content: " + e.getMessage(), e);
        }
    }
}

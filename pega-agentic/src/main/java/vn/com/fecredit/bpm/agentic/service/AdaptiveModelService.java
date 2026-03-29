package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.AdaptiveModelDefinition;
import vn.com.fecredit.bpm.agentic.domain.PredictionRequest;
import vn.com.fecredit.bpm.agentic.domain.PredictionResult;

import java.util.Optional;

/**
 * Service for Adaptive Model operations (Rule-Decision-AdaptiveModel).
 * <p>
 * Resolves adaptive model rules from the rules table, makes predictions
 * based on input data, and tracks model performance.
 *
 * @see <a href="requirements A10.2, C15.1-C15.4">Adaptive Model requirements</a>
 */
public interface AdaptiveModelService {

    /**
     * Resolve an Adaptive Model definition from the rules table.
     *
     * @param modelRuleName the rule name
     * @param contextClass  the class context for resolution
     * @return the model definition, or empty if not found
     */
    Optional<AdaptiveModelDefinition> resolveModel(String modelRuleName, String contextClass);

    /**
     * Make a prediction using the specified Adaptive Model.
     * The actual ML prediction is stubbed — returns weighted random based on predictors.
     *
     * @param request the prediction request with model name, context, and input features
     * @return the prediction result with outcome and propensity score
     * @throws IllegalArgumentException if the model rule is not found
     */
    PredictionResult predict(PredictionRequest request);

    /**
     * Record the actual outcome for a previous prediction, enabling model learning.
     *
     * @param modelRuleName the model rule name
     * @param caseId        the case ID
     * @param actualOutcome the actual outcome that occurred
     */
    void recordOutcome(String modelRuleName, String caseId, String actualOutcome);

    /**
     * Get the current performance score for a model.
     *
     * @param modelRuleName the model rule name
     * @param contextClass  the class context
     * @return the performance score (0.0 to 1.0), or empty if no data
     */
    Optional<Double> getPerformanceScore(String modelRuleName, String contextClass);
}

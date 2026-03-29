package vn.com.fecredit.bpm.agentic.domain;

import java.util.List;

/**
 * Definition of an Adaptive Model, deserialized from Rule-Decision-AdaptiveModel JSONB content.
 * <p>
 * Stored in the {@code rules} table with {@code rule_type = 'Rule-Decision-AdaptiveModel'}.
 *
 * @param contextClass     the class this model applies to (e.g. "Work-Loan-PersonalLoan")
 * @param predictors       list of predictor definitions (features)
 * @param outcomes          list of possible outcomes (positive/negative)
 * @param performanceMetric the metric used to evaluate model quality
 * @param modelType         the ML model type (e.g. "GRADIENT_BOOSTING", "NAIVE_BAYES")
 * @param trainingConfig    optional training configuration
 */
public record AdaptiveModelDefinition(
    String contextClass,
    List<Predictor> predictors,
    List<Outcome> outcomes,
    PerformanceMetric performanceMetric,
    String modelType,
    TrainingConfig trainingConfig
) {
    /**
     * Training configuration for the adaptive model.
     *
     * @param learningRate    learning rate for incremental updates
     * @param explorationRate exploration rate for multi-armed bandit
     * @param maxSamples      maximum training samples to retain
     */
    public record TrainingConfig(
        double learningRate,
        double explorationRate,
        int maxSamples
    ) {
        public static final TrainingConfig DEFAULT = new TrainingConfig(0.1, 0.05, 10000);
    }
}

package vn.com.fecredit.bpm.agentic.domain;

import java.time.Instant;
import java.util.Map;

/**
 * Result of an Adaptive Model prediction.
 *
 * @param modelRuleName   the model rule name used
 * @param caseId          the case this prediction was made for
 * @param predictedOutcome the predicted outcome label
 * @param propensity       confidence score (0.0 to 1.0)
 * @param outcomeScores    scores for each possible outcome
 * @param timestamp        when the prediction was made
 */
public record PredictionResult(
    String modelRuleName,
    String caseId,
    String predictedOutcome,
    double propensity,
    Map<String, Double> outcomeScores,
    Instant timestamp
) {}

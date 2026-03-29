package vn.com.fecredit.bpm.agentic.domain;

import java.util.Map;

/**
 * Request to make a prediction using an Adaptive Model.
 *
 * @param modelRuleName the name of the Rule-Decision-AdaptiveModel rule
 * @param contextClass  the class context for rule resolution
 * @param caseId        the case ID this prediction is for
 * @param inputs        map of predictor property names to their values
 */
public record PredictionRequest(
    String modelRuleName,
    String contextClass,
    String caseId,
    Map<String, Object> inputs
) {}

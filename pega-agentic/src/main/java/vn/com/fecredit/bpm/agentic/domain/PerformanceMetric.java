package vn.com.fecredit.bpm.agentic.domain;

/**
 * Performance metric used to evaluate Adaptive Model quality.
 * Corresponds to Rule-Decision-AdaptiveModel performanceMetric field.
 *
 * @see <a href="requirements A10.2">Adaptive Model metrics</a>
 */
public enum PerformanceMetric {
    AUC,
    F1,
    ACCURACY
}

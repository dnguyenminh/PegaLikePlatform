package vn.com.fecredit.bpm.agentic.domain;

/**
 * A single predictor (feature) used by an Adaptive Model.
 *
 * @param property the property/field name used as input feature
 * @param type     the data type: NUMERIC or SYMBOLIC
 * @param weight   optional weight for this predictor (0.0-1.0), defaults to equal weight
 */
public record Predictor(
    String property,
    PredictorType type,
    double weight
) {
    public enum PredictorType {
        NUMERIC,
        SYMBOLIC
    }

    /**
     * Convenience constructor with default weight of 1.0.
     */
    public Predictor(String property, PredictorType type) {
        this(property, type, 1.0);
    }
}

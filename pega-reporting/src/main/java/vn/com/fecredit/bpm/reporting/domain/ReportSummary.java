package vn.com.fecredit.bpm.reporting.domain;

/**
 * Summary (aggregation) definition within a Report Definition.
 *
 * @param property  the property to aggregate
 * @param function  the aggregation function (COUNT, SUM, AVG, MIN, MAX, COUNT_DISTINCT)
 */
public record ReportSummary(
    String property,
    SummaryFunction function
) {
    public ReportSummary {
        if (property == null || property.isBlank()) {
            throw new IllegalArgumentException("Summary property must not be blank");
        }
        if (function == null) {
            throw new IllegalArgumentException("Summary function must not be null");
        }
    }
}

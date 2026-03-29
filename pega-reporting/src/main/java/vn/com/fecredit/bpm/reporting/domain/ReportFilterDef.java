package vn.com.fecredit.bpm.reporting.domain;

import java.util.Map;

/**
 * Filter definition for a Report Definition, supporting logic strings.
 * <p>
 * The logicString defines how conditions are combined, e.g. "A AND (B OR C)".
 * Each condition is identified by its id (A, B, C...) in the conditions map.
 *
 * @param logicString  boolean expression combining condition ids (e.g. "A AND B OR C")
 * @param conditions   map of condition id → FilterCondition
 */
public record ReportFilterDef(
    String logicString,
    Map<String, FilterCondition> conditions
) {
    public ReportFilterDef {
        if (conditions == null) {
            conditions = Map.of();
        }
    }
}

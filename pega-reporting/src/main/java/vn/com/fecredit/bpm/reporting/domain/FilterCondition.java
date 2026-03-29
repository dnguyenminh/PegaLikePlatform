package vn.com.fecredit.bpm.reporting.domain;

/**
 * A single filter condition within a Report Definition.
 *
 * @param id        condition identifier used in logicString (e.g. "A", "B", "C")
 * @param property  the property path to filter on
 * @param operator  comparison operator (==, !=, >, <, IN, BETWEEN, LIKE, IS_NULL, etc.)
 * @param value     the filter value (null for IS_NULL)
 * @param isPrompted whether the user is prompted for this value at runtime
 */
public record FilterCondition(
    String id,
    String property,
    String operator,
    String value,
    boolean isPrompted
) {
    public FilterCondition {
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("Filter condition id must not be blank");
        }
        if (property == null || property.isBlank()) {
            throw new IllegalArgumentException("Filter condition property must not be blank");
        }
        if (operator == null || operator.isBlank()) {
            throw new IllegalArgumentException("Filter condition operator must not be blank");
        }
    }
}

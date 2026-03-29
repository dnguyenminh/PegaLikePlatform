package vn.com.fecredit.bpm.reporting.domain;

/**
 * Sorting definition within a Report Definition.
 *
 * @param property   the property to sort by
 * @param direction  ASC or DESC
 */
public record ReportSortDef(
    String property,
    SortDirection direction
) {
    public ReportSortDef {
        if (property == null || property.isBlank()) {
            throw new IllegalArgumentException("Sort property must not be blank");
        }
        if (direction == null) {
            direction = SortDirection.ASC;
        }
    }
}

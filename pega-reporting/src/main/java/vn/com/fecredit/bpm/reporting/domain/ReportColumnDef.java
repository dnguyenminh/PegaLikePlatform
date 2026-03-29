package vn.com.fecredit.bpm.reporting.domain;

/**
 * Column definition within a Report Definition (Rule-Obj-Report-Definition).
 * Stored as part of JSONB content in the rules table.
 *
 * @param property  property path to select (e.g. "status", "case_data->>'amount'")
 * @param heading   display heading for the column
 * @param sortable  whether the column supports sorting
 * @param format    optional display format (e.g. "currency", "date")
 */
public record ReportColumnDef(
    String property,
    String heading,
    boolean sortable,
    String format
) {
    public ReportColumnDef {
        if (property == null || property.isBlank()) {
            throw new IllegalArgumentException("Column property must not be blank");
        }
        if (heading == null || heading.isBlank()) {
            heading = property;
        }
    }
}

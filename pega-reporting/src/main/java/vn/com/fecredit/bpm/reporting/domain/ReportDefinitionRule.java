package vn.com.fecredit.bpm.reporting.domain;

import java.util.List;

/**
 * Report Definition rule content (Rule-Obj-Report-Definition).
 * This record represents the JSONB content stored in the rules table.
 * <p>
 * Supports columns, summaries (COUNT/SUM/AVG/MIN/MAX), filters with logicString,
 * sorting, and maxRows.
 *
 * @param name        report name
 * @param appliesTo   the class this report runs against (e.g. "Work-Loan")
 * @param reportType  LIST, SUMMARY, or CHART
 * @param columns     column definitions (property + heading)
 * @param summaries   aggregation definitions (property + function)
 * @param filter      filter definition with logicString and conditions
 * @param sorting     sort definitions (property + direction)
 * @param maxRows     maximum rows to return (default 500)
 */
public record ReportDefinitionRule(
    String name,
    String appliesTo,
    ReportType reportType,
    List<ReportColumnDef> columns,
    List<ReportSummary> summaries,
    ReportFilterDef filter,
    List<ReportSortDef> sorting,
    int maxRows
) {
    public ReportDefinitionRule {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Report name must not be blank");
        }
        if (appliesTo == null || appliesTo.isBlank()) {
            throw new IllegalArgumentException("Report appliesTo must not be blank");
        }
        if (reportType == null) {
            reportType = ReportType.LIST;
        }
        if (columns == null) {
            columns = List.of();
        }
        if (summaries == null) {
            summaries = List.of();
        }
        if (sorting == null) {
            sorting = List.of();
        }
        if (maxRows <= 0) {
            maxRows = 500;
        }
    }
}

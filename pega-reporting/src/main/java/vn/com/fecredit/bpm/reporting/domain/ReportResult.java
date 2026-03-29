package vn.com.fecredit.bpm.reporting.domain;

import java.time.Instant;
import java.util.List;
import java.util.Map;

/**
 * Result of executing a Report Definition.
 *
 * @param reportName   the report name
 * @param columns      column headings in order
 * @param rows         list of row data (column name → value)
 * @param summaries    summary results (label → value)
 * @param totalRows    total number of rows returned
 * @param executedAt   timestamp of execution
 * @param executionMs  execution time in milliseconds
 */
public record ReportResult(
    String reportName,
    List<String> columns,
    List<Map<String, Object>> rows,
    Map<String, Object> summaries,
    int totalRows,
    Instant executedAt,
    long executionMs
) {}

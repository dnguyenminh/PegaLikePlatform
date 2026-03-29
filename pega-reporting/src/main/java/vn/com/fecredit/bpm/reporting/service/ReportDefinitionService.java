package vn.com.fecredit.bpm.reporting.service;

import vn.com.fecredit.bpm.reporting.domain.ReportDefinitionRule;
import vn.com.fecredit.bpm.reporting.domain.ReportResult;

import java.util.Map;
import java.util.Optional;

/**
 * Service for resolving and executing Report Definitions (Rule-Obj-Report-Definition).
 * <p>
 * Report Definitions are stored as Rules in the rules table with
 * {@code rule_type = "Rule-Obj-Report-Definition"} and JSONB content
 * containing columns, summaries, filters, sorting, and maxRows.
 */
public interface ReportDefinitionService {

    /**
     * Resolve a Report Definition by name from the rules table.
     *
     * @param reportName the report rule name
     * @return the parsed report definition, or empty if not found
     */
    Optional<ReportDefinitionRule> resolveReport(String reportName);

    /**
     * Execute a report by name, building a dynamic SQL query from its definition.
     *
     * @param reportName    the report rule name
     * @param runtimeParams runtime parameter values for prompted filter conditions
     * @return the report execution result
     */
    ReportResult executeReport(String reportName, Map<String, Object> runtimeParams);

    /**
     * Build the SQL query for a report definition without executing it.
     * Useful for preview/debugging.
     *
     * @param definition    the report definition
     * @param runtimeParams runtime parameter values
     * @return the generated SQL query and parameters
     */
    ReportQueryBuilder.QueryResult buildQuery(ReportDefinitionRule definition,
                                               Map<String, Object> runtimeParams);
}

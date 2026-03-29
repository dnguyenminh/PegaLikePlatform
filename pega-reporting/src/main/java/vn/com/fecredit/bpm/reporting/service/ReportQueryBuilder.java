package vn.com.fecredit.bpm.reporting.service;

import vn.com.fecredit.bpm.reporting.domain.*;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Converts a {@link ReportDefinitionRule} into a dynamic SQL query string
 * with named parameters. Supports columns, summaries, filters with logicString,
 * sorting, and maxRows.
 * <p>
 * The generated SQL targets the {@code case_instances} table by default,
 * with JSONB property access for dynamic fields via {@code case_data->>'property'}.
 */
public class ReportQueryBuilder {

    /** Well-known exposed columns on case_instances that don't need JSONB access. */
    private static final Set<String> EXPOSED_COLUMNS = Set.of(
        "case_id", "case_type", "status", "current_stage", "urgency",
        "assigned_to", "work_queue", "tenant_id", "created_by",
        "created_at", "updated_at", "resolved_at", "id"
    );

    private static final Pattern CONDITION_ID_PATTERN = Pattern.compile("\\b([A-Z])\\b");

    /**
     * Build result containing the SQL string and parameter map.
     */
    public record QueryResult(String sql, Map<String, Object> parameters) {}

    /**
     * Build a SELECT query from the report definition.
     *
     * @param report          the report definition rule
     * @param runtimeParams   runtime filter values for prompted conditions (condition id → value)
     * @return query result with SQL and parameters
     */
    public QueryResult buildQuery(ReportDefinitionRule report, Map<String, Object> runtimeParams) {
        Map<String, Object> params = new LinkedHashMap<>();
        StringBuilder sql = new StringBuilder();

        boolean hasSummaries = report.summaries() != null && !report.summaries().isEmpty();

        // SELECT clause
        sql.append("SELECT ");
        if (hasSummaries) {
            sql.append(buildSummarySelect(report));
        } else {
            sql.append(buildColumnSelect(report));
        }

        // FROM clause
        sql.append(" FROM case_instances ci");

        // WHERE clause
        String whereClause = buildWhereClause(report, runtimeParams, params);
        if (!whereClause.isEmpty()) {
            sql.append(" WHERE ").append(whereClause);
        }

        // GROUP BY (for summaries)
        if (hasSummaries && !report.columns().isEmpty()) {
            sql.append(" GROUP BY ");
            StringJoiner groupBy = new StringJoiner(", ");
            for (ReportColumnDef col : report.columns()) {
                groupBy.add(resolveColumn(col.property()));
            }
            sql.append(groupBy);
        }

        // ORDER BY
        if (!report.sorting().isEmpty()) {
            sql.append(" ORDER BY ");
            StringJoiner orderBy = new StringJoiner(", ");
            for (ReportSortDef sort : report.sorting()) {
                orderBy.add(resolveColumn(sort.property()) + " " + sort.direction().name());
            }
            sql.append(orderBy);
        }

        // LIMIT
        sql.append(" LIMIT ").append(report.maxRows());

        return new QueryResult(sql.toString(), params);
    }

    private String buildColumnSelect(ReportDefinitionRule report) {
        if (report.columns().isEmpty()) {
            return "*";
        }
        StringJoiner joiner = new StringJoiner(", ");
        for (ReportColumnDef col : report.columns()) {
            String resolved = resolveColumn(col.property());
            joiner.add(resolved + " AS " + sanitizeAlias(col.heading()));
        }
        return joiner.toString();
    }

    private String buildSummarySelect(ReportDefinitionRule report) {
        StringJoiner joiner = new StringJoiner(", ");

        // Include group-by columns first
        for (ReportColumnDef col : report.columns()) {
            String resolved = resolveColumn(col.property());
            joiner.add(resolved + " AS " + sanitizeAlias(col.heading()));
        }

        // Then summaries
        for (ReportSummary summary : report.summaries()) {
            String resolved = resolveColumn(summary.property());
            String func = switch (summary.function()) {
                case COUNT -> "COUNT(" + resolved + ")";
                case SUM -> "SUM((" + resolved + ")::numeric)";
                case AVG -> "AVG((" + resolved + ")::numeric)";
                case MIN -> "MIN(" + resolved + ")";
                case MAX -> "MAX(" + resolved + ")";
                case COUNT_DISTINCT -> "COUNT(DISTINCT " + resolved + ")";
            };
            joiner.add(func + " AS " + sanitizeAlias(summary.function().name().toLowerCase() + "_" + summary.property()));
        }
        return joiner.toString();
    }

    String buildWhereClause(ReportDefinitionRule report, Map<String, Object> runtimeParams,
                                    Map<String, Object> params) {
        if (report.filter() == null || report.filter().conditions().isEmpty()) {
            return "";
        }

        ReportFilterDef filterDef = report.filter();
        Map<String, FilterCondition> conditions = filterDef.conditions();

        // Build SQL fragment for each condition
        Map<String, String> conditionSql = new LinkedHashMap<>();
        for (Map.Entry<String, FilterCondition> entry : conditions.entrySet()) {
            String condId = entry.getKey();
            FilterCondition cond = entry.getValue();
            String fragment = buildConditionFragment(cond, condId, runtimeParams, params);
            if (fragment != null) {
                conditionSql.put(condId, fragment);
            }
        }

        if (conditionSql.isEmpty()) {
            return "";
        }

        // Apply logicString or default to AND-ing all conditions
        String logicString = filterDef.logicString();
        if (logicString == null || logicString.isBlank()) {
            return String.join(" AND ", conditionSql.values());
        }

        return applyLogicString(logicString, conditionSql);
    }

    private String buildConditionFragment(FilterCondition cond, String condId,
                                           Map<String, Object> runtimeParams,
                                           Map<String, Object> params) {
        String col = resolveColumn(cond.property());
        String paramName = "p_" + condId;

        // Determine value: prompted conditions use runtime params
        String value = cond.value();
        if (cond.isPrompted() && runtimeParams != null && runtimeParams.containsKey(condId)) {
            value = String.valueOf(runtimeParams.get(condId));
        } else if (cond.isPrompted() && (value == null || value.isBlank())) {
            // Prompted but no value provided — skip this condition
            return null;
        }

        return switch (cond.operator().toUpperCase()) {
            case "==", "EQUALS", "=" -> {
                params.put(paramName, value);
                yield col + " = :" + paramName;
            }
            case "!=", "NOT_EQUALS" -> {
                params.put(paramName, value);
                yield col + " != :" + paramName;
            }
            case ">", "GREATER_THAN" -> {
                params.put(paramName, value);
                yield col + " > :" + paramName;
            }
            case "<", "LESS_THAN" -> {
                params.put(paramName, value);
                yield col + " < :" + paramName;
            }
            case ">=", "GREATER_THAN_OR_EQUAL" -> {
                params.put(paramName, value);
                yield col + " >= :" + paramName;
            }
            case "<=", "LESS_THAN_OR_EQUAL" -> {
                params.put(paramName, value);
                yield col + " <= :" + paramName;
            }
            case "LIKE", "CONTAINS" -> {
                params.put(paramName, "%" + value + "%");
                yield col + " LIKE :" + paramName;
            }
            case "IN" -> {
                params.put(paramName, value != null ? List.of(value.split(",")) : List.of());
                yield col + " IN (:" + paramName + ")";
            }
            case "IS_NULL" -> col + " IS NULL";
            case "IS_NOT_NULL" -> col + " IS NOT NULL";
            case "CONTAINS_JSON", "@>" -> {
                // JSONB containment: case_data @> '{"key":"value"}'::jsonb
                params.put(paramName, value);
                yield "ci.case_data @> (:" + paramName + ")::jsonb";
            }
            case "JSONB_EXISTS" -> {
                // Check if JSONB key exists: case_data ? 'key'
                params.put(paramName, value);
                yield "ci.case_data ?? :" + paramName;
            }
            default -> {
                params.put(paramName, value);
                yield col + " = :" + paramName;
            }
        };
    }

    /**
     * Replace condition IDs in the logic string with actual SQL fragments.
     * E.g. "A AND (B OR C)" → "(status = :p_A) AND ((urgency > :p_B) OR (assigned_to = :p_C))"
     */
    String applyLogicString(String logicString, Map<String, String> conditionSql) {
        String result = logicString;
        // Replace condition IDs with SQL fragments (longest first to avoid partial replacement)
        List<String> sortedIds = new ArrayList<>(conditionSql.keySet());
        sortedIds.sort((a, b) -> b.length() - a.length());

        for (String id : sortedIds) {
            result = result.replaceAll("\\b" + Pattern.quote(id) + "\\b",
                    "(" + Matcher.quoteReplacement(conditionSql.get(id)) + ")");
        }

        // Normalize boolean operators to SQL
        result = result.replaceAll("(?i)\\bAND\\b", "AND");
        result = result.replaceAll("(?i)\\bOR\\b", "OR");
        result = result.replaceAll("(?i)\\bNOT\\b", "NOT");

        return result;
    }

    /**
     * Resolve a property name to a SQL column reference.
     * Exposed columns map directly; others use JSONB accessor.
     * Supports nested paths: "Customer.Name" → case_data->'Customer'->>'Name'
     */
    String resolveColumn(String property) {
        if (property == null || property.isBlank()) {
            throw new IllegalArgumentException("Property must not be blank");
        }
        // Strip leading dot if present (Pega convention: .Customer.Name)
        String clean = property.startsWith(".") ? property.substring(1) : property;
        String normalized = clean.toLowerCase().replace(" ", "_");
        if (EXPOSED_COLUMNS.contains(normalized)) {
            return "ci." + normalized;
        }
        // JSONB access: support nested paths via -> and ->>
        String[] parts = clean.split("\\.");
        if (parts.length == 1) {
            return "ci.case_data->>'" + sanitizeJsonbKey(parts[0]) + "'";
        }
        // Nested: case_data->'Customer'->>'Name'
        StringBuilder sb = new StringBuilder("ci.case_data");
        for (int i = 0; i < parts.length - 1; i++) {
            sb.append("->'").append(sanitizeJsonbKey(parts[i])).append("'");
        }
        sb.append("->>'" + sanitizeJsonbKey(parts[parts.length - 1]) + "'");
        return sb.toString();
    }

    private String sanitizeAlias(String alias) {
        // Replace non-alphanumeric chars with underscore, lowercase
        return alias.replaceAll("[^a-zA-Z0-9_]", "_").toLowerCase();
    }

    private String sanitizeJsonbKey(String key) {
        // Prevent SQL injection in JSONB key
        return key.replaceAll("[^a-zA-Z0-9_.]", "");
    }
}

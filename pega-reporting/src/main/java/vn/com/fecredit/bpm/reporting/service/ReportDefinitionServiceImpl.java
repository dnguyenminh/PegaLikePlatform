package vn.com.fecredit.bpm.reporting.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.reporting.domain.*;

import java.time.Instant;
import java.util.*;

/**
 * Implementation of {@link ReportDefinitionService}.
 * <p>
 * Resolves Report Definitions from the rules table (rule_type = "Rule-Obj-Report-Definition"),
 * parses JSONB content into {@link ReportDefinitionRule}, builds dynamic SQL via
 * {@link ReportQueryBuilder}, and executes against the database.
 */
@Service
@Slf4j
public class ReportDefinitionServiceImpl implements ReportDefinitionService {

    private static final String RULE_TYPE = "Rule-Obj-Report-Definition";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;
    private final ReportQueryBuilder queryBuilder;

    @PersistenceContext
    private EntityManager entityManager;

    public ReportDefinitionServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
        this.queryBuilder = new ReportQueryBuilder();
    }

    @Override
    public Optional<ReportDefinitionRule> resolveReport(String reportName) {
        // Find the highest-version AVAILABLE or CHECKED_IN rule
        List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
            RULE_TYPE, reportName, "@baseclass",
            List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN)
        );

        if (candidates.isEmpty()) {
            // Fallback: try any appliesTo
            List<Rule> allRules = ruleRepository.findByRuleType(RULE_TYPE);
            candidates = allRules.stream()
                .filter(r -> reportName.equals(r.getName()))
                .filter(r -> r.getStatus() == RuleStatus.AVAILABLE || r.getStatus() == RuleStatus.CHECKED_IN)
                .toList();
        }

        if (candidates.isEmpty()) {
            log.warn("Report Definition not found: {}", reportName);
            return Optional.empty();
        }

        Rule rule = candidates.getFirst();
        return parseReportDefinition(rule);
    }

    @Override
    @Transactional(readOnly = true)
    public ReportResult executeReport(String reportName, Map<String, Object> runtimeParams) {
        long startTime = System.currentTimeMillis();

        ReportDefinitionRule definition = resolveReport(reportName)
            .orElseThrow(() -> new IllegalArgumentException(
                "Report Definition not found: " + reportName));

        ReportQueryBuilder.QueryResult queryResult = queryBuilder.buildQuery(definition,
            runtimeParams != null ? runtimeParams : Map.of());

        log.debug("Executing report '{}': {}", reportName, queryResult.sql());

        List<Map<String, Object>> rows = executeNativeQuery(queryResult, definition);

        // Build summary map from column headings
        Map<String, Object> summaryMap = new LinkedHashMap<>();
        if (definition.summaries() != null && !definition.summaries().isEmpty()) {
            for (ReportSummary summary : definition.summaries()) {
                String key = summary.function().name().toLowerCase() + "_" + summary.property();
                // Extract from first row if available (for non-grouped summaries)
                if (!rows.isEmpty()) {
                    String alias = key.replaceAll("[^a-zA-Z0-9_]", "_").toLowerCase();
                    Object val = rows.getFirst().get(alias);
                    if (val != null) {
                        summaryMap.put(key, val);
                    }
                }
            }
        }

        long executionMs = System.currentTimeMillis() - startTime;

        List<String> columnHeadings = definition.columns().stream()
            .map(ReportColumnDef::heading)
            .toList();

        return new ReportResult(
            reportName,
            columnHeadings,
            rows,
            summaryMap,
            rows.size(),
            Instant.now(),
            executionMs
        );
    }

    @Override
    public ReportQueryBuilder.QueryResult buildQuery(ReportDefinitionRule definition,
                                                      Map<String, Object> runtimeParams) {
        return queryBuilder.buildQuery(definition, runtimeParams != null ? runtimeParams : Map.of());
    }

    private List<Map<String, Object>> executeNativeQuery(ReportQueryBuilder.QueryResult queryResult,
                                                          ReportDefinitionRule definition) {
        Query query = entityManager.createNativeQuery(queryResult.sql());

        // Set parameters
        for (Map.Entry<String, Object> entry : queryResult.parameters().entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        @SuppressWarnings("unchecked")
        List<Object[]> rawResults = query.getResultList();
        List<Map<String, Object>> mappedResults = new ArrayList<>();

        // Build column name list for mapping
        List<String> columnNames = buildResultColumnNames(definition);

        for (Object row : rawResults) {
            Map<String, Object> rowMap = new LinkedHashMap<>();
            if (row instanceof Object[] fields) {
                for (int i = 0; i < Math.min(fields.length, columnNames.size()); i++) {
                    rowMap.put(columnNames.get(i), fields[i]);
                }
            } else {
                // Single column result
                if (!columnNames.isEmpty()) {
                    rowMap.put(columnNames.getFirst(), row);
                } else {
                    rowMap.put("value", row);
                }
            }
            mappedResults.add(rowMap);
        }

        return mappedResults;
    }

    private List<String> buildResultColumnNames(ReportDefinitionRule definition) {
        List<String> names = new ArrayList<>();
        for (ReportColumnDef col : definition.columns()) {
            names.add(col.heading().replaceAll("[^a-zA-Z0-9_]", "_").toLowerCase());
        }
        if (definition.summaries() != null) {
            for (ReportSummary summary : definition.summaries()) {
                names.add((summary.function().name().toLowerCase() + "_" + summary.property())
                    .replaceAll("[^a-zA-Z0-9_]", "_").toLowerCase());
            }
        }
        return names;
    }

    private Optional<ReportDefinitionRule> parseReportDefinition(Rule rule) {
        try {
            JsonNode content = rule.getContent();
            if (content == null) {
                return Optional.empty();
            }

            String name = getTextOrDefault(content, "name", rule.getName());
            String appliesTo = getTextOrDefault(content, "appliesTo", rule.getAppliesTo());
            ReportType reportType = parseEnum(content, "reportType", ReportType.class, ReportType.LIST);
            int maxRows = content.has("maxRows") ? content.get("maxRows").asInt(500) : 500;

            List<ReportColumnDef> columns = parseColumns(content);
            List<ReportSummary> summaries = parseSummaries(content);
            ReportFilterDef filter = parseFilter(content);
            List<ReportSortDef> sorting = parseSorting(content);

            return Optional.of(new ReportDefinitionRule(
                name, appliesTo, reportType, columns, summaries, filter, sorting, maxRows
            ));
        } catch (Exception e) {
            log.error("Failed to parse Report Definition from rule {}: {}", rule.getId(), e.getMessage());
            return Optional.empty();
        }
    }

    private List<ReportColumnDef> parseColumns(JsonNode content) {
        List<ReportColumnDef> columns = new ArrayList<>();
        JsonNode columnsNode = content.get("columns");
        if (columnsNode != null && columnsNode.isArray()) {
            for (JsonNode col : columnsNode) {
                columns.add(new ReportColumnDef(
                    col.get("property").asText(),
                    col.has("heading") ? col.get("heading").asText() : col.get("property").asText(),
                    col.has("sortable") && col.get("sortable").asBoolean(),
                    col.has("format") ? col.get("format").asText() : null
                ));
            }
        }
        return columns;
    }

    private List<ReportSummary> parseSummaries(JsonNode content) {
        List<ReportSummary> summaries = new ArrayList<>();
        JsonNode summariesNode = content.get("summaries");
        if (summariesNode != null && summariesNode.isArray()) {
            for (JsonNode s : summariesNode) {
                summaries.add(new ReportSummary(
                    s.get("property").asText(),
                    SummaryFunction.valueOf(s.get("function").asText().toUpperCase())
                ));
            }
        }
        return summaries;
    }

    private ReportFilterDef parseFilter(JsonNode content) {
        JsonNode filterNode = content.has("filters") ? content.get("filters") : content.get("filter");
        if (filterNode == null || filterNode.isNull()) {
            return new ReportFilterDef(null, Map.of());
        }

        String logicString = filterNode.has("logicString") ? filterNode.get("logicString").asText() : null;
        Map<String, FilterCondition> conditions = new LinkedHashMap<>();

        JsonNode conditionsNode = filterNode.get("conditions");
        if (conditionsNode != null && conditionsNode.isObject()) {
            var fields = conditionsNode.fields();
            while (fields.hasNext()) {
                var entry = fields.next();
                String id = entry.getKey();
                JsonNode c = entry.getValue();
                conditions.put(id, new FilterCondition(
                    id,
                    c.get("property").asText(),
                    c.get("operator").asText(),
                    c.has("value") ? c.get("value").asText() : null,
                    c.has("isPrompted") && c.get("isPrompted").asBoolean()
                ));
            }
        }

        return new ReportFilterDef(logicString, conditions);
    }

    private List<ReportSortDef> parseSorting(JsonNode content) {
        List<ReportSortDef> sorting = new ArrayList<>();
        JsonNode sortingNode = content.get("sorting");
        if (sortingNode != null && sortingNode.isArray()) {
            for (JsonNode s : sortingNode) {
                sorting.add(new ReportSortDef(
                    s.get("property").asText(),
                    s.has("direction")
                        ? SortDirection.valueOf(s.get("direction").asText().toUpperCase())
                        : SortDirection.ASC
                ));
            }
        }
        return sorting;
    }

    private String getTextOrDefault(JsonNode node, String field, String defaultValue) {
        return node.has(field) ? node.get(field).asText() : defaultValue;
    }

    private <T extends Enum<T>> T parseEnum(JsonNode node, String field, Class<T> enumClass, T defaultValue) {
        if (node.has(field)) {
            try {
                return Enum.valueOf(enumClass, node.get(field).asText().toUpperCase());
            } catch (IllegalArgumentException e) {
                return defaultValue;
            }
        }
        return defaultValue;
    }
}

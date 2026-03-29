package vn.com.fecredit.bpm.reporting.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import vn.com.fecredit.bpm.reporting.domain.*;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class ReportQueryBuilderTest {

    private ReportQueryBuilder builder;

    @BeforeEach
    void setUp() {
        builder = new ReportQueryBuilder();
    }

    @Nested
    @DisplayName("Column SELECT generation")
    class ColumnSelect {

        @Test
        @DisplayName("should generate SELECT * when no columns defined")
        void selectAllWhenNoColumns() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().startsWith("SELECT *"));
        }

        @Test
        @DisplayName("should select exposed columns directly")
        void selectExposedColumns() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(
                    new ReportColumnDef("status", "Status", false, null),
                    new ReportColumnDef("case_id", "Case ID", false, null)
                ),
                List.of(), null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("ci.status AS status"));
            assertTrue(result.sql().contains("ci.case_id AS case_id"));
        }

        @Test
        @DisplayName("should use JSONB accessor for non-exposed columns")
        void selectJsonbColumns() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(new ReportColumnDef("amount", "Amount", false, null)),
                List.of(), null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("ci.case_data->>'amount'"));
        }
    }

    @Nested
    @DisplayName("Summary/Aggregation generation")
    class SummaryGeneration {

        @Test
        @DisplayName("should generate COUNT aggregation")
        void countAggregation() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.SUMMARY,
                List.of(new ReportColumnDef("status", "Status", false, null)),
                List.of(new ReportSummary("status", SummaryFunction.COUNT)),
                null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("COUNT(ci.status)"));
            assertTrue(result.sql().contains("GROUP BY"));
        }

        @Test
        @DisplayName("should generate SUM with numeric cast")
        void sumAggregation() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.SUMMARY,
                List.of(),
                List.of(new ReportSummary("amount", SummaryFunction.SUM)),
                null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("SUM((ci.case_data->>'amount')::numeric)"));
        }

        @Test
        @DisplayName("should generate AVG aggregation")
        void avgAggregation() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.SUMMARY,
                List.of(),
                List.of(new ReportSummary("urgency", SummaryFunction.AVG)),
                null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("AVG((ci.urgency)::numeric)"));
        }

        @Test
        @DisplayName("should generate MIN and MAX aggregations")
        void minMaxAggregation() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.SUMMARY,
                List.of(),
                List.of(
                    new ReportSummary("created_at", SummaryFunction.MIN),
                    new ReportSummary("created_at", SummaryFunction.MAX)
                ),
                null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("MIN(ci.created_at)"));
            assertTrue(result.sql().contains("MAX(ci.created_at)"));
        }

        @Test
        @DisplayName("should generate COUNT_DISTINCT aggregation")
        void countDistinctAggregation() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.SUMMARY,
                List.of(),
                List.of(new ReportSummary("assigned_to", SummaryFunction.COUNT_DISTINCT)),
                null, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("COUNT(DISTINCT ci.assigned_to)"));
        }
    }

    @Nested
    @DisplayName("Filter WHERE clause generation")
    class FilterGeneration {

        @Test
        @DisplayName("should generate simple equality filter")
        void simpleEqualityFilter() {
            var filter = new ReportFilterDef(null, Map.of(
                "A", new FilterCondition("A", "status", "==", "Open", false)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("WHERE"));
            assertTrue(result.sql().contains("ci.status = :p_A"));
            assertEquals("Open", result.parameters().get("p_A"));
        }

        @Test
        @DisplayName("should generate LIKE filter for CONTAINS operator")
        void containsFilter() {
            var filter = new ReportFilterDef(null, Map.of(
                "A", new FilterCondition("A", "case_id", "CONTAINS", "C-100", false)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("LIKE :p_A"));
            assertEquals("%C-100%", result.parameters().get("p_A"));
        }

        @Test
        @DisplayName("should generate IS NULL filter")
        void isNullFilter() {
            var filter = new ReportFilterDef(null, Map.of(
                "A", new FilterCondition("A", "resolved_at", "IS_NULL", null, false)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("ci.resolved_at IS NULL"));
            assertTrue(result.parameters().isEmpty());
        }

        @Test
        @DisplayName("should apply logicString to combine conditions")
        void logicStringFilter() {
            var filter = new ReportFilterDef("A AND (B OR C)", Map.of(
                "A", new FilterCondition("A", "status", "==", "Open", false),
                "B", new FilterCondition("B", "urgency", ">", "50", false),
                "C", new FilterCondition("C", "assigned_to", "==", "admin", false)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            // Should contain the logic structure
            assertTrue(result.sql().contains("AND"));
            assertTrue(result.sql().contains("OR"));
            assertEquals("Open", result.parameters().get("p_A"));
            assertEquals("50", result.parameters().get("p_B"));
            assertEquals("admin", result.parameters().get("p_C"));
        }

        @Test
        @DisplayName("should use runtime params for prompted conditions")
        void promptedConditionWithRuntimeParam() {
            var filter = new ReportFilterDef(null, Map.of(
                "A", new FilterCondition("A", "status", "==", null, true)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of("A", "Pending-Approval"));

            assertTrue(result.sql().contains("ci.status = :p_A"));
            assertEquals("Pending-Approval", result.parameters().get("p_A"));
        }

        @Test
        @DisplayName("should skip prompted condition when no runtime value provided")
        void promptedConditionSkippedWhenNoValue() {
            var filter = new ReportFilterDef(null, Map.of(
                "A", new FilterCondition("A", "status", "==", null, true)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertFalse(result.sql().contains("WHERE"));
        }

        @Test
        @DisplayName("should default to AND when no logicString provided")
        void defaultAndLogic() {
            var filter = new ReportFilterDef(null, Map.of(
                "A", new FilterCondition("A", "status", "==", "Open", false),
                "B", new FilterCondition("B", "urgency", ">", "10", false)
            ));
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), filter, List.of(), 100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("AND"));
        }
    }

    @Nested
    @DisplayName("Sorting ORDER BY generation")
    class SortingGeneration {

        @Test
        @DisplayName("should generate ORDER BY with ASC direction")
        void orderByAsc() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), null,
                List.of(new ReportSortDef("created_at", SortDirection.ASC)),
                100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("ORDER BY ci.created_at ASC"));
        }

        @Test
        @DisplayName("should generate ORDER BY with DESC direction")
        void orderByDesc() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), null,
                List.of(new ReportSortDef("urgency", SortDirection.DESC)),
                100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("ORDER BY ci.urgency DESC"));
        }

        @Test
        @DisplayName("should support multiple sort columns")
        void multipleSortColumns() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), null,
                List.of(
                    new ReportSortDef("status", SortDirection.ASC),
                    new ReportSortDef("created_at", SortDirection.DESC)
                ),
                100
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("ORDER BY ci.status ASC, ci.created_at DESC"));
        }
    }

    @Nested
    @DisplayName("maxRows LIMIT generation")
    class MaxRowsGeneration {

        @Test
        @DisplayName("should apply maxRows as LIMIT")
        void maxRowsLimit() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), null, List.of(), 250
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("LIMIT 250"));
        }

        @Test
        @DisplayName("should default to 500 when maxRows is 0")
        void defaultMaxRows() {
            var report = new ReportDefinitionRule(
                "test", "Work-Loan", ReportType.LIST,
                List.of(), List.of(), null, List.of(), 0
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("LIMIT 500"));
        }
    }

    @Nested
    @DisplayName("Column resolution")
    class ColumnResolution {

        @Test
        @DisplayName("should resolve exposed columns to table prefix")
        void resolveExposedColumn() {
            assertEquals("ci.status", builder.resolveColumn("status"));
            assertEquals("ci.case_id", builder.resolveColumn("case_id"));
            assertEquals("ci.urgency", builder.resolveColumn("urgency"));
        }

        @Test
        @DisplayName("should resolve non-exposed columns to JSONB accessor")
        void resolveJsonbColumn() {
            assertEquals("ci.case_data->>'amount'", builder.resolveColumn("amount"));
            assertEquals("ci.case_data->>'customerName'", builder.resolveColumn("customerName"));
        }

        @Test
        @DisplayName("should throw on blank property")
        void throwOnBlankProperty() {
            assertThrows(IllegalArgumentException.class, () -> builder.resolveColumn(""));
            assertThrows(IllegalArgumentException.class, () -> builder.resolveColumn(null));
        }
    }

    @Nested
    @DisplayName("Logic string application")
    class LogicStringApplication {

        @Test
        @DisplayName("should replace condition IDs with SQL fragments")
        void replaceConditionIds() {
            var conditionSql = Map.of(
                "A", "ci.status = :p_A",
                "B", "ci.urgency > :p_B"
            );

            String result = builder.applyLogicString("A AND B", conditionSql);

            assertTrue(result.contains("(ci.status = :p_A)"));
            assertTrue(result.contains("AND"));
            assertTrue(result.contains("(ci.urgency > :p_B)"));
        }

        @Test
        @DisplayName("should handle parenthesized logic string")
        void handleParenthesizedLogic() {
            var conditionSql = Map.of(
                "A", "ci.status = :p_A",
                "B", "ci.urgency > :p_B",
                "C", "ci.assigned_to = :p_C"
            );

            String result = builder.applyLogicString("A AND (B OR C)", conditionSql);

            assertTrue(result.contains("(ci.status = :p_A)"));
            assertTrue(result.contains("AND"));
            assertTrue(result.contains("("));
            assertTrue(result.contains("OR"));
        }
    }

    @Nested
    @DisplayName("Full query integration")
    class FullQueryIntegration {

        @Test
        @DisplayName("should build complete query with columns, filters, sorting, and limit")
        void completeQuery() {
            var filter = new ReportFilterDef("A AND B", Map.of(
                "A", new FilterCondition("A", "status", "==", "Open", false),
                "B", new FilterCondition("B", "case_type", "==", "Work-Loan", false)
            ));
            var report = new ReportDefinitionRule(
                "LoanReport", "Work-Loan", ReportType.LIST,
                List.of(
                    new ReportColumnDef("case_id", "Case ID", true, null),
                    new ReportColumnDef("status", "Status", false, null),
                    new ReportColumnDef("amount", "Loan Amount", false, "currency")
                ),
                List.of(),
                filter,
                List.of(new ReportSortDef("created_at", SortDirection.DESC)),
                200
            );

            var result = builder.buildQuery(report, Map.of());

            assertTrue(result.sql().contains("SELECT"));
            assertTrue(result.sql().contains("ci.case_id AS case_id"));
            assertTrue(result.sql().contains("ci.status AS status"));
            assertTrue(result.sql().contains("ci.case_data->>'amount' AS loan_amount"));
            assertTrue(result.sql().contains("FROM case_instances ci"));
            assertTrue(result.sql().contains("WHERE"));
            assertTrue(result.sql().contains("ORDER BY ci.created_at DESC"));
            assertTrue(result.sql().contains("LIMIT 200"));
            assertEquals(2, result.parameters().size());
        }
    }
}

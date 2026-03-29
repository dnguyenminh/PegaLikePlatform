package vn.com.fecredit.bpm.reporting.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.reporting.domain.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ReportDefinitionServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private ObjectMapper objectMapper;
    private ReportDefinitionServiceImpl service;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        service = new ReportDefinitionServiceImpl(ruleRepository, objectMapper);
    }

    private Rule createReportRule(String name, JsonNode content) {
        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType("Rule-Obj-Report-Definition");
        rule.setName(name);
        rule.setAppliesTo("Work-Loan");
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);
        return rule;
    }

    @Nested
    @DisplayName("resolveReport")
    class ResolveReport {

        @Test
        @DisplayName("should resolve report from rules table")
        void resolveExistingReport() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("name", "LoanReport");
            content.put("appliesTo", "Work-Loan");
            content.put("reportType", "LIST");
            content.put("maxRows", 200);

            var columnsArray = content.putArray("columns");
            var col1 = columnsArray.addObject();
            col1.put("property", "case_id");
            col1.put("heading", "Case ID");
            var col2 = columnsArray.addObject();
            col2.put("property", "status");
            col2.put("heading", "Status");

            Rule rule = createReportRule("LoanReport", content);

            when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Obj-Report-Definition"), eq("LoanReport"), eq("@baseclass"),
                eq(List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN))
            )).thenReturn(List.of(rule));

            Optional<ReportDefinitionRule> result = service.resolveReport("LoanReport");

            assertTrue(result.isPresent());
            assertEquals("LoanReport", result.get().name());
            assertEquals("Work-Loan", result.get().appliesTo());
            assertEquals(ReportType.LIST, result.get().reportType());
            assertEquals(200, result.get().maxRows());
            assertEquals(2, result.get().columns().size());
            assertEquals("case_id", result.get().columns().get(0).property());
            assertEquals("Case ID", result.get().columns().get(0).heading());
        }

        @Test
        @DisplayName("should return empty when report not found")
        void returnEmptyWhenNotFound() {
            when(ruleRepository.findForResolutionNoTenant(any(), any(), any(), any()))
                .thenReturn(List.of());
            when(ruleRepository.findByRuleType("Rule-Obj-Report-Definition"))
                .thenReturn(List.of());

            Optional<ReportDefinitionRule> result = service.resolveReport("NonExistent");

            assertTrue(result.isEmpty());
        }

        @Test
        @DisplayName("should parse summaries from JSONB content")
        void parseSummaries() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("name", "SummaryReport");
            content.put("appliesTo", "Work-Loan");
            content.put("reportType", "SUMMARY");

            content.putArray("columns");

            var summariesArray = content.putArray("summaries");
            var s1 = summariesArray.addObject();
            s1.put("property", "amount");
            s1.put("function", "SUM");
            var s2 = summariesArray.addObject();
            s2.put("property", "case_id");
            s2.put("function", "COUNT");

            Rule rule = createReportRule("SummaryReport", content);
            when(ruleRepository.findForResolutionNoTenant(any(), any(), any(), any()))
                .thenReturn(List.of(rule));

            Optional<ReportDefinitionRule> result = service.resolveReport("SummaryReport");

            assertTrue(result.isPresent());
            assertEquals(2, result.get().summaries().size());
            assertEquals(SummaryFunction.SUM, result.get().summaries().get(0).function());
            assertEquals("amount", result.get().summaries().get(0).property());
            assertEquals(SummaryFunction.COUNT, result.get().summaries().get(1).function());
        }

        @Test
        @DisplayName("should parse filters with logicString and conditions")
        void parseFilters() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("name", "FilteredReport");
            content.put("appliesTo", "Work-Loan");

            content.putArray("columns");

            ObjectNode filterNode = content.putObject("filter");
            filterNode.put("logicString", "A AND (B OR C)");
            ObjectNode conditions = filterNode.putObject("conditions");

            ObjectNode condA = conditions.putObject("A");
            condA.put("property", "status");
            condA.put("operator", "==");
            condA.put("value", "Open");

            ObjectNode condB = conditions.putObject("B");
            condB.put("property", "urgency");
            condB.put("operator", ">");
            condB.put("value", "50");

            ObjectNode condC = conditions.putObject("C");
            condC.put("property", "assigned_to");
            condC.put("operator", "==");
            condC.put("value", "admin");
            condC.put("isPrompted", true);

            Rule rule = createReportRule("FilteredReport", content);
            when(ruleRepository.findForResolutionNoTenant(any(), any(), any(), any()))
                .thenReturn(List.of(rule));

            Optional<ReportDefinitionRule> result = service.resolveReport("FilteredReport");

            assertTrue(result.isPresent());
            assertNotNull(result.get().filter());
            assertEquals("A AND (B OR C)", result.get().filter().logicString());
            assertEquals(3, result.get().filter().conditions().size());
            assertTrue(result.get().filter().conditions().get("C").isPrompted());
        }

        @Test
        @DisplayName("should parse sorting definitions")
        void parseSorting() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("name", "SortedReport");
            content.put("appliesTo", "Work-Loan");

            content.putArray("columns");

            var sortingArray = content.putArray("sorting");
            var s1 = sortingArray.addObject();
            s1.put("property", "created_at");
            s1.put("direction", "DESC");
            var s2 = sortingArray.addObject();
            s2.put("property", "status");
            s2.put("direction", "ASC");

            Rule rule = createReportRule("SortedReport", content);
            when(ruleRepository.findForResolutionNoTenant(any(), any(), any(), any()))
                .thenReturn(List.of(rule));

            Optional<ReportDefinitionRule> result = service.resolveReport("SortedReport");

            assertTrue(result.isPresent());
            assertEquals(2, result.get().sorting().size());
            assertEquals("created_at", result.get().sorting().get(0).property());
            assertEquals(SortDirection.DESC, result.get().sorting().get(0).direction());
            assertEquals(SortDirection.ASC, result.get().sorting().get(1).direction());
        }

        @Test
        @DisplayName("should default maxRows to 500 when not specified")
        void defaultMaxRows() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("name", "DefaultReport");
            content.put("appliesTo", "Work-Loan");
            content.putArray("columns");

            Rule rule = createReportRule("DefaultReport", content);
            when(ruleRepository.findForResolutionNoTenant(any(), any(), any(), any()))
                .thenReturn(List.of(rule));

            Optional<ReportDefinitionRule> result = service.resolveReport("DefaultReport");

            assertTrue(result.isPresent());
            assertEquals(500, result.get().maxRows());
        }
    }

    @Nested
    @DisplayName("buildQuery")
    class BuildQuery {

        @Test
        @DisplayName("should build query from report definition")
        void buildQueryFromDefinition() {
            var definition = new ReportDefinitionRule(
                "TestReport", "Work-Loan", ReportType.LIST,
                List.of(
                    new ReportColumnDef("case_id", "Case ID", true, null),
                    new ReportColumnDef("status", "Status", false, null)
                ),
                List.of(),
                new ReportFilterDef(null, Map.of(
                    "A", new FilterCondition("A", "status", "==", "Open", false)
                )),
                List.of(new ReportSortDef("created_at", SortDirection.DESC)),
                100
            );

            var result = service.buildQuery(definition, Map.of());

            assertNotNull(result);
            assertTrue(result.sql().contains("SELECT"));
            assertTrue(result.sql().contains("FROM case_instances ci"));
            assertTrue(result.sql().contains("WHERE"));
            assertTrue(result.sql().contains("ORDER BY"));
            assertTrue(result.sql().contains("LIMIT 100"));
        }
    }

    @Nested
    @DisplayName("executeReport")
    class ExecuteReport {

        @Test
        @DisplayName("should throw when report not found")
        void throwWhenNotFound() {
            when(ruleRepository.findForResolutionNoTenant(any(), any(), any(), any()))
                .thenReturn(List.of());
            when(ruleRepository.findByRuleType("Rule-Obj-Report-Definition"))
                .thenReturn(List.of());

            assertThrows(IllegalArgumentException.class,
                () -> service.executeReport("NonExistent", Map.of()));
        }
    }
}

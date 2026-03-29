package vn.com.fecredit.bpm.reporting.domain;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class ReportDomainRecordsTest {

    @Test
    @DisplayName("ReportColumnDef should reject blank property")
    void columnDefRejectsBlankProperty() {
        assertThrows(IllegalArgumentException.class,
            () -> new ReportColumnDef("", "Heading", false, null));
        assertThrows(IllegalArgumentException.class,
            () -> new ReportColumnDef(null, "Heading", false, null));
    }

    @Test
    @DisplayName("ReportColumnDef should default heading to property when blank")
    void columnDefDefaultsHeading() {
        var col = new ReportColumnDef("status", "", false, null);
        assertEquals("status", col.heading());
    }

    @Test
    @DisplayName("ReportSummary should reject blank property")
    void summaryRejectsBlankProperty() {
        assertThrows(IllegalArgumentException.class,
            () -> new ReportSummary("", SummaryFunction.COUNT));
    }

    @Test
    @DisplayName("ReportSummary should reject null function")
    void summaryRejectsNullFunction() {
        assertThrows(IllegalArgumentException.class,
            () -> new ReportSummary("amount", null));
    }

    @Test
    @DisplayName("ReportSortDef should default direction to ASC")
    void sortDefDefaultsToAsc() {
        var sort = new ReportSortDef("status", null);
        assertEquals(SortDirection.ASC, sort.direction());
    }

    @Test
    @DisplayName("FilterCondition should reject blank id, property, or operator")
    void filterConditionValidation() {
        assertThrows(IllegalArgumentException.class,
            () -> new FilterCondition("", "status", "==", "Open", false));
        assertThrows(IllegalArgumentException.class,
            () -> new FilterCondition("A", "", "==", "Open", false));
        assertThrows(IllegalArgumentException.class,
            () -> new FilterCondition("A", "status", "", "Open", false));
    }

    @Test
    @DisplayName("ReportDefinitionRule should default maxRows to 500 when <= 0")
    void reportDefDefaultsMaxRows() {
        var report = new ReportDefinitionRule(
            "test", "Work-Loan", null, null, null, null, null, 0
        );
        assertEquals(500, report.maxRows());
        assertEquals(ReportType.LIST, report.reportType());
        assertNotNull(report.columns());
        assertNotNull(report.summaries());
        assertNotNull(report.sorting());
    }

    @Test
    @DisplayName("ReportDefinitionRule should reject blank name or appliesTo")
    void reportDefRejectsBlankNameOrAppliesTo() {
        assertThrows(IllegalArgumentException.class,
            () -> new ReportDefinitionRule("", "Work-Loan", null, null, null, null, null, 100));
        assertThrows(IllegalArgumentException.class,
            () -> new ReportDefinitionRule("test", "", null, null, null, null, null, 100));
    }

    @Test
    @DisplayName("ReportFilterDef should default conditions to empty map")
    void filterDefDefaultsConditions() {
        var filter = new ReportFilterDef("A AND B", null);
        assertNotNull(filter.conditions());
        assertTrue(filter.conditions().isEmpty());
    }

    @Test
    @DisplayName("ReportResult should hold all fields correctly")
    void reportResultHoldsFields() {
        var result = new ReportResult(
            "TestReport",
            List.of("Case ID", "Status"),
            List.of(Map.of("case_id", "C-1001", "status", "Open")),
            Map.of("count_case_id", 1),
            1,
            java.time.Instant.now(),
            42L
        );
        assertEquals("TestReport", result.reportName());
        assertEquals(2, result.columns().size());
        assertEquals(1, result.totalRows());
        assertEquals(42L, result.executionMs());
    }
}

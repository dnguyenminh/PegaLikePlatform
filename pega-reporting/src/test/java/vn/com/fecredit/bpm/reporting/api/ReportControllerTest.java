package vn.com.fecredit.bpm.reporting.api;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import vn.com.fecredit.bpm.reporting.domain.ReportResult;
import vn.com.fecredit.bpm.reporting.service.ReportDefinitionService;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.anyMap;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(vn.com.fecredit.bpm.reporting.api.ReportController.class)
@DisplayName("ReportController — REST API Tests")
class ReportControllerTest {

    @Autowired
    MockMvc mockMvc;

    @Autowired
    ObjectMapper objectMapper;

    @MockitoBean
    ReportDefinitionService reportDefinitionService;

    // ─── POST /api/v1/reports/{name}/execute ─────────────────

    @Nested
    @DisplayName("POST /api/v1/reports/{name}/execute")
    class ExecuteReportTests {

        @Test
        @DisplayName("executes report with runtime params and returns result")
        void executeReport_withParams_returnsResult() throws Exception {
            var params = Map.<String, Object>of("status", "Open");
            var result = new ReportResult(
                    "CaseStatusReport",
                    List.of("caseId", "status"),
                    List.of(Map.of("caseId", "C-1001", "status", "Open")),
                    Map.of("count_caseId", 1),
                    1,
                    Instant.parse("2025-01-01T00:00:00Z"),
                    42L
            );

            when(reportDefinitionService.executeReport(eq("CaseStatusReport"), eq(params)))
                    .thenReturn(result);

            mockMvc.perform(post("/api/v1/reports/CaseStatusReport/execute")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"status": "Open"}
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.reportName").value("CaseStatusReport"))
                    .andExpect(jsonPath("$.totalRows").value(1))
                    .andExpect(jsonPath("$.columns[0]").value("caseId"))
                    .andExpect(jsonPath("$.rows[0].caseId").value("C-1001"))
                    .andExpect(jsonPath("$.executionMs").value(42));
        }

        @Test
        @DisplayName("executes report without body (empty params)")
        void executeReport_noBody_returnsResult() throws Exception {
            var result = new ReportResult(
                    "AllCases",
                    List.of("caseId"),
                    List.of(),
                    Map.of(),
                    0,
                    Instant.parse("2025-01-01T00:00:00Z"),
                    10L
            );

            when(reportDefinitionService.executeReport(eq("AllCases"), eq(Map.of())))
                    .thenReturn(result);

            mockMvc.perform(post("/api/v1/reports/AllCases/execute")
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.reportName").value("AllCases"))
                    .andExpect(jsonPath("$.totalRows").value(0));
        }

        @Test
        @DisplayName("returns 404 when report not found")
        void executeReport_notFound_returns404() throws Exception {
            when(reportDefinitionService.executeReport(eq("NonExistent"), anyMap()))
                    .thenThrow(new IllegalArgumentException("Report Definition not found: NonExistent"));

            mockMvc.perform(post("/api/v1/reports/NonExistent/execute")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{}"))
                    .andExpect(status().isNotFound())
                    .andExpect(jsonPath("$.error").value("REPORT_NOT_FOUND"))
                    .andExpect(jsonPath("$.message").value("Report Definition not found: NonExistent"));
        }

        @Test
        @DisplayName("returns 500 on execution error")
        void executeReport_executionError_returns500() throws Exception {
            when(reportDefinitionService.executeReport(eq("BrokenReport"), anyMap()))
                    .thenThrow(new IllegalStateException("SQL execution failed"));

            mockMvc.perform(post("/api/v1/reports/BrokenReport/execute")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{}"))
                    .andExpect(status().isInternalServerError())
                    .andExpect(jsonPath("$.error").value("REPORT_EXECUTION_ERROR"))
                    .andExpect(jsonPath("$.message").value("SQL execution failed"));
        }
    }
}

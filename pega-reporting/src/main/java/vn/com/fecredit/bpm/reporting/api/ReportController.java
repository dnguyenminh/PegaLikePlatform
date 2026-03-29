package vn.com.fecredit.bpm.reporting.api;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.reporting.domain.ReportResult;
import vn.com.fecredit.bpm.reporting.service.ReportDefinitionService;

import java.time.Instant;
import java.util.Map;

/**
 * REST API for Report Definition execution.
 *
 * <p>Endpoint:
 * <ul>
 *   <li>POST /api/v1/reports/{name}/execute — Execute a Report Definition by name</li>
 * </ul>
 *
 * @see ReportDefinitionService
 */
@RestController
@RequestMapping("/api/v1/reports")
public class ReportController {

    private final ReportDefinitionService reportDefinitionService;

    public ReportController(ReportDefinitionService reportDefinitionService) {
        this.reportDefinitionService = reportDefinitionService;
    }

    /**
     * POST /api/v1/reports/{name}/execute — Execute a report by name with optional runtime parameters.
     *
     * @param name           the report definition name
     * @param runtimeParams  optional runtime parameter values for prompted filter conditions
     * @return the report execution result
     */
    @PostMapping("/{name}/execute")
    public ResponseEntity<ReportResult> executeReport(
            @PathVariable String name,
            @RequestBody(required = false) Map<String, Object> runtimeParams) {
        ReportResult result = reportDefinitionService.executeReport(
                name, runtimeParams != null ? runtimeParams : Map.of());
        return ResponseEntity.ok(result);
    }

    // ─── Exception Handlers ──────────────────────────────────

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of(
                        "error", "REPORT_NOT_FOUND",
                        "message", ex.getMessage(),
                        "timestamp", Instant.now().toString()));
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalState(IllegalStateException ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                        "error", "REPORT_EXECUTION_ERROR",
                        "message", ex.getMessage(),
                        "timestamp", Instant.now().toString()));
    }
}

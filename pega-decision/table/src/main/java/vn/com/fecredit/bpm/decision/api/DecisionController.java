package vn.com.fecredit.bpm.decision.api;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.decision.service.DecisionService;

import java.time.Instant;
import java.util.List;
import java.util.Map;

/**
 * REST API for Decision Engine operations.
 *
 * <p>Endpoints:
 * <ul>
 *   <li>POST /api/v1/decisions/table/{name}/evaluate      — evaluate Decision Table</li>
 *   <li>POST /api/v1/decisions/when/{name}/evaluate        — evaluate When Rule</li>
 *   <li>POST /api/v1/decisions/expression/{name}/evaluate  — evaluate Expression</li>
 *   <li>POST /api/v1/decisions/mapvalue/{name}/evaluate    — evaluate MapValue</li>
 * </ul>
 *
 * @see DecisionService
 */
@RestController
@RequestMapping("/api/v1/decisions")
public class DecisionController {

    private final DecisionService decisionService;

    public DecisionController(DecisionService decisionService) {
        this.decisionService = decisionService;
    }

    /**
     * POST /api/v1/decisions/table/{name}/evaluate — Evaluate a Decision Table.
     */
    @PostMapping("/table/{name}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateDecisionTable(
            @PathVariable String name,
            @RequestBody DecisionTableRequest request) {
        Object result = decisionService.evaluateDecisionTable(
                name, request.className(), request.inputs());
        // If result is a list (ALL_HITS/WEIGHTED), expose as "results" for E2E compatibility
        if (result instanceof List<?> list) {
            return ResponseEntity.ok(Map.of("result", result, "results", list));
        }
        if (result == null) {
            var map = new java.util.HashMap<String, Object>();
            map.put("result", null);
            map.put("results", List.of());
            return ResponseEntity.ok(map);
        }
        return ResponseEntity.ok(Map.of("result", result));
    }

    /**
     * POST /api/v1/decisions/tree/{name}/evaluate — Evaluate a Decision Tree.
     */
    @PostMapping("/tree/{name}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateDecisionTree(
            @PathVariable String name,
            @RequestBody DecisionTableRequest request) {
        Object result = decisionService.evaluateDecisionTree(
                name, request.className(), request.inputs());
        return ResponseEntity.ok(Map.of("result", result));
    }

    /**
     * POST /api/v1/decisions/when/{name}/evaluate — Evaluate a When Rule.
     */
    @PostMapping("/when/{name}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateWhenRule(
            @PathVariable String name,
            @RequestBody WhenRuleRequest request) {
        boolean result = decisionService.evaluateWhenRule(
                name, request.className(), request.effectiveContext());
        return ResponseEntity.ok(Map.of("result", result));
    }

    /**
     * POST /api/v1/decisions/expression/{name}/evaluate — Evaluate a Declare Expression.
     */
    @PostMapping("/expression/{name}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateExpression(
            @PathVariable String name,
            @RequestBody ExpressionRequest request) {
        Object result = decisionService.evaluateExpression(
                name, request.className(), request.context());
        return ResponseEntity.ok(Map.of("result", result));
    }

    /**
     * POST /api/v1/decisions/mapvalue/{name}/evaluate — Evaluate a MapValue.
     */
    @PostMapping("/mapvalue/{name}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateMapValue(
            @PathVariable String name,
            @RequestBody MapValueRequest request) {
        Object result = decisionService.evaluateMapValue(
                name, request.className(), request.rowKey(), request.colKey());
        return ResponseEntity.ok(Map.of("result", result));
    }

    // ─── Exception Handlers ──────────────────────────────────

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of(
                        "error", "DECISION_NOT_FOUND",
                        "message", ex.getMessage(),
                        "timestamp", Instant.now().toString()));
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalState(IllegalStateException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of(
                        "error", "DECISION_STATE_ERROR",
                        "message", ex.getMessage(),
                        "timestamp", Instant.now().toString()));
    }

    // ─── Request DTOs ────────────────────────────────────────

    public record DecisionTableRequest(String className, Map<String, Object> inputs) {}

    public record WhenRuleRequest(String className, Map<String, Object> context, Map<String, Object> conditions) {
        /** Merge context and conditions — E2E sends "conditions", API spec uses "context" */
        public Map<String, Object> effectiveContext() {
            if (context != null && !context.isEmpty()) return context;
            if (conditions != null && !conditions.isEmpty()) return conditions;
            return Map.of();
        }
    }

    public record ExpressionRequest(String className, Map<String, Object> context) {}

    public record MapValueRequest(String className, String rowKey, String colKey) {}
}

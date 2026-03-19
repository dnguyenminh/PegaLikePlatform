package com.antigravity.pega.controller;

import com.antigravity.pega.domain.casemanagement.*;
import com.antigravity.pega.engine.CaseManagementEngine;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST API for Case Management Engine.
 * Provides endpoints for case lifecycle operations.
 */
@RestController
@RequestMapping("/api/v1/cases")
@CrossOrigin(origins = "*")
public class CaseEngineController {

    private final CaseManagementEngine caseEngine;

    public CaseEngineController(CaseManagementEngine caseEngine) {
        this.caseEngine = caseEngine;
    }

    // ==================== Case Types ====================

    @PostMapping("/types")
    public ResponseEntity<CaseType> createCaseType(@RequestBody CaseType caseType) {
        return ResponseEntity.status(HttpStatus.CREATED).body(caseEngine.createCaseType(caseType));
    }

    @GetMapping("/types")
    public ResponseEntity<List<CaseType>> getAllCaseTypes() {
        return ResponseEntity.ok(caseEngine.getAllCaseTypes());
    }

    @GetMapping("/types/{id}")
    public ResponseEntity<CaseType> getCaseType(@PathVariable Long id) {
        return ResponseEntity.ok(caseEngine.getCaseType(id));
    }

    // ==================== Case Instances ====================

    @PostMapping
    public ResponseEntity<CaseInstance> createCase(@RequestBody CreateCaseRequest request) {
        CaseInstance created = caseEngine.createCase(
                request.caseTypeId(), request.operatorId(), request.initialData());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{caseId}")
    public ResponseEntity<CaseInstance> getCaseDetails(@PathVariable String caseId) {
        return ResponseEntity.ok(caseEngine.getCaseDetails(caseId));
    }

    @GetMapping("/open")
    public ResponseEntity<List<CaseInstance>> getAllOpenCases() {
        return ResponseEntity.ok(caseEngine.getAllOpenCases());
    }

    @PutMapping("/{caseId}/advance")
    public ResponseEntity<CaseInstance> advanceStage(
            @PathVariable String caseId,
            @RequestBody AdvanceRequest request) {
        return ResponseEntity.ok(
                caseEngine.advanceStage(caseId, request.nextStage(), request.operatorId()));
    }

    @PutMapping("/{caseId}/assign")
    public ResponseEntity<CaseInstance> assignCase(
            @PathVariable String caseId,
            @RequestParam(required = false) String operatorId,
            @RequestBody(required = false) AssignRequest request) {

        // Support both JSON body and query parameter mode for tests
        String assignee = null;
        String routing = null;
        String opId = operatorId;
        if (request != null) {
            assignee = request.assigneeId();
            routing = request.routingType();
            if (opId == null) {
                opId = request.operatorId();
            }
        }
        if (opId == null) {
            opId = "system";
        }

        return ResponseEntity.ok(
                caseEngine.assignCase(caseId, assignee, routing, opId));
    }

    @PutMapping("/{caseId}/resolve")
    public ResponseEntity<CaseInstance> resolveCase(
            @PathVariable String caseId,
            @RequestBody ResolveRequest request) {
        return ResponseEntity.ok(
                caseEngine.resolveCase(caseId, request.resolution(), request.operatorId()));
    }

    @PutMapping("/{caseId}/escalate")
    public ResponseEntity<CaseInstance> escalateCase(
            @PathVariable String caseId,
            @RequestBody EscalateRequest request) {
        return ResponseEntity.ok(
                caseEngine.escalateCase(caseId, request.escalateTo(), request.reason(),
                        request.urgencyIncrease(), request.operatorId()));
    }

    // ==================== Worklist & Workbasket ====================

    @GetMapping("/worklist/{operatorId}")
    public ResponseEntity<List<CaseInstance>> getWorklist(@PathVariable String operatorId) {
        return ResponseEntity.ok(caseEngine.getWorklist(operatorId));
    }

    @GetMapping("/workbaskets")
    public ResponseEntity<List<String>> getWorkbaskets() {
        return ResponseEntity.ok(caseEngine.listWorkbaskets());
    }

    @GetMapping("/workbasket/{queueId}")
    public ResponseEntity<List<CaseInstance>> getWorkbasket(@PathVariable String queueId) {
        return ResponseEntity.ok(caseEngine.getWorkbasket(queueId));
    }

    // ==================== History ====================

    @GetMapping("/{caseId}/history")
    public ResponseEntity<List<CaseHistory>> getCaseHistory(@PathVariable String caseId) {
        return ResponseEntity.ok(caseEngine.getCaseHistory(caseId));
    }

    @PutMapping("/{caseId}")
    public ResponseEntity<CaseInstance> updateCaseData(@PathVariable String caseId,
                                                      @RequestBody Map<String, Object> updatedData) {
        return ResponseEntity.ok(caseEngine.updateCaseData(caseId, updatedData));
    }

    @DeleteMapping("/{caseId}")
    public ResponseEntity<Void> deleteCase(@PathVariable String caseId) {
        caseEngine.deleteCase(caseId);
        return ResponseEntity.noContent().build();
    }

    // ==================== Request DTOs (Java Records) ====================

    public record CreateCaseRequest(Long caseTypeId, String operatorId, Map<String, Object> initialData) {}
    public record AdvanceRequest(String nextStage, String operatorId) {}
    public record AssignRequest(String assigneeId, String routingType, String operatorId) {}
    public record ResolveRequest(String resolution, String operatorId) {}
    public record EscalateRequest(String escalateTo, String reason, int urgencyIncrease, String operatorId) {}
}
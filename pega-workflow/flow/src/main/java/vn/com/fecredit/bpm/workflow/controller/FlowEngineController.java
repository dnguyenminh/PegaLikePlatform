package vn.com.fecredit.bpm.workflow.controller;

import vn.com.fecredit.bpm.workflow.domain.workflow.*;
import vn.com.fecredit.bpm.workflow.engine.WorkflowEngine;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API for Workflow/Flow Engine.
 * Endpoints theo spec: POST /flows, GET /flows/{id}, POST /flows/{id}/execute,
 * PUT /flow-instances/{id}/advance, POST /flow-instances/{id}/ticket/{name},
 * PUT /flow-instances/{id}/suspend, PUT /flow-instances/{id}/resume
 */
@RestController
@CrossOrigin(origins = "*")
public class FlowEngineController {

    private final WorkflowEngine workflowEngine;

    public FlowEngineController(WorkflowEngine workflowEngine) {
        this.workflowEngine = workflowEngine;
    }

    // ==================== Flow Definitions ====================

    @PostMapping("/api/v1/flows")
    public ResponseEntity<FlowDefinition> saveFlowDefinition(@RequestBody FlowDefinition flowDef) {
        return ResponseEntity.status(HttpStatus.CREATED).body(workflowEngine.saveFlowDefinition(flowDef));
    }

    @GetMapping("/api/v1/flows")
    public ResponseEntity<List<FlowDefinition>> getAllFlows() {
        return ResponseEntity.ok(workflowEngine.getAllFlowDefinitions());
    }

    @GetMapping("/api/v1/flows/{id}")
    public ResponseEntity<?> getFlow(@PathVariable String id) {
        // If id looks like a caseId (contains non-numeric chars), return flow instances for that case
        try {
            Long flowDefId = Long.parseLong(id);
            return ResponseEntity.ok(workflowEngine.getFlowDefinition(flowDefId));
        } catch (NumberFormatException e) {
            // Treat as caseId — return latest flow instance
            var instances = workflowEngine.getFlowInstances(id);
            if (instances.isEmpty()) {
                return ResponseEntity.ok(java.util.Map.of(
                        "caseId", id, "status", "NO_FLOW", "currentShapeIds", java.util.List.of()));
            }
            return ResponseEntity.ok(instances.get(instances.size() - 1));
        }
    }

    @PostMapping("/api/v1/flows/{id}/execute")
    public ResponseEntity<FlowInstance> startFlow(
            @PathVariable Long id,
            @RequestBody StartFlowRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(workflowEngine.startFlow(id, request.caseId(), request.operatorId()));
    }

    // ==================== Flow Instances ====================

    @GetMapping("/api/v1/flow-instances")
    public ResponseEntity<List<FlowInstance>> getFlowInstances(
            @RequestParam(required = false) String caseId) {
        return ResponseEntity.ok(workflowEngine.getFlowInstances(caseId));
    }

    @PutMapping("/api/v1/flow-instances/{id}/advance")
    public ResponseEntity<FlowInstance> advanceFlow(
            @PathVariable Long id,
            @RequestBody AdvanceFlowRequest request) {
        return ResponseEntity.ok(
                workflowEngine.advanceFlow(id, request.outcome(), request.operatorId()));
    }

    @PostMapping("/api/v1/flow-instances/{id}/ticket/{ticketName}")
    public ResponseEntity<FlowInstance> fireTicket(
            @PathVariable Long id,
            @PathVariable String ticketName,
            @RequestBody(required = false) OperatorRequest request) {
        String operatorId = request != null ? request.operatorId() : "system";
        return ResponseEntity.ok(workflowEngine.fireTicket(id, ticketName, operatorId));
    }

    @PutMapping("/api/v1/flow-instances/{id}/suspend")
    public ResponseEntity<FlowInstance> suspendFlow(
            @PathVariable Long id,
            @RequestBody SuspendRequest request) {
        return ResponseEntity.ok(
                workflowEngine.suspendFlow(id, request.reason(), request.operatorId()));
    }

    @PutMapping("/api/v1/flow-instances/{id}/resume")
    public ResponseEntity<FlowInstance> resumeFlow(
            @PathVariable Long id,
            @RequestBody OperatorRequest request) {
        return ResponseEntity.ok(workflowEngine.resumeFlow(id, request.operatorId()));
    }

    @PutMapping("/api/v1/flow-instances/{id}/complete")
    public ResponseEntity<FlowInstance> completeFlow(
            @PathVariable Long id,
            @RequestBody OperatorRequest request) {
        return ResponseEntity.ok(workflowEngine.completeFlow(id, request.operatorId()));
    }

    @GetMapping("/api/v1/flow-instances/{id}/history")
    public ResponseEntity<List<FlowHistory>> getFlowHistory(@PathVariable Long id) {
        return ResponseEntity.ok(workflowEngine.getFlowHistory(id));
    }

    // ==================== Request DTOs ====================

    public record StartFlowRequest(String caseId, String operatorId) {}
    public record CaseFlowStartRequest(String flowName, String flowRuleName, String operatorId) {
        public String resolvedFlowName() { return flowName != null ? flowName : flowRuleName; }
    }
    public record CaseFlowAdvanceRequest(String action, String outcome, String operatorId, int branchIndex) {}
    public record AdvanceFlowRequest(String outcome, String operatorId) {}
    public record SuspendRequest(String reason, String operatorId) {}
    public record OperatorRequest(String operatorId) {}

    // ==================== Case-Centric Flow Endpoints (E2E) ====================

    /**
     * POST /api/v1/flows/{caseId}/start — Start a flow for a case by flow name.
     */
    @PostMapping("/api/v1/flows/{caseId}/start")
    public ResponseEntity<FlowInstance> startFlowForCase(
            @PathVariable String caseId,
            @RequestBody CaseFlowStartRequest request) {
        String flowName = request.resolvedFlowName();
        String operatorId = request.operatorId() != null ? request.operatorId() : "system";
        FlowDefinition flowDef = workflowEngine.getFlowByName(flowName);
        return ResponseEntity.ok(workflowEngine.startFlow(flowDef.getId(), caseId, operatorId));
    }

    /**
     * GET /api/v1/flows/{caseId}/status — Get flow instances for a case.
     * Returns the latest flow instance for the case.
     */
    @GetMapping("/api/v1/flows/{caseId}/status")
    public ResponseEntity<?> getFlowStatusForCase(@PathVariable String caseId) {
        var instances = workflowEngine.getFlowInstances(caseId);
        if (instances.isEmpty()) {
            return ResponseEntity.ok(java.util.Map.of(
                    "caseId", caseId, "status", "NO_FLOW", "currentShapeIds", java.util.List.of()));
        }
        return ResponseEntity.ok(instances.get(instances.size() - 1));
    }

    /**
     * POST /api/v1/flows/{caseId}/advance — Advance the latest flow for a case.
     */
    @PostMapping("/api/v1/flows/{caseId}/advance")
    public ResponseEntity<?> advanceFlowForCase(
            @PathVariable String caseId,
            @RequestBody CaseFlowAdvanceRequest request) {
        var instances = workflowEngine.getFlowInstances(caseId);
        if (instances.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        FlowInstance latest = instances.get(instances.size() - 1);
        String outcome = request.outcome() != null ? request.outcome()
                : request.action() != null ? request.action() : "default";
        String operatorId = request.operatorId() != null ? request.operatorId() : "system";
        return ResponseEntity.ok(workflowEngine.advanceFlow(latest.getId(), outcome, operatorId));
    }

    /**
     * POST /api/v1/flows/{caseId}/complete-subprocess — Complete subprocess for a case.
     */
    @PostMapping("/api/v1/flows/{caseId}/complete-subprocess")
    public ResponseEntity<?> completeSubprocess(@PathVariable String caseId) {
        var instances = workflowEngine.getFlowInstances(caseId);
        if (instances.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        FlowInstance latest = instances.get(instances.size() - 1);
        return ResponseEntity.ok(workflowEngine.completeFlow(latest.getId(), "system"));
    }
}

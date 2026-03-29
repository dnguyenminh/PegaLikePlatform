package vn.com.fecredit.bpm.security.controller;

import vn.com.fecredit.bpm.security.domain.security.AccessGroupDefinition;
import vn.com.fecredit.bpm.security.domain.security.OperatorProfile;
import vn.com.fecredit.bpm.security.engine.SecurityEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST API for Security management - Operators, Access Groups, Authentication, Authorization.
 * Equivalent to Pega's Access Manager + Security Designer.
 */
@RestController
@RequestMapping("/api/v1/security")
@CrossOrigin(origins = "*")
public class SecurityEngineController {

    private final SecurityEngine securityEngine;

    public SecurityEngineController(SecurityEngine securityEngine) {
        this.securityEngine = securityEngine;
    }

    // ── Operators ───────────────────────────────────────────────────────

    @PostMapping("/operators")
    public ResponseEntity<OperatorProfile> createOperator(@RequestBody OperatorProfile operator) {
        return ResponseEntity.ok(securityEngine.createOperator(operator));
    }

    @GetMapping("/operators")
    public ResponseEntity<List<OperatorProfile>> listOperators() {
        return ResponseEntity.ok(securityEngine.listOperators());
    }

    @GetMapping("/operators/{operatorId}")
    public ResponseEntity<OperatorProfile> getOperator(@PathVariable String operatorId) {
        return securityEngine.getOperator(operatorId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/operators/active")
    public ResponseEntity<List<OperatorProfile>> getActiveOperators() {
        return ResponseEntity.ok(securityEngine.getActiveOperators());
    }

    @PutMapping("/operators/{operatorId}/access-groups")
    public ResponseEntity<OperatorProfile> updateOperatorAccessGroups(
            @PathVariable String operatorId, @RequestBody String accessGroupsJson) {
        return ResponseEntity.ok(securityEngine.updateOperatorAccessGroups(operatorId, accessGroupsJson));
    }

    @PutMapping("/operators/{operatorId}/disable")
    public ResponseEntity<OperatorProfile> disableOperator(@PathVariable String operatorId) {
        return ResponseEntity.ok(securityEngine.disableOperator(operatorId));
    }

    // ── Access Groups ───────────────────────────────────────────────────

    @PostMapping("/access-groups")
    public ResponseEntity<AccessGroupDefinition> createAccessGroup(@RequestBody AccessGroupDefinition ag) {
        return ResponseEntity.ok(securityEngine.createAccessGroup(ag));
    }

    @GetMapping("/access-groups")
    public ResponseEntity<List<AccessGroupDefinition>> listAccessGroups(
            @RequestParam(required = false) String applicationName) {
        if (applicationName != null) {
            return ResponseEntity.ok(securityEngine.getAccessGroupsByApplication(applicationName));
        }
        return ResponseEntity.ok(securityEngine.listAccessGroups());
    }

    @GetMapping("/access-groups/{name}")
    public ResponseEntity<AccessGroupDefinition> getAccessGroup(@PathVariable String name) {
        return securityEngine.getAccessGroup(name)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/access-groups/{name}")
    public ResponseEntity<Void> deleteAccessGroup(@PathVariable String name) {
        securityEngine.deleteAccessGroup(name);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/access-groups/{group}/roles/{role}")
    public ResponseEntity<AccessGroupDefinition> assignRoleToAccessGroup(
            @PathVariable String group, @PathVariable String role) {
        return ResponseEntity.ok(securityEngine.assignRoleToAccessGroup(group, role));
    }

    // ── Authentication ──────────────────────────────────────────────────

    @PostMapping("/auth/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> credentials) {
        String operatorId = credentials.get("operatorId");
        String password = credentials.get("password");
        return ResponseEntity.ok(securityEngine.authenticate(operatorId, password));
    }

    @GetMapping("/sessions")
    public ResponseEntity<List<Map<String, Object>>> listSessions() {
        return ResponseEntity.ok(securityEngine.listSessions());
    }

    // ── Authorization ───────────────────────────────────────────────────

    @PostMapping("/auth/check-access")
    public ResponseEntity<Map<String, Object>> checkAccess(@RequestBody Map<String, Object> request) {
        String operatorId = (String) request.get("operatorId");
        String resource = (String) request.get("resource");
        String action = (String) request.get("action");
        @SuppressWarnings("unchecked")
        Map<String, Object> context = (Map<String, Object>) request.getOrDefault("context", Map.of());
        return ResponseEntity.ok(securityEngine.checkAccess(operatorId, resource, action, context));
    }

    // ── Ruleset Stack ───────────────────────────────────────────────────

    @GetMapping("/operators/{operatorId}/ruleset-stack")
    public ResponseEntity<List<Map<String, String>>> getRulesetStack(@PathVariable String operatorId) {
        return ResponseEntity.ok(securityEngine.getRulesetStack(operatorId));
    }

    @PostMapping("/roles")
    public ResponseEntity<Map<String, Object>> createRole(@RequestBody Map<String, Object> role) {
        role.put("status", "created");
        return ResponseEntity.ok(role);
    }
}
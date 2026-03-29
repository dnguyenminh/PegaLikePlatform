package vn.com.fecredit.bpm.core.api;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.service.RuleManagementService;

import java.util.UUID;

/**
 * REST API for Rule CRUD operations.
 * Supports search with pagination, create, get by ID, and update (version immutability).
 */
@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
public class RuleController {

    private final RuleManagementService ruleManagementService;

    /**
     * GET /api/v1/rules — Search Rules with optional filters and pagination.
     * Filters: ruleType, appliesTo, status
     * Default pagination: page=0, size=20, sort=createdAt,desc
     */
    @GetMapping
    public ResponseEntity<Page<RuleResponse>> searchRules(
            @RequestParam(required = false) String ruleType,
            @RequestParam(required = false) String appliesTo,
            @RequestParam(required = false) RuleStatus status,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable) {

        var page = ruleManagementService.searchRules(ruleType, appliesTo, status, pageable)
                .map(RuleResponse::from);
        return ResponseEntity.ok(page);
    }

    /**
     * POST /api/v1/rules — Create a new Rule (validates JSON schema per A1.3).
     */
    @PostMapping
    public ResponseEntity<RuleResponse> createRule(@Valid @RequestBody CreateRuleRequest request) {
        var rule = ruleManagementService.createRule(
                request.ruleType(),
                request.name(),
                request.appliesTo(),
                request.content(),
                request.tenantId(),
                "system" // TODO: extract from SecurityContext
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(RuleResponse.from(rule));
    }

    /**
     * GET /api/v1/rules/{id} — Get Rule by ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<RuleResponse> getRule(@PathVariable UUID id) {
        var rule = ruleManagementService.getRule(id);
        return ResponseEntity.ok(RuleResponse.from(rule));
    }

    /**
     * PUT /api/v1/rules/{id} — Update Rule (creates new version per A1.5).
     */
    @PutMapping("/{id}")
    public ResponseEntity<RuleResponse> updateRule(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateRuleRequest request) {
        var rule = ruleManagementService.updateRule(id, request.content(), "system");
        return ResponseEntity.ok(RuleResponse.from(rule));
    }
}

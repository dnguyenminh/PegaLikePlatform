package vn.com.fecredit.bpm.core.api;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.domain.Ruleset;
import vn.com.fecredit.bpm.core.domain.RulesetStatus;
import vn.com.fecredit.bpm.core.service.RulesetService;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * REST API for Ruleset management.
 * Supports CRUD operations and lifecycle transitions (OPEN → LOCKED → AVAILABLE).
 */
@RestController
@RequestMapping("/api/v1/rulesets")
@RequiredArgsConstructor
public class RulesetController {

    private final RulesetService rulesetService;

    // ─── DTOs ────────────────────────────────────────────────────────────────

    public record CreateRulesetRequest(String name, String description) {}

    public record RulesetResponse(
            UUID id, String name, String version, RulesetStatus status,
            String description, String createdBy, Instant createdAt,
            Instant lockedAt, String lockedBy, Instant publishedAt, String publishedBy
    ) {
        static RulesetResponse from(Ruleset r) {
            return new RulesetResponse(
                    r.getId(), r.getName(), r.getVersion(), r.getStatus(),
                    r.getDescription(), r.getCreatedBy(), r.getCreatedAt(),
                    r.getLockedAt(), r.getLockedBy(), r.getPublishedAt(), r.getPublishedBy());
        }
    }

    public record AddRuleRequest(UUID ruleId) {}

    // ─── Endpoints ───────────────────────────────────────────────────────────

    /** GET /api/v1/rulesets — List all rulesets */
    @GetMapping
    public ResponseEntity<List<RulesetResponse>> listRulesets() {
        var rulesets = rulesetService.listRulesets().stream()
                .map(RulesetResponse::from)
                .toList();
        return ResponseEntity.ok(rulesets);
    }

    /** POST /api/v1/rulesets — Create a new ruleset */
    @PostMapping
    public ResponseEntity<RulesetResponse> createRuleset(@RequestBody CreateRulesetRequest request) {
        var ruleset = rulesetService.createRuleset(request.name(), request.description(), "system");
        return ResponseEntity.status(HttpStatus.CREATED).body(RulesetResponse.from(ruleset));
    }

    /** GET /api/v1/rulesets/{name}/versions — List versions of a ruleset */
    @GetMapping("/{name}/versions")
    public ResponseEntity<List<RulesetResponse>> listVersions(@PathVariable String name) {
        var versions = rulesetService.listVersions(name).stream()
                .map(RulesetResponse::from)
                .toList();
        return ResponseEntity.ok(versions);
    }

    /** POST /api/v1/rulesets/{name}/versions — Create new version (copy-on-write) */
    @PostMapping("/{name}/versions")
    public ResponseEntity<RulesetResponse> createVersion(@PathVariable String name) {
        var ruleset = rulesetService.createVersion(name, "system");
        return ResponseEntity.status(HttpStatus.CREATED).body(RulesetResponse.from(ruleset));
    }

    /** POST /api/v1/rulesets/{name}/versions/{version}/lock — Lock ruleset */
    @PostMapping("/{name}/versions/{version}/lock")
    public ResponseEntity<RulesetResponse> lockRuleset(
            @PathVariable String name, @PathVariable String version) {
        var ruleset = rulesetService.lockRuleset(name, version, "system");
        return ResponseEntity.ok(RulesetResponse.from(ruleset));
    }

    /** POST /api/v1/rulesets/{name}/versions/{version}/publish — Publish ruleset */
    @PostMapping("/{name}/versions/{version}/publish")
    public ResponseEntity<RulesetResponse> publishRuleset(
            @PathVariable String name, @PathVariable String version) {
        var ruleset = rulesetService.publishRuleset(name, version, "system");
        return ResponseEntity.ok(RulesetResponse.from(ruleset));
    }

    /** POST /api/v1/rulesets/{name}/versions/{version}/rules — Add rule to ruleset */
    @PostMapping("/{name}/versions/{version}/rules")
    public ResponseEntity<RuleResponse> addRuleToRuleset(
            @PathVariable String name, @PathVariable String version,
            @RequestBody AddRuleRequest request) {
        var rule = rulesetService.addRuleToRuleset(name, version, request.ruleId());
        return ResponseEntity.ok(RuleResponse.from(rule));
    }
}

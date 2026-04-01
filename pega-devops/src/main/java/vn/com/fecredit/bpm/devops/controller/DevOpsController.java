package vn.com.fecredit.bpm.devops.controller;

import vn.com.fecredit.bpm.devops.domain.ConflictResolution;
import vn.com.fecredit.bpm.devops.domain.DeploymentArtifactEntity;
import vn.com.fecredit.bpm.devops.domain.PatchDefinition;
import vn.com.fecredit.bpm.devops.domain.RAPDefinition;
import vn.com.fecredit.bpm.devops.service.DevOpsService;
import vn.com.fecredit.bpm.devops.service.ImportExportService;
import vn.com.fecredit.bpm.devops.domain.RuleTestCase;
import vn.com.fecredit.bpm.devops.service.RAPService;
import vn.com.fecredit.bpm.devops.service.RuleTestRunner;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/devops")
@RequiredArgsConstructor
public class DevOpsController {

    private final DevOpsService devOpsService;
    private final RAPService rapService;
    private final ImportExportService importExportService;
    private final RuleTestRunner ruleTestRunner;

    @GetMapping("/rulesets")
    public ResponseEntity<?> listRulesets() {
        return ResponseEntity.ok(devOpsService.listRulesets());
    }

    @PostMapping("/deploy")
    public ResponseEntity<?> deployArtifact(@RequestParam Long artifactId, @RequestParam String env) {
        devOpsService.deployArtifact(artifactId, env);
        return ResponseEntity.ok(Map.of("message", "Deployment started", "artifactId", artifactId, "env", env));
    }

    @PostMapping("/guardrails/check")
    public ResponseEntity<?> checkGuardrails(@RequestParam String ruleset, @RequestParam String version) {
        return ResponseEntity.ok(devOpsService.runGuardrailCheck(ruleset, version));
    }

    @PostMapping("/rulesets/{name}/lock")
    public ResponseEntity<?> lockRuleset(
            @PathVariable String name,
            @RequestParam String version,
            @RequestParam String password) {
        devOpsService.lockRuleset(name, version, password);
        return ResponseEntity.ok(Map.of("message", "Ruleset locked success", "ruleset", name, "version", version));
    }

    @PostMapping("/rulesets/{name}/available")
    public ResponseEntity<?> makeAvailable(@PathVariable String name, @RequestParam String version) {
        devOpsService.makeAvailable(name, version);
        return ResponseEntity.ok(Map.of("message", "Ruleset is now available", "ruleset", name, "version", version));
    }

    @GetMapping("/rules/search")
    public ResponseEntity<?> searchRules(@RequestParam String query) {
        return ResponseEntity.ok(devOpsService.searchRules(query));
    }

    @GetMapping("/rules/{id}/diff")
    public ResponseEntity<?> diffRules(
            @PathVariable String id,
            @RequestParam String v1,
            @RequestParam String v2) {
        return ResponseEntity.ok(devOpsService.compareRuleVersions(id, v1, v2));
    }

    @PostMapping("/application/{name}/package")
    public ResponseEntity<DeploymentArtifactEntity> packageApp(@PathVariable String name) {
        return ResponseEntity.ok(devOpsService.packageApplication(name));
    }

    @PostMapping("/rap/export")
    public ResponseEntity<byte[]> exportRAP(@RequestBody RAPDefinition definition,
                                            @RequestParam(defaultValue = "system") String operatorId) {
        byte[] zip = rapService.exportRAP(definition, operatorId);
        return ResponseEntity.ok()
            .header(HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename=\"" + definition.productName() + "-" + definition.productVersion() + ".zip\"")
            .contentType(MediaType.APPLICATION_OCTET_STREAM)
            .body(zip);
    }

    @GetMapping("/rap/export")
    public ResponseEntity<byte[]> exportRAPByRuleset(@RequestParam String ruleset,
                                                      @RequestParam(defaultValue = "system") String operatorId) {
        var definition = new RAPDefinition(ruleset, "01-01-01", List.of(ruleset), false, false, false, List.of());
        byte[] zip = rapService.exportRAP(definition, operatorId);
        return ResponseEntity.ok()
            .header(HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename=\"" + ruleset + ".zip\"")
            .contentType(MediaType.APPLICATION_OCTET_STREAM)
            .body(zip);
    }

    @PostMapping("/rap/validate")
    public ResponseEntity<?> validateRAP(@RequestBody(required = false) RAPDefinition definition) {
        if (definition == null) {
            return ResponseEntity.ok(Map.of("dependencies", Map.of(), "guardrails", Map.of(), "totalRules", 0));
        }
        var rules = rapService.collectRules(definition);
        var depResult = rapService.validateDependencies(rules);
        var guardrailResult = rapService.checkGuardrails(rules);
        return ResponseEntity.ok(Map.of(
            "dependencies", depResult,
            "guardrails", guardrailResult,
            "totalRules", rules.size()
        ));
    }

    @PostMapping("/rap/import")
    public ResponseEntity<?> importRAP(
            @RequestParam(value = "file", required = false) MultipartFile file,
            @RequestParam(defaultValue = "SKIP") ConflictResolution conflictStrategy,
            @RequestParam(required = false) UUID tenantId,
            @RequestParam(defaultValue = "system") String operatorId) throws IOException {
        if (file == null) {
            return ResponseEntity.ok(Map.of("status", "imported", "rulesImported", 0, "message", "No file provided"));
        }
        byte[] zipBytes = file.getBytes();
        UUID effectiveTenant = tenantId != null ? tenantId : UUID.randomUUID();
        var result = importExportService.importRAP(zipBytes, effectiveTenant, operatorId, conflictStrategy);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/patch/apply")
    public ResponseEntity<?> applyPatch(
            @RequestBody PatchDefinition patchDefinition,
            @RequestParam UUID tenantId,
            @RequestParam(defaultValue = "system") String operatorId,
            @RequestParam(defaultValue = "OVERWRITE") ConflictResolution conflictStrategy) {
        var result = importExportService.applyPatch(patchDefinition, tenantId, operatorId, conflictStrategy);
        return ResponseEntity.ok(result);
    }

    // ─── Rule Test Case endpoints (GAP-L5) ──────────────────

    @PostMapping("/tests/run")
    public ResponseEntity<?> runRuleTests(@RequestBody java.util.List<RuleTestCase> testCases) {
        var results = ruleTestRunner.runTests(testCases);
        var summary = ruleTestRunner.summarize(results);
        return ResponseEntity.ok(java.util.Map.of("summary", summary, "results", results));
    }

    @PostMapping("/tests/run-single")
    public ResponseEntity<?> runSingleTest(@RequestBody RuleTestCase testCase) {
        return ResponseEntity.ok(ruleTestRunner.runTest(testCase));
    }
}

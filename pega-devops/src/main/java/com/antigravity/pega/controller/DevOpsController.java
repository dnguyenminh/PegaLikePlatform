package com.antigravity.pega.controller;

import com.antigravity.pega.domain.DeploymentArtifactEntity;
import com.antigravity.pega.service.DevOpsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/devops")
@RequiredArgsConstructor
public class DevOpsController {

    private final DevOpsService devOpsService;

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
}

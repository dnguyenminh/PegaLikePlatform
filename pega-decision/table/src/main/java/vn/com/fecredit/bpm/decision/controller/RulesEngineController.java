package vn.com.fecredit.bpm.decision.controller;

import vn.com.fecredit.bpm.decision.domain.rules.*;
import vn.com.fecredit.bpm.decision.engine.BusinessRulesEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST API for Business Rules Engine - Decision Tables, Trees, When Rules, Data Transforms.
 * Equivalent to Pega's Rule-Obj-When, Rule-Obj-DecisionTable, Rule-Obj-DecisionTree, Rule-Obj-DataTransform.
 */
@RestController
@RequestMapping("/api/v1/rules")
@CrossOrigin(origins = "*")
public class RulesEngineController {

    private final BusinessRulesEngine rulesEngine;

    public RulesEngineController(BusinessRulesEngine rulesEngine) {
        this.rulesEngine = rulesEngine;
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Decision Tables
    // ──────────────────────────────────────────────────────────────────────

    @PostMapping("/decision-tables")
    public ResponseEntity<DecisionTableDefinition> createDecisionTable(
            @RequestBody DecisionTableDefinition dt) {
        return ResponseEntity.ok(rulesEngine.saveDecisionTable(dt));
    }

    @GetMapping("/decision-tables")
    public ResponseEntity<List<DecisionTableDefinition>> listDecisionTables(
            @RequestParam(required = false) String className) {
        if (className != null) {
            return ResponseEntity.ok(rulesEngine.listDecisionTablesByClass(className));
        }
        return ResponseEntity.ok(rulesEngine.listDecisionTables());
    }

    @GetMapping("/decision-tables/{id}")
    public ResponseEntity<DecisionTableDefinition> getDecisionTable(@PathVariable Long id) {
        return rulesEngine.getDecisionTable(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/decision-tables/{id}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateDecisionTable(
            @PathVariable Long id,
            @RequestBody Map<String, Object> inputData) {
        return ResponseEntity.ok(rulesEngine.evaluateDecisionTable(id, inputData));
    }

    @DeleteMapping("/decision-tables/{id}")
    public ResponseEntity<Void> deleteDecisionTable(@PathVariable Long id) {
        rulesEngine.deleteDecisionTable(id);
        return ResponseEntity.noContent().build();
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Decision Trees
    // ──────────────────────────────────────────────────────────────────────

    @PostMapping("/decision-trees")
    public ResponseEntity<DecisionTreeDefinition> createDecisionTree(
            @RequestBody DecisionTreeDefinition dt) {
        return ResponseEntity.ok(rulesEngine.saveDecisionTree(dt));
    }

    @GetMapping("/decision-trees")
    public ResponseEntity<List<DecisionTreeDefinition>> listDecisionTrees(
            @RequestParam(required = false) String className) {
        if (className != null) {
            return ResponseEntity.ok(rulesEngine.listDecisionTreesByClass(className));
        }
        return ResponseEntity.ok(rulesEngine.listDecisionTrees());
    }

    @PostMapping("/decision-trees/{id}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateDecisionTree(
            @PathVariable Long id,
            @RequestBody Map<String, Object> inputData) {
        return ResponseEntity.ok(rulesEngine.evaluateDecisionTree(id, inputData));
    }

    // ──────────────────────────────────────────────────────────────────────
    //  When Rules
    // ──────────────────────────────────────────────────────────────────────

    @PostMapping("/when-rules")
    public ResponseEntity<WhenRuleDefinition> createWhenRule(
            @RequestBody WhenRuleDefinition wr) {
        return ResponseEntity.ok(rulesEngine.saveWhenRule(wr));
    }

    @GetMapping("/when-rules")
    public ResponseEntity<List<WhenRuleDefinition>> listWhenRules(
            @RequestParam(required = false) String className) {
        if (className != null) {
            return ResponseEntity.ok(rulesEngine.listWhenRulesByClass(className));
        }
        return ResponseEntity.ok(rulesEngine.listWhenRules());
    }

    @PostMapping("/when-rules/{id}/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateWhenRule(
            @PathVariable Long id,
            @RequestBody Map<String, Object> inputData) {
        return ResponseEntity.ok(rulesEngine.evaluateWhenRule(id, inputData));
    }

    @PutMapping("/when-rules/{id}")
    public ResponseEntity<WhenRuleDefinition> updateWhenRule(
            @PathVariable Long id,
            @RequestBody Map<String, Object> updates) {
        return ResponseEntity.ok(rulesEngine.updateWhenRule(id, updates));
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Data Transforms
    // ──────────────────────────────────────────────────────────────────────

    @PostMapping("/data-transforms")
    public ResponseEntity<DataTransformDefinition> createDataTransform(
            @RequestBody DataTransformDefinition dt) {
        return ResponseEntity.ok(rulesEngine.saveDataTransform(dt));
    }

    @GetMapping("/data-transforms")
    public ResponseEntity<List<DataTransformDefinition>> listDataTransforms(
            @RequestParam(required = false) String className) {
        if (className != null) {
            return ResponseEntity.ok(rulesEngine.listDataTransformsByClass(className));
        }
        return ResponseEntity.ok(rulesEngine.listDataTransforms());
    }

    @PostMapping("/data-transforms/{id}/execute")
    public ResponseEntity<Map<String, Object>> executeDataTransform(
            @PathVariable Long id,
            @RequestBody Map<String, Object> inputData) {
        return ResponseEntity.ok(rulesEngine.executeDataTransform(id, inputData));
    }

    @GetMapping("/data-transforms/name/{name}")
    public ResponseEntity<Object> getDataTransformByName(@PathVariable String name) {
        return ResponseEntity.ok(rulesEngine.getDataTransformByName(name));
    }

    @GetMapping("/export")
    public ResponseEntity<Object> exportRuleset(@RequestParam String ruleset, @RequestParam String version) {
        return ResponseEntity.ok(rulesEngine.exportRuleset(ruleset, version));
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Rule Resolution (Situational Layer Cake)
    // ──────────────────────────────────────────────────────────────────────

    @GetMapping("/resolve")
    public ResponseEntity<Map<String, Object>> resolveRule(
            @RequestParam String ruleName,
            @RequestParam String ruleType,
            @RequestParam String className,
            @RequestParam(required = false) String circumstance) {
        var resolvedId = rulesEngine.resolveRule(ruleName, ruleType, className, circumstance);

        Map<String, Object> response = Map.of(
                "ruleName", ruleName,
                "ruleType", ruleType,
                "className", className,
                "resolved", resolvedId.isPresent(),
                "resolvedId", resolvedId.orElse(-1L)
        );
        return ResponseEntity.ok(response);
    }

    @PostMapping("/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateRule(@RequestBody RuleEvaluationRequest request) {
        return ResponseEntity.ok(rulesEngine.evaluateRuleByKeys(request));
    }
}
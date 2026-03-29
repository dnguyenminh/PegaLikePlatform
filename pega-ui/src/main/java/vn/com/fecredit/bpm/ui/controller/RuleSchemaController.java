package vn.com.fecredit.bpm.ui.controller;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.ui.service.RuleSchemaRegistry;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Set;

/**
 * REST controller exposing JSON UI Schemas for the Semantic Form Engine.
 * The frontend fetches a schema by rule type and uses it to auto-generate
 * the designer form (tabs → sections → fields with controls).
 */
@RestController
@RequestMapping("/api/v1/ui/schemas")
@CrossOrigin(origins = "*")
public class RuleSchemaController {

    private final RuleSchemaRegistry registry;

    public RuleSchemaController(RuleSchemaRegistry registry) {
        this.registry = registry;
    }

    /**
     * GET /api/v1/ui/schemas/{ruleType}
     * Returns the JSON UI Schema for the given rule type,
     * or 404 if no schema is registered.
     */
    @GetMapping("/{ruleType}")
    public ResponseEntity<JsonNode> getSchema(@PathVariable String ruleType) {
        return registry.getSchema(ruleType)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * GET /api/v1/ui/schemas
     * Returns the list of all registered rule types.
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> listSchemas() {
        Set<String> types = registry.getRegisteredTypes();
        return ResponseEntity.ok(Map.of(
                "count", types.size(),
                "ruleTypes", types
        ));
    }
}

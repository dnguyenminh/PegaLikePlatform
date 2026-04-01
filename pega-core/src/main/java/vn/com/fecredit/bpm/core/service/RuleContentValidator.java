package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Validates Rule JSON content against expected schema for each rule_type.
 * Phase 1: structural validation — checks that required fields exist for known rule types.
 * Phase 2+: full JSON Schema validation from /resources/schemas/*.json.
 */
@Component
public class RuleContentValidator {

    /**
     * Registry of required top-level fields per rule_type.
     * If a rule_type is not in this map, any non-null content is accepted (open schema).
     */
    private static final Map<String, List<String>> REQUIRED_FIELDS = Map.ofEntries(
            Map.entry("Rule-Obj-Flow", List.of("shapes", "connectors")),
            Map.entry("Rule-Obj-FlowAction", List.of("sectionName", "actionButtons")),
            Map.entry("Rule-Obj-Activity", List.of("steps")),
            Map.entry("Rule-HTML-Section", List.of("rootLayout")),
            Map.entry("Rule-HTML-Harness", List.of("type", "content")),
            Map.entry("Rule-Obj-Class", List.of("className", "classType")),
            Map.entry("Rule-Obj-Property", List.of("propertyName", "dataType")),
            Map.entry("Rule-Declare-Pages", List.of("structure", "objectClass")),
            Map.entry("Rule-Declare-DecisionTable", List.of("evaluationStrategy", "conditions", "rows")),
            Map.entry("Rule-Obj-When", List.of("logicString", "conditions")),
            Map.entry("Rule-Declare-Expressions", List.of("targetProperty", "expression")),
            Map.entry("Rule-Obj-CaseType", List.of("name", "stages")),
            Map.entry("Rule-Obj-SLADefinition", List.of("goal")),
            Map.entry("Rule-Connect-REST", List.of("serviceURL", "method")),
            Map.entry("Rule-Service-REST", List.of("serviceName", "method")),
            Map.entry("Rule-Obj-Report-Definition", List.of("columns")),
            Map.entry("Rule-Obj-Validate", List.of("validations")),
            Map.entry("Rule-Access-Role-Obj", List.of("accessRole", "permissions")),
            Map.entry("Rule-Obj-FieldValue", List.of("fieldName", "fieldValue")),
            Map.entry("Rule-Navigation", List.of("items"))
    );

    /**
     * Validates the content JSON against the schema for the given ruleType.
     *
     * @return a list of validation error messages; empty if valid
     */
    public List<String> validate(String ruleType, JsonNode content) {
        if (content == null || content.isNull()) {
            return List.of("content must not be null");
        }
        if (!content.isObject()) {
            return List.of("content must be a JSON object");
        }

        List<String> requiredFields = REQUIRED_FIELDS.get(ruleType);
        if (requiredFields == null) {
            // Unknown rule type — accept any valid JSON object
            return List.of();
        }

        List<String> errors = new ArrayList<>();
        for (String field : requiredFields) {
            if (!content.has(field) || content.get(field).isNull()) {
                errors.add("Missing required field '%s' for rule type '%s'".formatted(field, ruleType));
            }
        }

        // Flow-specific validation: must have START shape, no orphan shapes
        if ("Rule-Obj-Flow".equals(ruleType) && errors.isEmpty()) {
            errors.addAll(validateFlow(content));
        }

        return errors;
    }

    /**
     * @return true if the given ruleType has a known schema registered
     */
    public boolean hasSchema(String ruleType) {
        return REQUIRED_FIELDS.containsKey(ruleType);
    }

    /**
     * Validates flow-specific rules: must have START shape, no orphan shapes.
     */
    private List<String> validateFlow(JsonNode content) {
        List<String> errors = new ArrayList<>();
        JsonNode shapes = content.get("shapes");
        JsonNode connectors = content.get("connectors");

        if (shapes == null || !shapes.isArray() || shapes.isEmpty()) return errors;

        // Check for START shape
        boolean hasStart = false;
        Set<String> shapeIds = new HashSet<>();
        for (JsonNode shape : shapes) {
            String type = shape.has("type") ? shape.get("type").asText() : "";
            String id = shape.has("id") ? shape.get("id").asText() : "";
            if ("START".equalsIgnoreCase(type)) hasStart = true;
            if (!id.isEmpty()) shapeIds.add(id);
        }
        if (!hasStart) {
            errors.add("Flow must have at least one START shape");
        }

        // Check for orphan shapes (not connected to any connector)
        if (connectors != null && connectors.isArray() && shapeIds.size() > 1) {
            Set<String> connectedIds = new HashSet<>();
            for (JsonNode conn : connectors) {
                if (conn.has("from")) connectedIds.add(conn.get("from").asText());
                if (conn.has("to")) connectedIds.add(conn.get("to").asText());
            }
            for (String id : shapeIds) {
                if (!connectedIds.contains(id)) {
                    errors.add("Shape '%s' is not connected to any connector (orphan)".formatted(id));
                }
            }
        }

        return errors;
    }

    /**
     * @return the set of rule types that have registered schemas
     */
    public Set<String> registeredRuleTypes() {
        return REQUIRED_FIELDS.keySet();
    }
}

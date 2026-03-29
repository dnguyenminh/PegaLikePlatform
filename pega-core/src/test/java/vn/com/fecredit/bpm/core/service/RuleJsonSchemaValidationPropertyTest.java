package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Rule JSON Schema Validation.
 *
 * <p><b>Validates: Requirements A1.3</b></p>
 *
 * <p>Property 1: Rule Schema Validation — For any known rule_type and any JSON payload
 * that is missing required fields, the RuleContentValidator must return validation errors
 * (non-empty error list). Conversely, for valid payloads with all required fields present,
 * validation should pass (empty error list).</p>
 */
class RuleJsonSchemaValidationPropertyTest {

    private final RuleContentValidator validator = new RuleContentValidator();
    private final ObjectMapper mapper = new ObjectMapper();

    // ── Required fields registry (mirrors RuleContentValidator.REQUIRED_FIELDS) ──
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

    // ── Arbitraries ──────────────────────────────────────────────────────────

    /**
     * Provides a random known rule type from the 20 registered types.
     */
    @Provide
    Arbitrary<String> knownRuleTypes() {
        return Arbitraries.of(new ArrayList<>(REQUIRED_FIELDS.keySet()));
    }

    /**
     * Provides a random extra field name (not colliding with required fields).
     */
    @Provide
    Arbitrary<String> extraFieldNames() {
        return Arbitraries.of("description", "notes", "metadata", "tags", "label", "priority", "owner");
    }

    // ── Property: Invalid payloads must be rejected ──────────────────────────

    /**
     * <b>Property 1: Rule JSON Schema Validation (Negative)</b>
     *
     * <p>For any known rule_type and any JSON payload that is missing at least one
     * required field, the validator must return a non-empty error list.</p>
     *
     * <p><b>Validates: Requirements A1.3</b></p>
     */
    @Property(tries = 200)
    void invalidPayloadsMissingRequiredFieldsMustBeRejected(
            @ForAll("knownRuleTypes") String ruleType,
            @ForAll("extraFieldNames") String extraField,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String extraValue
    ) {
        List<String> requiredFields = REQUIRED_FIELDS.get(ruleType);

        // Build a payload that has ONLY extra fields — none of the required ones
        ObjectNode content = mapper.createObjectNode();
        content.put(extraField, extraValue);

        var errors = validator.validate(ruleType, content);

        assertThat(errors)
                .as("Rule type '%s' with payload missing all required fields %s must produce errors",
                        ruleType, requiredFields)
                .isNotEmpty()
                .hasSizeGreaterThanOrEqualTo(requiredFields.size());
    }

    /**
     * <b>Property 1: Rule JSON Schema Validation (Partial Missing)</b>
     *
     * <p>For any known rule_type with ≥2 required fields, providing only a strict subset
     * of required fields must still produce validation errors for the missing ones.</p>
     *
     * <p><b>Validates: Requirements A1.3</b></p>
     */
    @Property(tries = 200)
    void partiallyMissingRequiredFieldsMustBeRejected(
            @ForAll("ruleTypesWithMultipleRequiredFields") String ruleType,
            @ForAll @IntRange(min = 0) int subsetSeed
    ) {
        List<String> requiredFields = REQUIRED_FIELDS.get(ruleType);
        // Include only a strict subset: pick [0, requiredFields.size()-1) fields
        int includeCount = subsetSeed % requiredFields.size();
        // Ensure we never include ALL fields (strict subset)
        if (includeCount == requiredFields.size()) {
            includeCount = requiredFields.size() - 1;
        }

        ObjectNode content = mapper.createObjectNode();
        for (int i = 0; i < includeCount; i++) {
            content.put(requiredFields.get(i), "test-value");
        }

        int missingCount = requiredFields.size() - includeCount;

        var errors = validator.validate(ruleType, content);

        assertThat(errors)
                .as("Rule type '%s' with %d of %d required fields present must produce %d errors",
                        ruleType, includeCount, requiredFields.size(), missingCount)
                .hasSize(missingCount);
    }

    @Provide
    Arbitrary<String> ruleTypesWithMultipleRequiredFields() {
        List<String> multiFieldTypes = REQUIRED_FIELDS.entrySet().stream()
                .filter(e -> e.getValue().size() >= 2)
                .map(Map.Entry::getKey)
                .toList();
        return Arbitraries.of(multiFieldTypes);
    }

    // ── Property: Valid payloads must be accepted ────────────────────────────

    /**
     * <b>Property 1: Rule JSON Schema Validation (Positive / Inverse)</b>
     *
     * <p>For any known rule_type, a JSON payload containing ALL required fields
     * must pass validation (empty error list).</p>
     *
     * <p><b>Validates: Requirements A1.3</b></p>
     */
    @Property(tries = 200)
    void validPayloadsWithAllRequiredFieldsMustBeAccepted(
            @ForAll("knownRuleTypes") String ruleType,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String extraValue
    ) {
        List<String> requiredFields = REQUIRED_FIELDS.get(ruleType);

        ObjectNode content = mapper.createObjectNode();
        for (String field : requiredFields) {
            content.put(field, "valid-" + extraValue);
        }

        var errors = validator.validate(ruleType, content);

        assertThat(errors)
                .as("Rule type '%s' with all required fields %s present must pass validation",
                        ruleType, requiredFields)
                .isEmpty();
    }

    // ── Property: Null/non-object content always rejected ────────────────────

    /**
     * <b>Property 1: Rule JSON Schema Validation (Null Content)</b>
     *
     * <p>For any known rule_type, null content must always be rejected.</p>
     *
     * <p><b>Validates: Requirements A1.3</b></p>
     */
    @Property(tries = 100)
    void nullContentAlwaysRejected(@ForAll("knownRuleTypes") String ruleType) {
        var errors = validator.validate(ruleType, null);

        assertThat(errors)
                .as("Null content for rule type '%s' must be rejected", ruleType)
                .isNotEmpty()
                .anyMatch(e -> e.contains("null"));
    }

    /**
     * <b>Property 1: Rule JSON Schema Validation (Non-Object Content)</b>
     *
     * <p>For any known rule_type, non-object JSON (array, string, number) must be rejected.</p>
     *
     * <p><b>Validates: Requirements A1.3</b></p>
     */
    @Property(tries = 100)
    void nonObjectContentAlwaysRejected(@ForAll("knownRuleTypes") String ruleType) {
        var arrayContent = mapper.createArrayNode();
        arrayContent.add("item");

        var errors = validator.validate(ruleType, arrayContent);

        assertThat(errors)
                .as("Non-object content for rule type '%s' must be rejected", ruleType)
                .isNotEmpty()
                .anyMatch(e -> e.contains("JSON object"));
    }
}

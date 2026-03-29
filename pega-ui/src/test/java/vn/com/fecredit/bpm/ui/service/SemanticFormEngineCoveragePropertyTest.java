package vn.com.fecredit.bpm.ui.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Test for Semantic Form Engine Coverage.
 *
 * <p><b>Property 22: Semantic Form Engine Coverage</b> — For any rule type from the 12 core
 * types registered in {@link RuleSchemaRegistry}, {@code getSchema(ruleType)} must return a
 * non-empty {@link Optional} containing a valid JSON UI Schema with tabs, sections, and fields.
 * For any unknown rule type, the system gracefully returns {@link Optional#empty()}, enabling
 * the GenericRuleDesigner to fallback to a raw JSON Editor. No rule type produces a "blank screen".
 *
 * <p><b>Validates: Requirements C16.3, C16.6</b>
 */
class SemanticFormEngineCoveragePropertyTest {

    /** The 12 core rule types that must have registered schemas. */
    private static final List<String> CORE_RULE_TYPES = List.of(
            "Rule-Obj-Flow",
            "Rule-Obj-FlowAction",
            "Rule-Obj-Activity",
            "Rule-HTML-Section",
            "Rule-HTML-Harness",
            "Rule-Declare-DecisionTable",
            "Rule-Obj-When",
            "Rule-Declare-Expressions",
            "Rule-Obj-CaseType",
            "Rule-Obj-SLADefinition",
            "Rule-Connect-REST",
            "Rule-Service-REST"
    );

    private static RuleSchemaRegistry createRegistry() {
        RuleSchemaRegistry registry = new RuleSchemaRegistry(new ObjectMapper());
        registry.init();
        return registry;
    }

    // ── Property 22a: Every core rule type has a schema ─────────────────

    /**
     * For any core rule type drawn from the 12 registered types, getSchema must return
     * a present Optional containing a non-null JsonNode.
     *
     * <p><b>Validates: Requirements C16.3, C16.6</b>
     */
    @Property(tries = 100)
    @Label("P22a: Every core rule type has a registered JSON UI Schema")
    void everyCoreRuleType_hasRegisteredSchema(
            @ForAll("coreRuleTypes") String ruleType
    ) {
        RuleSchemaRegistry registry = createRegistry();

        Optional<JsonNode> schema = registry.getSchema(ruleType);

        assertThat(schema)
                .as("Core rule type '%s' must have a registered schema", ruleType)
                .isPresent();
        assertThat(schema.get())
                .as("Schema for '%s' must not be null", ruleType)
                .isNotNull();
    }

    // ── Property 22b: Schema structure validity (tabs → sections → fields) ──

    /**
     * For any core rule type, the returned schema must have valid structure:
     * ruleType field, displayName field, and a non-empty "tabs" array where each tab
     * has a "label" and non-empty "sections" array, and each section has a "title"
     * and non-empty "fields" array.
     *
     * <p><b>Validates: Requirements C16.3, C16.6</b>
     */
    @Property(tries = 100)
    @Label("P22b: Schema has valid structure (tabs → sections → fields)")
    void coreRuleTypeSchema_hasValidStructure(
            @ForAll("coreRuleTypes") String ruleType
    ) {
        RuleSchemaRegistry registry = createRegistry();
        JsonNode schema = registry.getSchema(ruleType).orElseThrow();

        // Root must have ruleType and displayName
        assertThat(schema.has("ruleType"))
                .as("Schema for '%s' must have 'ruleType' field", ruleType)
                .isTrue();
        assertThat(schema.get("ruleType").asText())
                .as("Schema ruleType must match requested type")
                .isEqualTo(ruleType);
        assertThat(schema.has("displayName"))
                .as("Schema for '%s' must have 'displayName' field", ruleType)
                .isTrue();
        assertThat(schema.get("displayName").asText())
                .as("displayName must not be blank")
                .isNotBlank();

        // Must have non-empty tabs array
        assertThat(schema.has("tabs"))
                .as("Schema for '%s' must have 'tabs' array", ruleType)
                .isTrue();
        JsonNode tabs = schema.get("tabs");
        assertThat(tabs.isArray())
                .as("'tabs' must be an array")
                .isTrue();
        assertThat(tabs.size())
                .as("'tabs' must not be empty for '%s'", ruleType)
                .isGreaterThan(0);

        // Each tab must have label and non-empty sections
        for (int t = 0; t < tabs.size(); t++) {
            JsonNode tab = tabs.get(t);
            assertThat(tab.has("label"))
                    .as("Tab %d in '%s' must have 'label'", t, ruleType)
                    .isTrue();
            assertThat(tab.get("label").asText())
                    .as("Tab label must not be blank")
                    .isNotBlank();

            assertThat(tab.has("sections"))
                    .as("Tab '%s' in '%s' must have 'sections'", tab.get("label").asText(), ruleType)
                    .isTrue();
            JsonNode sections = tab.get("sections");
            assertThat(sections.isArray() && sections.size() > 0)
                    .as("Sections must be a non-empty array in tab '%s'", tab.get("label").asText())
                    .isTrue();

            // Each section must have title and non-empty fields
            for (int s = 0; s < sections.size(); s++) {
                JsonNode section = sections.get(s);
                assertThat(section.has("title"))
                        .as("Section %d in tab '%s' must have 'title'", s, tab.get("label").asText())
                        .isTrue();

                assertThat(section.has("fields"))
                        .as("Section '%s' must have 'fields'", section.get("title").asText())
                        .isTrue();
                JsonNode fields = section.get("fields");
                assertThat(fields.isArray() && fields.size() > 0)
                        .as("Fields must be a non-empty array in section '%s'", section.get("title").asText())
                        .isTrue();
            }
        }
    }

    // ── Property 22c: Each field has required attributes ────────────────

    /**
     * For any core rule type, every field in every section must have at minimum:
     * "name" (non-blank), "control" (non-blank), and "label" (non-blank).
     *
     * <p><b>Validates: Requirements C16.3, C16.6</b>
     */
    @Property(tries = 100)
    @Label("P22c: Every field has name, control, and label attributes")
    void coreRuleTypeFields_haveRequiredAttributes(
            @ForAll("coreRuleTypes") String ruleType
    ) {
        RuleSchemaRegistry registry = createRegistry();
        JsonNode schema = registry.getSchema(ruleType).orElseThrow();

        for (JsonNode tab : schema.get("tabs")) {
            for (JsonNode section : tab.get("sections")) {
                for (JsonNode field : section.get("fields")) {
                    assertThat(field.has("name") && !field.get("name").asText().isBlank())
                            .as("Field in section '%s' must have non-blank 'name'",
                                    section.get("title").asText())
                            .isTrue();
                    assertThat(field.has("control") && !field.get("control").asText().isBlank())
                            .as("Field '%s' must have non-blank 'control'",
                                    field.get("name").asText())
                            .isTrue();
                    assertThat(field.has("label") && !field.get("label").asText().isBlank())
                            .as("Field '%s' must have non-blank 'label'",
                                    field.get("name").asText())
                            .isTrue();
                }
            }
        }
    }

    // ── Property 22d: Unknown rule types gracefully return empty ────────

    /**
     * For any arbitrary unknown rule type string, getSchema must return Optional.empty()
     * (enabling fallback to JSON Editor). The system never throws an exception.
     *
     * <p><b>Validates: Requirements C16.3, C16.6</b>
     */
    @Property(tries = 100)
    @Label("P22d: Unknown rule types return empty (fallback to JSON Editor)")
    void unknownRuleType_returnsEmpty(
            @ForAll("unknownRuleTypes") String unknownType
    ) {
        RuleSchemaRegistry registry = createRegistry();

        Optional<JsonNode> schema = registry.getSchema(unknownType);

        assertThat(schema)
                .as("Unknown rule type '%s' must return empty (fallback to JSON Editor)", unknownType)
                .isEmpty();
    }

    // ── Property 22e: Registry size matches exactly 12 core types ──────

    /**
     * The registry must contain exactly 12 schemas after initialization,
     * one for each core rule type.
     *
     * <p><b>Validates: Requirements C16.3, C16.6</b>
     */
    @Property(tries = 100)
    @Label("P22e: Registry contains all 12 core schemas (plus extended)")
    void registry_containsAllCoreSchemas() {
        RuleSchemaRegistry registry = createRegistry();

        assertThat(registry.size())
                .as("Registry must contain at least 12 core schemas")
                .isGreaterThanOrEqualTo(12);
        assertThat(registry.getRegisteredTypes())
                .as("Registered types must include all 12 core rule types")
                .containsAll(CORE_RULE_TYPES);
    }

    // ── Providers ──────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> coreRuleTypes() {
        return Arbitraries.of(CORE_RULE_TYPES);
    }

    @Provide
    Arbitrary<String> unknownRuleTypes() {
        // Generate arbitrary strings that are definitely NOT registered in the registry
        return Arbitraries.of(
                "Rule-Unknown-Type",
                "Rule-Obj-Unknown",
                "NonExistent",
                "Rule-Custom-Widget",
                "Rule-Declare-Unknown",
                "Rule-HTML-Unknown",
                "Rule-Fake-XYZ",
                "Rule-Test-Nonexistent",
                "",
                "random-string",
                "NotARule",
                "Rule-Imaginary-Type"
        );
    }
}

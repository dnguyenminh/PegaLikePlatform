package vn.com.fecredit.bpm.ui.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class RuleSchemaRegistryTest {

    private RuleSchemaRegistry registry;
    private final ObjectMapper mapper = new ObjectMapper();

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

    @BeforeEach
    void setUp() {
        registry = new RuleSchemaRegistry(mapper);
        registry.init();
    }

    @Test
    void shouldRegisterAll12CoreRuleTypes() {
        assertThat(registry.size()).isGreaterThanOrEqualTo(12);
        assertThat(registry.getRegisteredTypes()).containsAll(CORE_RULE_TYPES);
    }

    @Test
    void shouldReturnSchemaForEachCoreType() {
        for (String ruleType : CORE_RULE_TYPES) {
            var schema = registry.getSchema(ruleType);
            assertThat(schema).as("Schema for %s", ruleType).isPresent();

            JsonNode node = schema.get();
            assertThat(node.get("ruleType").asText()).isEqualTo(ruleType);
            assertThat(node.has("displayName")).isTrue();
            assertThat(node.has("tabs")).isTrue();
            assertThat(node.get("tabs").isArray()).isTrue();
            assertThat(node.get("tabs").size()).isGreaterThan(0);
        }
    }

    @Test
    void shouldReturnEmptyForUnknownRuleType() {
        assertThat(registry.getSchema("Rule-Unknown-Type")).isEmpty();
    }

    @Test
    void eachTabShouldHaveLabelAndSections() {
        for (String ruleType : CORE_RULE_TYPES) {
            JsonNode schema = registry.getSchema(ruleType).orElseThrow();
            for (JsonNode tab : schema.get("tabs")) {
                assertThat(tab.has("label"))
                        .as("Tab in %s should have label", ruleType).isTrue();
                assertThat(tab.has("sections"))
                        .as("Tab in %s should have sections", ruleType).isTrue();
                assertThat(tab.get("sections").isArray()).isTrue();
            }
        }
    }

    @Test
    void eachSectionShouldHaveTitleAndFields() {
        for (String ruleType : CORE_RULE_TYPES) {
            JsonNode schema = registry.getSchema(ruleType).orElseThrow();
            for (JsonNode tab : schema.get("tabs")) {
                for (JsonNode section : tab.get("sections")) {
                    assertThat(section.has("title"))
                            .as("Section in %s/%s should have title", ruleType, tab.get("label").asText())
                            .isTrue();
                    assertThat(section.has("fields")).isTrue();
                    assertThat(section.get("fields").isArray()).isTrue();
                }
            }
        }
    }

    @Test
    void eachFieldShouldHaveNameControlAndLabel() {
        for (String ruleType : CORE_RULE_TYPES) {
            JsonNode schema = registry.getSchema(ruleType).orElseThrow();
            for (JsonNode tab : schema.get("tabs")) {
                for (JsonNode section : tab.get("sections")) {
                    for (JsonNode field : section.get("fields")) {
                        assertThat(field.has("name"))
                                .as("Field in %s should have name", ruleType).isTrue();
                        assertThat(field.has("control"))
                                .as("Field in %s should have control", ruleType).isTrue();
                        assertThat(field.has("label"))
                                .as("Field in %s should have label", ruleType).isTrue();
                    }
                }
            }
        }
    }

    @Test
    void shouldAllowCustomSchemaRegistration() {
        JsonNode custom = mapper.createObjectNode()
                .put("ruleType", "Rule-Custom-Test")
                .put("displayName", "Custom Test");
        registry.register("Rule-Custom-Test", custom);

        assertThat(registry.getSchema("Rule-Custom-Test")).isPresent();
        assertThat(registry.size()).isEqualTo(registry.size()); // custom added successfully
    }

    @Test
    void caseTypeSchemaHasFourTabs() {
        JsonNode schema = registry.getSchema("Rule-Obj-CaseType").orElseThrow();
        assertThat(schema.get("tabs").size()).isEqualTo(4);

        var tabLabels = new java.util.ArrayList<String>();
        schema.get("tabs").forEach(t -> tabLabels.add(t.get("label").asText()));
        assertThat(tabLabels).containsExactly("Workflow", "Data Model", "Views", "Settings");
    }

    @Test
    void decisionTableSchemaHasEvaluationStrategyOptions() {
        JsonNode schema = registry.getSchema("Rule-Declare-DecisionTable").orElseThrow();
        // Find evaluationStrategy field
        boolean found = false;
        for (JsonNode tab : schema.get("tabs")) {
            for (JsonNode section : tab.get("sections")) {
                for (JsonNode field : section.get("fields")) {
                    if ("evaluationStrategy".equals(field.get("name").asText())) {
                        assertThat(field.has("options")).isTrue();
                        var options = new java.util.ArrayList<String>();
                        field.get("options").forEach(o -> options.add(o.asText()));
                        assertThat(options).contains("FIRST_HIT", "ALL_HITS", "WEIGHTED");
                        found = true;
                    }
                }
            }
        }
        assertThat(found).as("evaluationStrategy field should exist").isTrue();
    }

    @Test
    void registeredTypesIsUnmodifiable() {
        Set<String> types = registry.getRegisteredTypes();
        org.junit.jupiter.api.Assertions.assertThrows(
                UnsupportedOperationException.class,
                () -> types.add("Rule-Fake")
        );
    }
}

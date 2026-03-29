package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class RuleContentValidatorTest {

    private final RuleContentValidator validator = new RuleContentValidator();
    private final ObjectMapper mapper = new ObjectMapper();

    @Test
    @DisplayName("should accept valid Flow content with required fields")
    void acceptsValidFlowContent() {
        ObjectNode content = mapper.createObjectNode();
        content.putArray("shapes");
        content.putArray("connectors");

        List<String> errors = validator.validate("Rule-Obj-Flow", content);
        assertThat(errors).isEmpty();
    }

    @Test
    @DisplayName("should reject Flow content missing required fields")
    void rejectsFlowMissingFields() {
        ObjectNode content = mapper.createObjectNode();
        content.put("description", "test");

        List<String> errors = validator.validate("Rule-Obj-Flow", content);
        assertThat(errors).hasSize(2);
        assertThat(errors).anyMatch(e -> e.contains("shapes"));
        assertThat(errors).anyMatch(e -> e.contains("connectors"));
    }

    @Test
    @DisplayName("should reject null content")
    void rejectsNullContent() {
        List<String> errors = validator.validate("Rule-Obj-Flow", null);
        assertThat(errors).hasSize(1).first().asString().contains("null");
    }

    @Test
    @DisplayName("should reject non-object content")
    void rejectsNonObjectContent() {
        JsonNode arrayNode = mapper.createArrayNode();
        List<String> errors = validator.validate("Rule-Obj-Flow", arrayNode);
        assertThat(errors).hasSize(1).first().asString().contains("JSON object");
    }

    @Test
    @DisplayName("should accept any content for unknown rule type")
    void acceptsUnknownRuleType() {
        ObjectNode content = mapper.createObjectNode().put("anything", "goes");
        List<String> errors = validator.validate("Rule-Custom-Unknown", content);
        assertThat(errors).isEmpty();
    }

    @Test
    @DisplayName("should validate DecisionTable required fields")
    void validatesDecisionTable() {
        ObjectNode content = mapper.createObjectNode();
        content.put("evaluationStrategy", "FIRST_HIT");
        content.putArray("conditions");
        content.putArray("rows");

        List<String> errors = validator.validate("Rule-Declare-DecisionTable", content);
        assertThat(errors).isEmpty();
    }

    @Test
    @DisplayName("should validate CaseType required fields")
    void validatesCaseType() {
        ObjectNode content = mapper.createObjectNode();
        // missing "name" and "stages"
        List<String> errors = validator.validate("Rule-Obj-CaseType", content);
        assertThat(errors).hasSize(2);
    }

    @Test
    @DisplayName("hasSchema returns true for known types")
    void hasSchemaForKnownTypes() {
        assertThat(validator.hasSchema("Rule-Obj-Flow")).isTrue();
        assertThat(validator.hasSchema("Rule-HTML-Section")).isTrue();
        assertThat(validator.hasSchema("Rule-Custom-Unknown")).isFalse();
    }

    @Test
    @DisplayName("registeredRuleTypes returns all known types")
    void registeredRuleTypes() {
        assertThat(validator.registeredRuleTypes()).contains(
                "Rule-Obj-Flow", "Rule-HTML-Section", "Rule-Declare-DecisionTable",
                "Rule-Obj-CaseType", "Rule-Connect-REST");
    }
}

package vn.com.fecredit.bpm.agentic.domain;

import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.List;

import static org.assertj.core.api.Assertions.*;

class BlueprintDomainTest {

    @Test
    void blueprintRequest_requiresDescription() {
        assertThatThrownBy(() -> new BlueprintRequest(null, null, null, null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("description");
        assertThatThrownBy(() -> new BlueprintRequest("  ", null, null, null))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    void blueprintRequest_defaultsProviderAndLanguage() {
        var req = new BlueprintRequest("test description", null, null, null);
        assertThat(req.llmProvider()).isEqualTo(LLMProvider.OPENAI);
        assertThat(req.language()).isEqualTo("en");
    }

    @Test
    void generatedCaseType_requiresName() {
        assertThatThrownBy(() -> new GeneratedCaseType(null, null, null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("name");
    }

    @Test
    void generatedCaseType_defaultsStages() {
        var ct = new GeneratedCaseType("Test", "desc", null);
        assertThat(ct.stages()).isEmpty();
    }

    @Test
    void generatedDataModel_requiresClassName() {
        assertThatThrownBy(() -> new GeneratedDataModel(null, null, null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("className");
    }

    @Test
    void generatedDataModel_propertyDefaultsDataType() {
        var prop = new GeneratedDataModel.Property("field1", null, false, null);
        assertThat(prop.dataType()).isEqualTo("TEXT");
    }

    @Test
    void generatedUISection_requiresName() {
        assertThatThrownBy(() -> new GeneratedUISection(null, null, null, null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("name");
    }

    @Test
    void generatedUISection_fieldReferenceDefaults() {
        var field = new GeneratedUISection.FieldReference("myProp", null, null, false, false);
        assertThat(field.controlType()).isEqualTo("TEXT_INPUT");
        assertThat(field.label()).isEqualTo("myProp");
    }

    @Test
    void generatedDecisionRule_requiresName() {
        assertThatThrownBy(() -> new GeneratedDecisionRule(null, null, null, null, null, null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("name");
    }

    @Test
    void generatedDecisionRule_defaultsRuleType() {
        var rule = new GeneratedDecisionRule("TestRule", null, null, null, null, null);
        assertThat(rule.ruleType()).isEqualTo("DECISION_TABLE");
        assertThat(rule.conditions()).isEmpty();
    }

    @Test
    void blueprintResponse_requiresDescription() {
        assertThatThrownBy(() -> new BlueprintResponse(
                null, null, null, null, null, null, null, null, 0, null
        )).isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("description");
    }

    @Test
    void blueprintResponse_defaultsStatusAndTimestamp() {
        var resp = new BlueprintResponse(
                "test", null, null, null, null, null, null, null, 0, null
        );
        assertThat(resp.status()).isEqualTo("GENERATED");
        assertThat(resp.generatedAt()).isNotNull();
        assertThat(resp.uiSections()).isEmpty();
        assertThat(resp.decisionRules()).isEmpty();
    }
}

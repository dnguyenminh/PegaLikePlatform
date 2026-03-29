package vn.com.fecredit.bpm.agentic.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.agentic.domain.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.*;

class BlueprintServiceImplTest {

    private BlueprintServiceImpl service;
    private LLMClientRegistry registry;

    @BeforeEach
    void setUp() {
        // StubLLMClient is used by default when no real client is registered
        registry = new LLMClientRegistry(java.util.List.of());
        service = new BlueprintServiceImpl(registry, new ObjectMapper());
    }

    @Test
    void generate_withLoanDescription_returnsBlueprintWithLoanFields() {
        BlueprintRequest request = new BlueprintRequest(
                "Create a personal loan application process",
                LLMProvider.OPENAI, null, "en"
        );

        BlueprintResponse response = service.generate(request);

        assertThat(response).isNotNull();
        assertThat(response.status()).isEqualTo("GENERATED");
        assertThat(response.caseType()).isNotNull();
        assertThat(response.caseType().name()).isEqualTo("LoanApplication");
        assertThat(response.caseType().stages()).isNotEmpty();
        assertThat(response.dataModel()).isNotNull();
        assertThat(response.dataModel().className()).isEqualTo("Work-LoanApplication");
        // Loan-specific fields should be present
        assertThat(response.dataModel().properties())
                .extracting(GeneratedDataModel.Property::name)
                .contains("loanAmount", "applicantName");
        assertThat(response.uiSections()).isNotEmpty();
        assertThat(response.decisionRules()).isNotEmpty();
        assertThat(response.llmProvider()).isEqualTo(LLMProvider.OPENAI);
        assertThat(response.generatedAt()).isNotNull();
    }

    @Test
    void generate_withOnboardingDescription_returnsOnboardingCaseType() {
        BlueprintRequest request = new BlueprintRequest(
                "Employee onboarding process with document collection",
                LLMProvider.ANTHROPIC, "claude-3-sonnet", "en"
        );

        BlueprintResponse response = service.generate(request);

        assertThat(response.caseType().name()).isEqualTo("Onboarding");
        assertThat(response.dataModel().className()).isEqualTo("Work-Onboarding");
        assertThat(response.llmProvider()).isEqualTo(LLMProvider.ANTHROPIC);
        assertThat(response.modelName()).isEqualTo("claude-3-sonnet");
    }

    @Test
    void generate_withGenericDescription_returnsDefaultCaseType() {
        BlueprintRequest request = new BlueprintRequest(
                "A simple workflow", null, null, null
        );

        BlueprintResponse response = service.generate(request);

        assertThat(response).isNotNull();
        assertThat(response.status()).isEqualTo("GENERATED");
        assertThat(response.caseType()).isNotNull();
        assertThat(response.caseType().stages()).hasSizeGreaterThanOrEqualTo(2);
        assertThat(response.dataModel()).isNotNull();
        assertThat(response.uiSections()).isNotEmpty();
    }

    @Test
    void generate_caseTypeHasStandardLifecycleStages() {
        BlueprintRequest request = new BlueprintRequest(
                "Loan application process", null, null, null
        );

        BlueprintResponse response = service.generate(request);

        var stageNames = response.caseType().stages().stream()
                .map(GeneratedCaseType.Stage::name)
                .toList();
        assertThat(stageNames).containsExactly("Submission", "Review", "Decision", "Completion");
    }

    @Test
    void generate_uiSectionsContainFieldReferences() {
        BlueprintRequest request = new BlueprintRequest(
                "Customer complaint resolution", null, null, null
        );

        BlueprintResponse response = service.generate(request);

        assertThat(response.uiSections()).hasSizeGreaterThanOrEqualTo(2);
        var submissionForm = response.uiSections().getFirst();
        assertThat(submissionForm.name()).isEqualTo("SubmissionForm");
        assertThat(submissionForm.fields()).isNotEmpty();
        assertThat(submissionForm.fields())
                .extracting(GeneratedUISection.FieldReference::propertyName)
                .contains("applicantName");
    }

    @Test
    void generate_decisionRulesHaveConditions() {
        BlueprintRequest request = new BlueprintRequest(
                "Invoice processing workflow", null, null, null
        );

        BlueprintResponse response = service.generate(request);

        assertThat(response.decisionRules()).isNotEmpty();
        var rule = response.decisionRules().getFirst();
        assertThat(rule.ruleType()).isEqualTo("DECISION_TABLE");
        assertThat(rule.evaluationStrategy()).isEqualTo("FIRST_HIT");
        assertThat(rule.conditions()).isNotEmpty();
        assertThat(rule.defaultResult()).isNotNull();
    }

    @Test
    void generate_withVietnameseDescription_returnsBlueprint() {
        BlueprintRequest request = new BlueprintRequest(
                "Quy trình xử lý đơn vay tiêu dùng cho khách hàng cá nhân",
                LLMProvider.GOOGLE, null, "vi"
        );

        BlueprintResponse response = service.generate(request);

        assertThat(response).isNotNull();
        assertThat(response.status()).isEqualTo("GENERATED");
        assertThat(response.caseType().name()).isEqualTo("LoanApplication");
        // Vietnamese loan description should include customer fields
        assertThat(response.dataModel().properties())
                .extracting(GeneratedDataModel.Property::name)
                .contains("customerEmail", "customerPhone");
    }
}

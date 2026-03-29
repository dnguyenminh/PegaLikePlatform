package vn.com.fecredit.bpm.agentic.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.agentic.domain.GeneratedCaseType.Stage;
import vn.com.fecredit.bpm.agentic.domain.GeneratedCaseType.Step;
import vn.com.fecredit.bpm.agentic.domain.GeneratedDataModel.Property;
import vn.com.fecredit.bpm.agentic.domain.GeneratedDecisionRule.Condition;
import vn.com.fecredit.bpm.agentic.domain.GeneratedUISection.FieldReference;
import vn.com.fecredit.bpm.agentic.service.BlueprintService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(BlueprintController.class)
class BlueprintControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private BlueprintService blueprintService;

    @Test
    void postBlueprint_returnsOkWithGeneratedBlueprint() throws Exception {
        BlueprintResponse response = new BlueprintResponse(
                "Loan application process",
                new GeneratedCaseType("LoanApplication", "Loan case type", List.of(
                        new Stage("Submission", "AUTO", List.of(
                                new GeneratedCaseType.Process("Collect Info", List.of(
                                        new Step("Enter Details", "COLLECT_INFORMATION")
                                ))
                        ))
                )),
                new GeneratedDataModel("Work-LoanApplication", "Loan data model", List.of(
                        new Property("applicantName", "TEXT", true, null),
                        new Property("loanAmount", "DECIMAL", true, null)
                )),
                List.of(new GeneratedUISection("SubmissionForm", "Main form", "TWO_COLUMN", List.of(
                        new FieldReference("applicantName", "Applicant Name", "TEXT_INPUT", true, false)
                ))),
                List.of(new GeneratedDecisionRule("DetermineOutcome", "Outcome rule",
                        "DECISION_TABLE", "FIRST_HIT",
                        List.of(new Condition("priority", "EQUALS", "High", "AutoApprove")),
                        "ManualReview"
                )),
                "GENERATED", LLMProvider.OPENAI, "gpt-4o", 150,
                Instant.parse("2025-01-15T10:00:00Z")
        );

        when(blueprintService.generate(any(BlueprintRequest.class))).thenReturn(response);

        BlueprintRequest request = new BlueprintRequest(
                "Loan application process", LLMProvider.OPENAI, null, "en"
        );

        mockMvc.perform(post("/api/v1/ai/blueprint")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("GENERATED"))
                .andExpect(jsonPath("$.caseType.name").value("LoanApplication"))
                .andExpect(jsonPath("$.caseType.stages").isArray())
                .andExpect(jsonPath("$.caseType.stages[0].name").value("Submission"))
                .andExpect(jsonPath("$.dataModel.className").value("Work-LoanApplication"))
                .andExpect(jsonPath("$.dataModel.properties").isArray())
                .andExpect(jsonPath("$.uiSections").isArray())
                .andExpect(jsonPath("$.uiSections[0].name").value("SubmissionForm"))
                .andExpect(jsonPath("$.decisionRules").isArray())
                .andExpect(jsonPath("$.decisionRules[0].name").value("DetermineOutcome"))
                .andExpect(jsonPath("$.llmProvider").value("OPENAI"))
                .andExpect(jsonPath("$.tokensUsed").value(150));
    }
}

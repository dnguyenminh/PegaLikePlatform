package vn.com.fecredit.bpm.core.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.service.RuleManagementService;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.hamcrest.Matchers.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(RuleController.class)
@Import(RuleControllerTest.TestExceptionHandler.class)
class RuleControllerTest {

    @RestControllerAdvice
    static class TestExceptionHandler {
        @ExceptionHandler(RuleValidationException.class)
        ProblemDetail handleValidation(RuleValidationException ex) {
            return ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, ex.getMessage());
        }

        @ExceptionHandler(RuleNotFoundException.class)
        ProblemDetail handleNotFound(RuleNotFoundException ex) {
            return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        }
    }

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private RuleManagementService ruleManagementService;

    private Rule sampleRule;
    private UUID ruleId;
    private JsonNode sampleContent;

    @BeforeEach
    void setUp() {
        ruleId = UUID.randomUUID();
        sampleContent = objectMapper.createObjectNode()
                .put("serviceURL", "https://api.example.com")
                .put("method", "GET");

        sampleRule = Rule.builder()
                .id(ruleId)
                .ruleType("Rule-Connect-REST")
                .name("GetCustomer")
                .appliesTo("Work-Loan")
                .version("01.01.01")
                .status(RuleStatus.DRAFT)
                .content(sampleContent)
                .tenantId(UUID.randomUUID())
                .createdBy("system")
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }

    @Nested
    @DisplayName("GET /api/v1/rules")
    class SearchRules {

        @Test
        @DisplayName("returns paginated results with default pagination")
        void searchRules_defaultPagination() throws Exception {
            var page = new PageImpl<>(List.of(sampleRule));
            when(ruleManagementService.searchRules(any(), any(), any(), any(Pageable.class)))
                    .thenReturn(page);

            mockMvc.perform(get("/api/v1/rules"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.content", hasSize(1)))
                    .andExpect(jsonPath("$.content[0].id").value(ruleId.toString()))
                    .andExpect(jsonPath("$.content[0].ruleType").value("Rule-Connect-REST"))
                    .andExpect(jsonPath("$.content[0].name").value("GetCustomer"))
                    .andExpect(jsonPath("$.content[0].appliesTo").value("Work-Loan"))
                    .andExpect(jsonPath("$.content[0].version").value("01.01.01"))
                    .andExpect(jsonPath("$.content[0].status").value("DRAFT"));
        }

        @Test
        @DisplayName("filters by ruleType")
        void searchRules_filterByRuleType() throws Exception {
            var page = new PageImpl<>(List.of(sampleRule));
            when(ruleManagementService.searchRules(eq("Rule-Connect-REST"), any(), any(), any(Pageable.class)))
                    .thenReturn(page);

            mockMvc.perform(get("/api/v1/rules")
                            .param("ruleType", "Rule-Connect-REST"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.content", hasSize(1)));

            verify(ruleManagementService).searchRules(eq("Rule-Connect-REST"), isNull(), isNull(), any(Pageable.class));
        }

        @Test
        @DisplayName("filters by appliesTo")
        void searchRules_filterByAppliesTo() throws Exception {
            var page = new PageImpl<>(List.of(sampleRule));
            when(ruleManagementService.searchRules(any(), eq("Work-Loan"), any(), any(Pageable.class)))
                    .thenReturn(page);

            mockMvc.perform(get("/api/v1/rules")
                            .param("appliesTo", "Work-Loan"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.content", hasSize(1)));

            verify(ruleManagementService).searchRules(isNull(), eq("Work-Loan"), isNull(), any(Pageable.class));
        }

        @Test
        @DisplayName("returns empty page when no results")
        void searchRules_empty() throws Exception {
            var page = new PageImpl<Rule>(List.of());
            when(ruleManagementService.searchRules(any(), any(), any(), any(Pageable.class)))
                    .thenReturn(page);

            mockMvc.perform(get("/api/v1/rules"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.content", hasSize(0)))
                    .andExpect(jsonPath("$.totalElements").value(0));
        }

        @Test
        @DisplayName("supports custom pagination parameters")
        void searchRules_customPagination() throws Exception {
            var page = new PageImpl<>(List.of(sampleRule));
            when(ruleManagementService.searchRules(any(), any(), any(), any(Pageable.class)))
                    .thenReturn(page);

            mockMvc.perform(get("/api/v1/rules")
                            .param("page", "1")
                            .param("size", "5")
                            .param("sort", "createdAt,desc"))
                    .andExpect(status().isOk());
        }
    }

    @Nested
    @DisplayName("POST /api/v1/rules")
    class CreateRule {

        @Test
        @DisplayName("creates rule and returns 201")
        void createRule_success() throws Exception {
            when(ruleManagementService.createRule(
                    eq("Rule-Connect-REST"), eq("GetCustomer"), eq("Work-Loan"),
                    any(JsonNode.class), any(), eq("system")))
                    .thenReturn(sampleRule);

            var request = new CreateRuleRequest(
                    "Rule-Connect-REST", "GetCustomer", "Work-Loan",
                    sampleContent, UUID.randomUUID());

            mockMvc.perform(post("/api/v1/rules")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.id").value(ruleId.toString()))
                    .andExpect(jsonPath("$.ruleType").value("Rule-Connect-REST"))
                    .andExpect(jsonPath("$.name").value("GetCustomer"))
                    .andExpect(jsonPath("$.version").value("01.01.01"))
                    .andExpect(jsonPath("$.status").value("DRAFT"));
        }

        @Test
        @DisplayName("returns 400 when validation fails")
        void createRule_validationError() throws Exception {
            when(ruleManagementService.createRule(any(), any(), any(), any(), any(), any()))
                    .thenThrow(new RuleValidationException(List.of(
                            "Missing required field 'serviceURL' for rule type 'Rule-Connect-REST'")));

            var request = new CreateRuleRequest(
                    "Rule-Connect-REST", "GetCustomer", "Work-Loan",
                    objectMapper.createObjectNode(), null);

            mockMvc.perform(post("/api/v1/rules")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("returns 400 when ruleType is blank")
        void createRule_blankRuleType() throws Exception {
            ObjectNode body = objectMapper.createObjectNode();
            body.put("ruleType", "");
            body.put("name", "Test");
            body.put("appliesTo", "Work-Loan");
            body.set("content", objectMapper.createObjectNode());

            mockMvc.perform(post("/api/v1/rules")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(body)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Nested
    @DisplayName("GET /api/v1/rules/{id}")
    class GetRuleById {

        @Test
        @DisplayName("returns rule when found")
        void getRule_found() throws Exception {
            when(ruleManagementService.getRule(ruleId)).thenReturn(sampleRule);

            mockMvc.perform(get("/api/v1/rules/{id}", ruleId))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.id").value(ruleId.toString()))
                    .andExpect(jsonPath("$.ruleType").value("Rule-Connect-REST"))
                    .andExpect(jsonPath("$.name").value("GetCustomer"))
                    .andExpect(jsonPath("$.appliesTo").value("Work-Loan"))
                    .andExpect(jsonPath("$.content.serviceURL").value("https://api.example.com"));
        }

        @Test
        @DisplayName("returns 404 when rule not found")
        void getRule_notFound() throws Exception {
            var missingId = UUID.randomUUID();
            when(ruleManagementService.getRule(missingId))
                    .thenThrow(new RuleNotFoundException(missingId));

            mockMvc.perform(get("/api/v1/rules/{id}", missingId))
                    .andExpect(status().isNotFound());
        }
    }

    @Nested
    @DisplayName("PUT /api/v1/rules/{id}")
    class UpdateRule {

        @Test
        @DisplayName("updates rule and returns new version")
        void updateRule_success() throws Exception {
            var newContent = objectMapper.createObjectNode()
                    .put("serviceURL", "https://api.v2.example.com")
                    .put("method", "POST");

            var updatedRule = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType("Rule-Connect-REST")
                    .name("GetCustomer")
                    .appliesTo("Work-Loan")
                    .version("01.01.02")
                    .status(RuleStatus.DRAFT)
                    .content(newContent)
                    .tenantId(sampleRule.getTenantId())
                    .createdBy("system")
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            when(ruleManagementService.updateRule(eq(ruleId), any(JsonNode.class), eq("system")))
                    .thenReturn(updatedRule);

            var request = new UpdateRuleRequest(newContent);

            mockMvc.perform(put("/api/v1/rules/{id}", ruleId)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.version").value("01.01.02"))
                    .andExpect(jsonPath("$.content.serviceURL").value("https://api.v2.example.com"));
        }

        @Test
        @DisplayName("returns 404 when updating non-existent rule")
        void updateRule_notFound() throws Exception {
            var missingId = UUID.randomUUID();
            when(ruleManagementService.updateRule(eq(missingId), any(JsonNode.class), any()))
                    .thenThrow(new RuleNotFoundException(missingId));

            var request = new UpdateRuleRequest(objectMapper.createObjectNode());

            mockMvc.perform(put("/api/v1/rules/{id}", missingId)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isNotFound());
        }

        @Test
        @DisplayName("returns 400 when content validation fails on update")
        void updateRule_validationError() throws Exception {
            when(ruleManagementService.updateRule(eq(ruleId), any(JsonNode.class), any()))
                    .thenThrow(new RuleValidationException(List.of("Invalid content")));

            var request = new UpdateRuleRequest(objectMapper.createObjectNode());

            mockMvc.perform(put("/api/v1/rules/{id}", ruleId)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }
}

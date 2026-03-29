package vn.com.fecredit.bpm.decision.api;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import vn.com.fecredit.bpm.decision.service.DecisionService;

import java.util.Map;

import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(DecisionController.class)
@DisplayName("DecisionController — REST API Tests")
class DecisionControllerTest {

    @Autowired
    MockMvc mockMvc;

    @Autowired
    ObjectMapper objectMapper;

    @MockitoBean
    DecisionService decisionService;

    // ─── POST /api/v1/decisions/table/{name}/evaluate ───────

    @Nested
    @DisplayName("POST /api/v1/decisions/table/{name}/evaluate")
    class EvaluateDecisionTableTests {

        @Test
        @DisplayName("evaluates decision table and returns result")
        void evaluateDecisionTable_returnsResult() throws Exception {
            var inputs = Map.<String, Object>of("creditScore", 750, "income", 50000);

            when(decisionService.evaluateDecisionTable(
                    eq("LoanEligibility"), eq("Work-Loan"), eq(inputs)))
                    .thenReturn("Approved");

            mockMvc.perform(post("/api/v1/decisions/table/LoanEligibility/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                        "className": "Work-Loan",
                                        "inputs": {"creditScore": 750, "income": 50000}
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").value("Approved"));
        }

        @Test
        @DisplayName("returns 404 when decision table not found")
        void evaluateDecisionTable_notFound_returns404() throws Exception {
            when(decisionService.evaluateDecisionTable(
                    eq("NonExistent"), eq("Work-Loan"), eq(Map.of())))
                    .thenThrow(new IllegalArgumentException("Decision table not found: NonExistent"));

            mockMvc.perform(post("/api/v1/decisions/table/NonExistent/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"className": "Work-Loan", "inputs": {}}
                                    """))
                    .andExpect(status().isNotFound())
                    .andExpect(jsonPath("$.error").value("DECISION_NOT_FOUND"))
                    .andExpect(jsonPath("$.message").value("Decision table not found: NonExistent"));
        }

        @Test
        @DisplayName("returns 409 on illegal state")
        void evaluateDecisionTable_illegalState_returns409() throws Exception {
            when(decisionService.evaluateDecisionTable(
                    eq("LockedTable"), eq("Work-Loan"), eq(Map.of())))
                    .thenThrow(new IllegalStateException("Rule is locked"));

            mockMvc.perform(post("/api/v1/decisions/table/LockedTable/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"className": "Work-Loan", "inputs": {}}
                                    """))
                    .andExpect(status().isConflict())
                    .andExpect(jsonPath("$.error").value("DECISION_STATE_ERROR"))
                    .andExpect(jsonPath("$.message").value("Rule is locked"));
        }
    }

    // ─── POST /api/v1/decisions/when/{name}/evaluate ────────

    @Nested
    @DisplayName("POST /api/v1/decisions/when/{name}/evaluate")
    class EvaluateWhenRuleTests {

        @Test
        @DisplayName("evaluates when rule and returns true")
        void evaluateWhenRule_returnsTrue() throws Exception {
            var context = Map.<String, Object>of("age", 25, "status", "Active");

            when(decisionService.evaluateWhenRule(
                    eq("IsEligible"), eq("Work-Loan"), eq(context)))
                    .thenReturn(true);

            mockMvc.perform(post("/api/v1/decisions/when/IsEligible/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                        "className": "Work-Loan",
                                        "context": {"age": 25, "status": "Active"}
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").value(true));
        }

        @Test
        @DisplayName("evaluates when rule and returns false")
        void evaluateWhenRule_returnsFalse() throws Exception {
            var context = Map.<String, Object>of("age", 17);

            when(decisionService.evaluateWhenRule(
                    eq("IsEligible"), eq("Work-Loan"), eq(context)))
                    .thenReturn(false);

            mockMvc.perform(post("/api/v1/decisions/when/IsEligible/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                        "className": "Work-Loan",
                                        "context": {"age": 17}
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").value(false));
        }

        @Test
        @DisplayName("returns 404 when when rule not found")
        void evaluateWhenRule_notFound_returns404() throws Exception {
            when(decisionService.evaluateWhenRule(
                    eq("Unknown"), eq("Work-Loan"), eq(Map.of())))
                    .thenThrow(new IllegalArgumentException("When rule not found: Unknown"));

            mockMvc.perform(post("/api/v1/decisions/when/Unknown/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"className": "Work-Loan", "context": {}}
                                    """))
                    .andExpect(status().isNotFound())
                    .andExpect(jsonPath("$.error").value("DECISION_NOT_FOUND"));
        }
    }

    // ─── POST /api/v1/decisions/expression/{name}/evaluate ──

    @Nested
    @DisplayName("POST /api/v1/decisions/expression/{name}/evaluate")
    class EvaluateExpressionTests {

        @Test
        @DisplayName("evaluates expression and returns computed value")
        void evaluateExpression_returnsResult() throws Exception {
            var context = Map.<String, Object>of("principal", 100000, "rate", 0.05);

            when(decisionService.evaluateExpression(
                    eq("MonthlyPayment"), eq("Work-Loan"), eq(context)))
                    .thenReturn(5000.0);

            mockMvc.perform(post("/api/v1/decisions/expression/MonthlyPayment/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                        "className": "Work-Loan",
                                        "context": {"principal": 100000, "rate": 0.05}
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").value(5000.0));
        }

        @Test
        @DisplayName("returns 404 when expression not found")
        void evaluateExpression_notFound_returns404() throws Exception {
            when(decisionService.evaluateExpression(
                    eq("Missing"), eq("Work-Loan"), eq(Map.of())))
                    .thenThrow(new IllegalArgumentException("Expression not found: Missing"));

            mockMvc.perform(post("/api/v1/decisions/expression/Missing/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"className": "Work-Loan", "context": {}}
                                    """))
                    .andExpect(status().isNotFound())
                    .andExpect(jsonPath("$.error").value("DECISION_NOT_FOUND"));
        }
    }

    // ─── POST /api/v1/decisions/mapvalue/{name}/evaluate ────

    @Nested
    @DisplayName("POST /api/v1/decisions/mapvalue/{name}/evaluate")
    class EvaluateMapValueTests {

        @Test
        @DisplayName("evaluates 2D map value and returns result")
        void evaluateMapValue_2D_returnsResult() throws Exception {
            when(decisionService.evaluateMapValue(
                    eq("InterestRates"), eq("Work-Loan"), eq("Gold"), eq("5Year")))
                    .thenReturn(4.5);

            mockMvc.perform(post("/api/v1/decisions/mapvalue/InterestRates/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                        "className": "Work-Loan",
                                        "rowKey": "Gold",
                                        "colKey": "5Year"
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").value(4.5));
        }

        @Test
        @DisplayName("evaluates 1D map value with null colKey")
        void evaluateMapValue_1D_returnsResult() throws Exception {
            when(decisionService.evaluateMapValue(
                    eq("TierLookup"), eq("Work-Loan"), eq("Premium"), eq(null)))
                    .thenReturn("Tier-1");

            mockMvc.perform(post("/api/v1/decisions/mapvalue/TierLookup/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                        "className": "Work-Loan",
                                        "rowKey": "Premium",
                                        "colKey": null
                                    }
                                    """))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").value("Tier-1"));
        }

        @Test
        @DisplayName("returns 404 when map value not found")
        void evaluateMapValue_notFound_returns404() throws Exception {
            when(decisionService.evaluateMapValue(
                    eq("Unknown"), eq("Work-Loan"), eq("key"), eq(null)))
                    .thenThrow(new IllegalArgumentException("MapValue not found: Unknown"));

            mockMvc.perform(post("/api/v1/decisions/mapvalue/Unknown/evaluate")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"className": "Work-Loan", "rowKey": "key", "colKey": null}
                                    """))
                    .andExpect(status().isNotFound())
                    .andExpect(jsonPath("$.error").value("DECISION_NOT_FOUND"));
        }
    }
}

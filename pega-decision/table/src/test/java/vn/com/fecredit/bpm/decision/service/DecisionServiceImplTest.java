package vn.com.fecredit.bpm.decision.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.decision.domain.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DecisionServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private DecisionServiceImpl service;

    @BeforeEach
    void setUp() {
        service = new DecisionServiceImpl(ruleRepository, objectMapper);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Decision Table Tests
    // ──────────────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("evaluateDecisionTable")
    class DecisionTableTests {

        @Test
        @DisplayName("FIRST_HIT returns first matching row result")
        void firstHit_returnsFirstMatch() {
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new DecisionTableContent.ConditionColumn("c1", "Amount", "greaterThan", "Amount")),
                    List.of(new DecisionTableContent.ResultColumn("r1", "Risk", "String", "Risk")),
                    List.of(
                            new DecisionTableContent.DecisionRow("row1", 1,
                                    Map.of("c1", "5000"), Map.of("r1", "Low"), null, true),
                            new DecisionTableContent.DecisionRow("row2", 2,
                                    Map.of("c1", "1000"), Map.of("r1", "Medium"), null, true)
                    ),
                    null, "SINGLE_VALUE"
            );
            stubRule("AutoApproval", "Work-Loan", "Rule-Declare-DecisionTable", content);

            Object result = service.evaluateDecisionTable("AutoApproval", "Work-Loan",
                    Map.of("Amount", 6000));

            // 6000 > 5000 → first row matches → "Low"
            assertThat(result).isEqualTo("Low");
        }

        @Test
        @DisplayName("FIRST_HIT returns default when no match")
        void firstHit_returnsDefault() {
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new DecisionTableContent.ConditionColumn("c1", "Amount", "greaterThan", "Amount")),
                    List.of(new DecisionTableContent.ResultColumn("r1", "Risk", "String", "Risk")),
                    List.of(
                            new DecisionTableContent.DecisionRow("row1", 1,
                                    Map.of("c1", "99999"), Map.of("r1", "VeryHigh"), null, true)
                    ),
                    new DecisionTableContent.DecisionRow("default", 99,
                            Map.of(), Map.of("r1", "Unknown"), null, true),
                    "SINGLE_VALUE"
            );
            stubRule("AutoApproval", "Work-Loan", "Rule-Declare-DecisionTable", content);

            Object result = service.evaluateDecisionTable("AutoApproval", "Work-Loan",
                    Map.of("Amount", 100));

            assertThat(result).isEqualTo("Unknown");
        }

        @Test
        @DisplayName("ALL_HITS returns all matching rows")
        void allHits_returnsAllMatches() {
            var content = new DecisionTableContent(
                    EvaluationStrategy.ALL_HITS,
                    List.of(new DecisionTableContent.ConditionColumn("c1", "Score", "greaterThan", "Score")),
                    List.of(new DecisionTableContent.ResultColumn("r1", "Action", "String", "Action")),
                    List.of(
                            new DecisionTableContent.DecisionRow("row1", 1,
                                    Map.of("c1", "50"), Map.of("r1", "Notify"), null, true),
                            new DecisionTableContent.DecisionRow("row2", 2,
                                    Map.of("c1", "70"), Map.of("r1", "Escalate"), null, true),
                            new DecisionTableContent.DecisionRow("row3", 3,
                                    Map.of("c1", "90"), Map.of("r1", "AutoReject"), null, true)
                    ),
                    null, "SINGLE_VALUE"
            );
            stubRule("ScoreActions", "Work-Loan", "Rule-Declare-DecisionTable", content);

            Object result = service.evaluateDecisionTable("ScoreActions", "Work-Loan",
                    Map.of("Score", 80));

            assertThat(result).isInstanceOf(List.class);
            @SuppressWarnings("unchecked")
            List<Object> results = (List<Object>) result;
            assertThat(results).containsExactly("Notify", "Escalate");
        }

        @Test
        @DisplayName("WEIGHTED returns weighted average of matching rows")
        void weighted_returnsWeightedResult() {
            var content = new DecisionTableContent(
                    EvaluationStrategy.WEIGHTED,
                    List.of(new DecisionTableContent.ConditionColumn("c1", "Type", "equals", "Type")),
                    List.of(new DecisionTableContent.ResultColumn("r1", "Score", "Number", "Score")),
                    List.of(
                            new DecisionTableContent.DecisionRow("row1", 1,
                                    Map.of("c1", "A"), Map.of("r1", 80), new BigDecimal("2"), true),
                            new DecisionTableContent.DecisionRow("row2", 2,
                                    Map.of("c1", "A"), Map.of("r1", 60), new BigDecimal("3"), true)
                    ),
                    null, "SINGLE_VALUE"
            );
            stubRule("WeightedScore", "Work-Loan", "Rule-Declare-DecisionTable", content);

            Object result = service.evaluateDecisionTable("WeightedScore", "Work-Loan",
                    Map.of("Type", "A"));

            assertThat(result).isInstanceOf(Map.class);
            @SuppressWarnings("unchecked")
            Map<String, Object> map = (Map<String, Object>) result;
            // (80*2 + 60*3) / (2+3) = (160+180)/5 = 68
            assertThat(map.get("r1")).isEqualTo(new BigDecimal("68.0000"));
        }

        @Test
        @DisplayName("Disabled rows are skipped")
        void disabledRowsSkipped() {
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new DecisionTableContent.ConditionColumn("c1", "X", "equals", "X")),
                    List.of(new DecisionTableContent.ResultColumn("r1", "Y", "String", "Y")),
                    List.of(
                            new DecisionTableContent.DecisionRow("row1", 1,
                                    Map.of("c1", "yes"), Map.of("r1", "disabled-result"), null, false),
                            new DecisionTableContent.DecisionRow("row2", 2,
                                    Map.of("c1", "yes"), Map.of("r1", "enabled-result"), null, true)
                    ),
                    null, "SINGLE_VALUE"
            );
            stubRule("TestRule", "Work", "Rule-Declare-DecisionTable", content);

            Object result = service.evaluateDecisionTable("TestRule", "Work", Map.of("X", "yes"));
            assertThat(result).isEqualTo("enabled-result");
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    //  When Rule Tests
    // ──────────────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("evaluateWhenRule")
    class WhenRuleTests {

        @Test
        @DisplayName("Simple AND — all conditions true")
        void simpleAnd_allTrue() {
            var content = new WhenRuleContent("SIMPLE",
                    List.of(
                            new WhenRuleContent.SimpleCondition("A", "Amount", "greaterThan", "1000", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("B", "Status", "equals", "Open", "LITERAL")
                    ),
                    "A AND B", null);
            stubRule("IsEligible", "Work-Loan", "Rule-Obj-When", content);

            boolean result = service.evaluateWhenRule("IsEligible", "Work-Loan",
                    Map.of("Amount", 5000, "Status", "Open"));

            assertThat(result).isTrue();
        }

        @Test
        @DisplayName("Simple AND — one condition false")
        void simpleAnd_oneFalse() {
            var content = new WhenRuleContent("SIMPLE",
                    List.of(
                            new WhenRuleContent.SimpleCondition("A", "Amount", "greaterThan", "1000", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("B", "Status", "equals", "Open", "LITERAL")
                    ),
                    "A AND B", null);
            stubRule("IsEligible", "Work-Loan", "Rule-Obj-When", content);

            boolean result = service.evaluateWhenRule("IsEligible", "Work-Loan",
                    Map.of("Amount", 5000, "Status", "Closed"));

            assertThat(result).isFalse();
        }

        @Test
        @DisplayName("OR logic — at least one true")
        void orLogic() {
            var content = new WhenRuleContent("SIMPLE",
                    List.of(
                            new WhenRuleContent.SimpleCondition("A", "VIP", "equals", "true", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("B", "Amount", "greaterThan", "10000", "LITERAL")
                    ),
                    "A OR B", null);
            stubRule("IsSpecial", "Work-Loan", "Rule-Obj-When", content);

            boolean result = service.evaluateWhenRule("IsSpecial", "Work-Loan",
                    Map.of("VIP", "false", "Amount", 50000));

            assertThat(result).isTrue();
        }

        @Test
        @DisplayName("AND has higher precedence than OR: A AND B OR C")
        void andPrecedenceOverOr() {
            var content = new WhenRuleContent("SIMPLE",
                    List.of(
                            new WhenRuleContent.SimpleCondition("A", "X", "equals", "1", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("B", "Y", "equals", "1", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("C", "Z", "equals", "1", "LITERAL")
                    ),
                    "A AND B OR C", null);
            stubRule("PrecedenceTest", "Work", "Rule-Obj-When", content);

            // A=false, B=true, C=true → (false AND true) OR true = false OR true = true
            boolean result = service.evaluateWhenRule("PrecedenceTest", "Work",
                    Map.of("X", "0", "Y", "1", "Z", "1"));
            assertThat(result).isTrue();

            // A=true, B=false, C=false → (true AND false) OR false = false
            stubRule("PrecedenceTest", "Work", "Rule-Obj-When", content);
            boolean result2 = service.evaluateWhenRule("PrecedenceTest", "Work",
                    Map.of("X", "1", "Y", "0", "Z", "0"));
            assertThat(result2).isFalse();
        }

        @Test
        @DisplayName("No logic string — defaults to AND all conditions")
        void noLogicString_defaultsToAnd() {
            var content = new WhenRuleContent("SIMPLE",
                    List.of(
                            new WhenRuleContent.SimpleCondition("A", "X", "equals", "yes", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("B", "Y", "equals", "yes", "LITERAL")
                    ),
                    null, null);
            stubRule("DefaultAnd", "Work", "Rule-Obj-When", content);

            boolean result = service.evaluateWhenRule("DefaultAnd", "Work",
                    Map.of("X", "yes", "Y", "yes"));
            assertThat(result).isTrue();
        }

        @Test
        @DisplayName("Parenthesized expression: (A OR B) AND C")
        void parenthesizedExpression() {
            var content = new WhenRuleContent("SIMPLE",
                    List.of(
                            new WhenRuleContent.SimpleCondition("A", "X", "equals", "1", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("B", "Y", "equals", "1", "LITERAL"),
                            new WhenRuleContent.SimpleCondition("C", "Z", "equals", "1", "LITERAL")
                    ),
                    "(A OR B) AND C", null);
            stubRule("ParenTest", "Work", "Rule-Obj-When", content);

            // A=true, B=false, C=true → (true OR false) AND true = true
            boolean result = service.evaluateWhenRule("ParenTest", "Work",
                    Map.of("X", "1", "Y", "0", "Z", "1"));
            assertThat(result).isTrue();

            // A=false, B=false, C=true → (false OR false) AND true = false
            stubRule("ParenTest", "Work", "Rule-Obj-When", content);
            boolean result2 = service.evaluateWhenRule("ParenTest", "Work",
                    Map.of("X", "0", "Y", "0", "Z", "1"));
            assertThat(result2).isFalse();
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Expression Tests
    // ──────────────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("evaluateExpression")
    class ExpressionTests {

        @Test
        @DisplayName("SUM function computes sum of source properties")
        void sumFunction() {
            var content = new ExpressionContent(
                    "TotalIncome", "SIMPLE",
                    new ExpressionContent.SimpleExpression("SUM", List.of("Salary", "Bonus")),
                    null, "WHENEVER_USED", ChainingStrategy.FORWARD_CHAINING);
            stubRule("CalcIncome", "Work-Loan", "Rule-Declare-Expression", content);

            Object result = service.evaluateExpression("CalcIncome", "Work-Loan",
                    Map.of("Salary", 5000, "Bonus", 1500));

            assertThat(result).isEqualTo(new BigDecimal("6500.0"));
        }

        @Test
        @DisplayName("AVERAGE function")
        void averageFunction() {
            var content = new ExpressionContent(
                    "AvgScore", "SIMPLE",
                    new ExpressionContent.SimpleExpression("AVERAGE", List.of("S1", "S2", "S3")),
                    null, "WHENEVER_USED", ChainingStrategy.FORWARD_CHAINING);
            stubRule("CalcAvg", "Work", "Rule-Declare-Expression", content);

            Object result = service.evaluateExpression("CalcAvg", "Work",
                    Map.of("S1", 80, "S2", 90, "S3", 70));

            assertThat(result).isEqualTo(new BigDecimal("80.0000"));
        }

        @Test
        @DisplayName("CONCAT function joins strings")
        void concatFunction() {
            var content = new ExpressionContent(
                    "FullName", "SIMPLE",
                    new ExpressionContent.SimpleExpression("CONCAT", List.of("First", "Last")),
                    null, "WHENEVER_USED", ChainingStrategy.FORWARD_CHAINING);
            stubRule("CalcName", "Work", "Rule-Declare-Expression", content);

            Object result = service.evaluateExpression("CalcName", "Work",
                    Map.of("First", "John", "Last", "Doe"));

            assertThat(result).isEqualTo("JohnDoe");
        }

        @Test
        @DisplayName("DIVIDE by zero returns null")
        void divideByZero() {
            var content = new ExpressionContent(
                    "Ratio", "SIMPLE",
                    new ExpressionContent.SimpleExpression("DIVIDE", List.of("A", "B")),
                    null, "WHENEVER_USED", ChainingStrategy.FORWARD_CHAINING);
            stubRule("CalcRatio", "Work", "Rule-Declare-Expression", content);

            Object result = service.evaluateExpression("CalcRatio", "Work",
                    Map.of("A", 100, "B", 0));

            assertThat(result).isNull();
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Map Value Tests
    // ──────────────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("evaluateMapValue")
    class MapValueTests {

        @Test
        @DisplayName("1D lookup — match by rowKey")
        void oneDimensional_match() {
            var content = new MapValueContent("Country", "Rate", "String", "Number",
                    List.of(
                            new MapValueContent.MapEntry("VN", "0.05", "Vietnam"),
                            new MapValueContent.MapEntry("US", "0.03", "United States")
                    ),
                    "0.10", false);
            stubRule("CountryRate", "Work-Loan", "Rule-Declare-MapValue", content);

            Object result = service.evaluateMapValue("CountryRate", "Work-Loan", "VN", null);
            assertThat(result).isEqualTo("0.05");
        }

        @Test
        @DisplayName("1D lookup — no match returns default")
        void oneDimensional_noMatch() {
            var content = new MapValueContent("Country", "Rate", "String", "Number",
                    List.of(new MapValueContent.MapEntry("VN", "0.05", "Vietnam")),
                    "0.10", false);
            stubRule("CountryRate", "Work-Loan", "Rule-Declare-MapValue", content);

            Object result = service.evaluateMapValue("CountryRate", "Work-Loan", "JP", null);
            assertThat(result).isEqualTo("0.10");
        }

        @Test
        @DisplayName("2D lookup — composite key match")
        void twoDimensional_compositeKey() {
            var content = new MapValueContent("Key", "Value", "String", "String",
                    List.of(
                            new MapValueContent.MapEntry("VN:Personal", "5.5%", null),
                            new MapValueContent.MapEntry("VN:Business", "7.0%", null),
                            new MapValueContent.MapEntry("US:Personal", "3.5%", null)
                    ),
                    "N/A", false);
            stubRule("LoanRate", "Work-Loan", "Rule-Declare-MapValue", content);

            Object result = service.evaluateMapValue("LoanRate", "Work-Loan", "VN", "Business");
            assertThat(result).isEqualTo("7.0%");
        }

        @Test
        @DisplayName("Case-insensitive lookup")
        void caseInsensitive() {
            var content = new MapValueContent("Code", "Name", "String", "String",
                    List.of(new MapValueContent.MapEntry("VN", "Vietnam", null)),
                    "Unknown", false);
            stubRule("CountryName", "Work", "Rule-Declare-MapValue", content);

            Object result = service.evaluateMapValue("CountryName", "Work", "vn", null);
            assertThat(result).isEqualTo("Vietnam");
        }

        @Test
        @DisplayName("Case-sensitive lookup — no match when case differs")
        void caseSensitive() {
            var content = new MapValueContent("Code", "Name", "String", "String",
                    List.of(new MapValueContent.MapEntry("VN", "Vietnam", null)),
                    "Unknown", true);
            stubRule("CountryName", "Work", "Rule-Declare-MapValue", content);

            Object result = service.evaluateMapValue("CountryName", "Work", "vn", null);
            assertThat(result).isEqualTo("Unknown");
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Rule Resolution Tests
    // ──────────────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("Rule Resolution")
    class RuleResolutionTests {

        @Test
        @DisplayName("Throws when rule not found")
        void throwsWhenNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of());

            assertThatThrownBy(() ->
                    service.evaluateDecisionTable("NonExistent", "Work-Loan", Map.of()))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("Rule not found");
        }

        @Test
        @DisplayName("Resolves via pattern inheritance chain")
        void resolvesViaInheritance() {
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(), List.of(), List.of(), null, "SINGLE_VALUE");

            // Not found on Work-Cover-Loan, found on Work-Cover
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Declare-DecisionTable"), eq("ParentRule"), eq("Work-Cover-Loan"), anyList()))
                    .thenReturn(List.of());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Declare-DecisionTable"), eq("ParentRule"), eq("Work-Cover"), anyList()))
                    .thenReturn(List.of(buildRule("ParentRule", "Work-Cover", "Rule-Declare-DecisionTable", content)));

            // Should not throw — resolves from parent class
            Object result = service.evaluateDecisionTable("ParentRule", "Work-Cover-Loan", Map.of());
            assertThat(result).isNull(); // Empty table → null default
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Helpers
    // ──────────────────────────────────────────────────────────────────────

    private void stubRule(String name, String className, String ruleType, Object content) {
        Rule rule = buildRule(name, className, ruleType, content);
        when(ruleRepository.findForResolutionNoTenant(eq(ruleType), eq(name), eq(className), anyList()))
                .thenReturn(List.of(rule));
    }

    private Rule buildRule(String name, String className, String ruleType, Object content) {
        JsonNode contentNode = objectMapper.valueToTree(content);
        return Rule.builder()
                .id(UUID.randomUUID())
                .name(name)
                .appliesTo(className)
                .ruleType(ruleType)
                .status(RuleStatus.AVAILABLE)
                .content(contentNode)
                .rulesetName("App")
                .rulesetVersion("01-01-01")
                .build();
    }
}

package vn.com.fecredit.bpm.agentic.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("AdaptiveModelServiceImpl")
class AdaptiveModelServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    @Spy
    private ObjectMapper objectMapper = new ObjectMapper();

    @InjectMocks
    private AdaptiveModelServiceImpl service;

    // --- Helper methods ---

    private Rule createAdaptiveModelRule(String name, String contextClass, JsonNode content) {
        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType("Rule-Decision-AdaptiveModel");
        rule.setName(name);
        rule.setAppliesTo(contextClass);
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);
        return rule;
    }

    private JsonNode buildModelContent() {
        return objectMapper.valueToTree(Map.of(
            "contextClass", "Work-Loan",
            "predictors", List.of(
                Map.of("property", "income", "type", "NUMERIC", "weight", 0.7),
                Map.of("property", "region", "type", "SYMBOLIC", "weight", 0.3)
            ),
            "outcomes", List.of(
                Map.of("label", "APPROVE", "positive", true),
                Map.of("label", "REJECT", "positive", false)
            ),
            "performanceMetric", "AUC",
            "modelType", "GRADIENT_BOOSTING",
            "trainingConfig", Map.of(
                "learningRate", 0.05,
                "explorationRate", 0.1,
                "maxSamples", 5000
            )
        ));
    }

    // --- Tests ---

    @Nested
    @DisplayName("resolveModel")
    class ResolveModelTests {

        @Test
        @DisplayName("should resolve model when rule exists")
        void resolveExistingModel() {
            JsonNode content = buildModelContent();
            Rule rule = createAdaptiveModelRule("ChurnModel", "Work-Loan", content);

            when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Decision-AdaptiveModel"), eq("ChurnModel"), eq("Work-Loan"),
                eq(List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN))
            )).thenReturn(List.of(rule));

            Optional<AdaptiveModelDefinition> result = service.resolveModel("ChurnModel", "Work-Loan");

            assertTrue(result.isPresent());
            AdaptiveModelDefinition def = result.get();
            assertEquals("Work-Loan", def.contextClass());
            assertEquals(2, def.predictors().size());
            assertEquals(2, def.outcomes().size());
            assertEquals(PerformanceMetric.AUC, def.performanceMetric());
            assertEquals("GRADIENT_BOOSTING", def.modelType());
        }

        @Test
        @DisplayName("should return empty when rule not found")
        void returnEmptyWhenNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

            Optional<AdaptiveModelDefinition> result = service.resolveModel("NonExistent", "Work-Loan");

            assertTrue(result.isEmpty());
        }
    }

    @Nested
    @DisplayName("predict")
    class PredictTests {

        @Test
        @DisplayName("should return prediction result with outcome scores")
        void predictWithValidModel() {
            JsonNode content = buildModelContent();
            Rule rule = createAdaptiveModelRule("ChurnModel", "Work-Loan", content);

            when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Decision-AdaptiveModel"), eq("ChurnModel"), eq("Work-Loan"),
                eq(List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN))
            )).thenReturn(List.of(rule));

            PredictionRequest request = new PredictionRequest(
                "ChurnModel", "Work-Loan", "C-10001",
                Map.of("income", 50000, "region", "NORTH")
            );

            PredictionResult result = service.predict(request);

            assertNotNull(result);
            assertEquals("ChurnModel", result.modelRuleName());
            assertEquals("C-10001", result.caseId());
            assertNotNull(result.predictedOutcome());
            assertTrue(result.propensity() >= 0.0 && result.propensity() <= 1.0);
            assertFalse(result.outcomeScores().isEmpty());
            assertNotNull(result.timestamp());

            // Scores should sum to approximately 1.0
            double sum = result.outcomeScores().values().stream().mapToDouble(Double::doubleValue).sum();
            assertEquals(1.0, sum, 0.01);
        }

        @Test
        @DisplayName("should throw when model not found")
        void throwWhenModelNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

            PredictionRequest request = new PredictionRequest(
                "NonExistent", "Work-Loan", "C-10001", Map.of()
            );

            assertThrows(IllegalArgumentException.class, () -> service.predict(request));
        }

        @Test
        @DisplayName("should handle partial input coverage")
        void predictWithPartialInputs() {
            JsonNode content = buildModelContent();
            Rule rule = createAdaptiveModelRule("ChurnModel", "Work-Loan", content);

            when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Decision-AdaptiveModel"), eq("ChurnModel"), eq("Work-Loan"),
                eq(List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN))
            )).thenReturn(List.of(rule));

            // Only provide one of two predictors
            PredictionRequest request = new PredictionRequest(
                "ChurnModel", "Work-Loan", "C-10002",
                Map.of("income", 30000)
            );

            PredictionResult result = service.predict(request);

            assertNotNull(result);
            assertNotNull(result.predictedOutcome());
            assertTrue(result.outcomeScores().containsKey("APPROVE"));
            assertTrue(result.outcomeScores().containsKey("REJECT"));
        }
    }

    @Nested
    @DisplayName("recordOutcome and getPerformanceScore")
    class OutcomeTrackingTests {

        @Test
        @DisplayName("should record outcome and compute performance")
        void recordAndComputePerformance() {
            JsonNode content = buildModelContent();
            Rule rule = createAdaptiveModelRule("ChurnModel", "Work-Loan", content);

            when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Decision-AdaptiveModel"), eq("ChurnModel"), eq("Work-Loan"),
                eq(List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN))
            )).thenReturn(List.of(rule));

            // Make a prediction
            PredictionRequest request = new PredictionRequest(
                "ChurnModel", "Work-Loan", "C-10001",
                Map.of("income", 50000, "region", "NORTH")
            );
            PredictionResult result = service.predict(request);

            // Record the actual outcome matching the prediction
            service.recordOutcome("ChurnModel", "C-10001", result.predictedOutcome());

            // Performance should be 1.0 (100% accuracy with one correct prediction)
            Optional<Double> score = service.getPerformanceScore("ChurnModel", "Work-Loan");
            assertTrue(score.isPresent());
            assertEquals(1.0, score.get(), 0.01);
        }

        @Test
        @DisplayName("should return empty performance when no outcomes recorded")
        void emptyPerformanceWhenNoOutcomes() {
            Optional<Double> score = service.getPerformanceScore("ChurnModel", "Work-Loan");
            assertTrue(score.isEmpty());
        }

        @Test
        @DisplayName("should compute accuracy across multiple predictions")
        void computeAccuracyMultiplePredictions() {
            JsonNode content = buildModelContent();
            Rule rule = createAdaptiveModelRule("ChurnModel", "Work-Loan", content);

            when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Decision-AdaptiveModel"), eq("ChurnModel"), eq("Work-Loan"),
                eq(List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN))
            )).thenReturn(List.of(rule));

            // Make two predictions
            PredictionResult r1 = service.predict(new PredictionRequest(
                "ChurnModel", "Work-Loan", "C-1", Map.of("income", 50000, "region", "NORTH")
            ));
            PredictionResult r2 = service.predict(new PredictionRequest(
                "ChurnModel", "Work-Loan", "C-2", Map.of("income", 20000, "region", "SOUTH")
            ));

            // Record one correct, one incorrect
            service.recordOutcome("ChurnModel", "C-1", r1.predictedOutcome());
            String wrongOutcome = r2.predictedOutcome().equals("APPROVE") ? "REJECT" : "APPROVE";
            service.recordOutcome("ChurnModel", "C-2", wrongOutcome);

            Optional<Double> score = service.getPerformanceScore("ChurnModel", "Work-Loan");
            assertTrue(score.isPresent());
            assertEquals(0.5, score.get(), 0.01); // 1 correct out of 2
        }
    }

    @Nested
    @DisplayName("computeOutcomeScores")
    class ComputeOutcomeScoresTests {

        @Test
        @DisplayName("should return empty map for empty outcomes")
        void emptyOutcomes() {
            var definition = new AdaptiveModelDefinition(
                "Work-Loan", List.of(), List.of(),
                PerformanceMetric.AUC, "NAIVE_BAYES", null
            );

            Map<String, Double> scores = service.computeOutcomeScores(definition, Map.of());
            assertTrue(scores.isEmpty());
        }

        @Test
        @DisplayName("should produce normalized scores summing to 1.0")
        void normalizedScores() {
            var definition = new AdaptiveModelDefinition(
                "Work-Loan",
                List.of(
                    new Predictor("income", Predictor.PredictorType.NUMERIC, 0.7),
                    new Predictor("region", Predictor.PredictorType.SYMBOLIC, 0.3)
                ),
                List.of(
                    new Outcome("APPROVE", true),
                    new Outcome("REJECT", false)
                ),
                PerformanceMetric.AUC, "GRADIENT_BOOSTING", null
            );

            Map<String, Double> scores = service.computeOutcomeScores(
                definition, Map.of("income", 50000, "region", "NORTH")
            );

            assertEquals(2, scores.size());
            double sum = scores.values().stream().mapToDouble(Double::doubleValue).sum();
            assertEquals(1.0, sum, 0.01);
        }
    }
}

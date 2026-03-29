package vn.com.fecredit.bpm.agentic.domain;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Adaptive Model Domain Records")
class AdaptiveModelDomainTest {

    @Nested
    @DisplayName("PerformanceMetric enum")
    class PerformanceMetricTests {
        @Test
        void shouldHaveThreeValues() {
            assertEquals(3, PerformanceMetric.values().length);
            assertNotNull(PerformanceMetric.AUC);
            assertNotNull(PerformanceMetric.F1);
            assertNotNull(PerformanceMetric.ACCURACY);
        }

        @Test
        void shouldParseFromString() {
            assertEquals(PerformanceMetric.AUC, PerformanceMetric.valueOf("AUC"));
            assertEquals(PerformanceMetric.F1, PerformanceMetric.valueOf("F1"));
            assertEquals(PerformanceMetric.ACCURACY, PerformanceMetric.valueOf("ACCURACY"));
        }
    }

    @Nested
    @DisplayName("Predictor record")
    class PredictorTests {
        @Test
        void shouldCreateWithAllFields() {
            var predictor = new Predictor("income", Predictor.PredictorType.NUMERIC, 0.8);
            assertEquals("income", predictor.property());
            assertEquals(Predictor.PredictorType.NUMERIC, predictor.type());
            assertEquals(0.8, predictor.weight());
        }

        @Test
        void shouldCreateWithDefaultWeight() {
            var predictor = new Predictor("region", Predictor.PredictorType.SYMBOLIC);
            assertEquals("region", predictor.property());
            assertEquals(Predictor.PredictorType.SYMBOLIC, predictor.type());
            assertEquals(1.0, predictor.weight());
        }

        @Test
        void shouldHaveTwoPredictorTypes() {
            assertEquals(2, Predictor.PredictorType.values().length);
            assertNotNull(Predictor.PredictorType.NUMERIC);
            assertNotNull(Predictor.PredictorType.SYMBOLIC);
        }
    }

    @Nested
    @DisplayName("Outcome record")
    class OutcomeTests {
        @Test
        void shouldCreatePositiveOutcome() {
            var outcome = new Outcome("APPROVE", true);
            assertEquals("APPROVE", outcome.label());
            assertTrue(outcome.positive());
        }

        @Test
        void shouldCreateNegativeOutcome() {
            var outcome = new Outcome("REJECT", false);
            assertEquals("REJECT", outcome.label());
            assertFalse(outcome.positive());
        }
    }

    @Nested
    @DisplayName("AdaptiveModelDefinition record")
    class AdaptiveModelDefinitionTests {
        @Test
        void shouldCreateFullDefinition() {
            var predictors = List.of(
                new Predictor("income", Predictor.PredictorType.NUMERIC, 0.7),
                new Predictor("region", Predictor.PredictorType.SYMBOLIC, 0.3)
            );
            var outcomes = List.of(
                new Outcome("APPROVE", true),
                new Outcome("REJECT", false)
            );
            var config = new AdaptiveModelDefinition.TrainingConfig(0.05, 0.1, 5000);

            var definition = new AdaptiveModelDefinition(
                "Work-Loan", predictors, outcomes,
                PerformanceMetric.AUC, "GRADIENT_BOOSTING", config
            );

            assertEquals("Work-Loan", definition.contextClass());
            assertEquals(2, definition.predictors().size());
            assertEquals(2, definition.outcomes().size());
            assertEquals(PerformanceMetric.AUC, definition.performanceMetric());
            assertEquals("GRADIENT_BOOSTING", definition.modelType());
            assertEquals(0.05, definition.trainingConfig().learningRate());
        }

        @Test
        void shouldHaveDefaultTrainingConfig() {
            var config = AdaptiveModelDefinition.TrainingConfig.DEFAULT;
            assertEquals(0.1, config.learningRate());
            assertEquals(0.05, config.explorationRate());
            assertEquals(10000, config.maxSamples());
        }
    }

    @Nested
    @DisplayName("PredictionRequest record")
    class PredictionRequestTests {
        @Test
        void shouldCreateRequest() {
            var request = new PredictionRequest(
                "ChurnModel", "Work-Loan", "C-10001",
                Map.of("income", 50000, "tenure", 12)
            );
            assertEquals("ChurnModel", request.modelRuleName());
            assertEquals("Work-Loan", request.contextClass());
            assertEquals("C-10001", request.caseId());
            assertEquals(2, request.inputs().size());
        }
    }

    @Nested
    @DisplayName("PredictionResult record")
    class PredictionResultTests {
        @Test
        void shouldCreateResult() {
            var scores = Map.of("APPROVE", 0.7, "REJECT", 0.3);
            var result = new PredictionResult(
                "ChurnModel", "C-10001", "APPROVE", 0.7, scores, Instant.now()
            );
            assertEquals("ChurnModel", result.modelRuleName());
            assertEquals("C-10001", result.caseId());
            assertEquals("APPROVE", result.predictedOutcome());
            assertEquals(0.7, result.propensity());
            assertEquals(2, result.outcomeScores().size());
            assertNotNull(result.timestamp());
        }
    }
}

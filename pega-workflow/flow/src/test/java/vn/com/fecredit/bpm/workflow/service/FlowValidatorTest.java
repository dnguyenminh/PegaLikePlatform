package vn.com.fecredit.bpm.workflow.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import vn.com.fecredit.bpm.workflow.domain.*;
import vn.com.fecredit.bpm.workflow.service.FlowValidationError.ErrorType;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

@DisplayName("FlowValidator — Unit Tests")
class FlowValidatorTest {

    FlowValidator validator;

    @BeforeEach
    void setUp() {
        validator = new FlowValidator();
    }

    // ─── Valid flows ────────────────────────────────────────────────────

    @Nested
    @DisplayName("Valid flows")
    class ValidFlows {

        @Test
        @DisplayName("Simple linear flow: Start → Assignment → End is valid")
        void linearFlow_isValid() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.AssignmentShape("a1", 100, 0, "Submit", "op1", null),
                            new FlowShape.EndShape("e", 200, 0, "Resolved-Completed")),
                    List.of(
                            new FlowConnector("c1", "s", "a1", null, null),
                            new FlowConnector("c2", "a1", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isTrue();
            assertThat(result.errors()).isEmpty();
        }

        @Test
        @DisplayName("Decision flow with 2 End shapes is valid")
        void decisionFlow_isValid() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.DecisionShape("d", 100, 0, "IsOk"),
                            new FlowShape.EndShape("e1", 200, 0, "Resolved-Completed"),
                            new FlowShape.EndShape("e2", 200, 100, "Resolved-Rejected")),
                    List.of(
                            new FlowConnector("c1", "s", "d", null, null),
                            new FlowConnector("c2", "d", "e1", "IsOk", "Yes"),
                            new FlowConnector("c3", "d", "e2", null, "No")));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isTrue();
        }

        @Test
        @DisplayName("Fork/Join flow is valid")
        void forkJoinFlow_isValid() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.ForkShape("f", 100, 0),
                            new FlowShape.UtilityShape("u1", 200, 0, "TaskA"),
                            new FlowShape.UtilityShape("u2", 200, 100, "TaskB"),
                            new FlowShape.JoinShape("j", 300, 0, JoinType.ALL),
                            new FlowShape.EndShape("e", 400, 0, "Resolved-Completed")),
                    List.of(
                            new FlowConnector("c1", "s", "f", null, null),
                            new FlowConnector("c2", "f", "u1", null, null),
                            new FlowConnector("c3", "f", "u2", null, null),
                            new FlowConnector("c4", "u1", "j", null, null),
                            new FlowConnector("c5", "u2", "j", null, null),
                            new FlowConnector("c6", "j", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isTrue();
        }
    }

    // ─── Start shape validation ─────────────────────────────────────────

    @Nested
    @DisplayName("Start shape validation")
    class StartShapeValidation {

        @Test
        @DisplayName("No StartShape → NO_START_SHAPE error")
        void noStartShape() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.AssignmentShape("a1", 0, 0, "Submit", "op1", null),
                            new FlowShape.EndShape("e", 100, 0, "Resolved-Completed")),
                    List.of(new FlowConnector("c1", "a1", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .extracting(FlowValidationError::errorType)
                    .contains(ErrorType.NO_START_SHAPE);
        }

        @Test
        @DisplayName("Multiple StartShapes → MULTIPLE_START_SHAPES errors")
        void multipleStartShapes() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s1", 0, 0),
                            new FlowShape.StartShape("s2", 0, 100),
                            new FlowShape.EndShape("e", 200, 0, "Resolved-Completed")),
                    List.of(
                            new FlowConnector("c1", "s1", "e", null, null),
                            new FlowConnector("c2", "s2", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .extracting(FlowValidationError::errorType)
                    .contains(ErrorType.MULTIPLE_START_SHAPES);
        }
    }

    // ─── End shape validation ───────────────────────────────────────────

    @Nested
    @DisplayName("End shape validation")
    class EndShapeValidation {

        @Test
        @DisplayName("No EndShape → NO_END_SHAPE error")
        void noEndShape() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.AssignmentShape("a1", 100, 0, "Submit", "op1", null)),
                    List.of(new FlowConnector("c1", "s", "a1", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .extracting(FlowValidationError::errorType)
                    .contains(ErrorType.NO_END_SHAPE);
        }
    }

    // ─── Connector validation ───────────────────────────────────────────

    @Nested
    @DisplayName("Connector validation")
    class ConnectorValidation {

        @Test
        @DisplayName("Shape without incoming connector → MISSING_INCOMING_CONNECTOR")
        void missingIncomingConnector() {
            // a1 has no incoming connector (not connected from start)
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.AssignmentShape("a1", 100, 0, "Submit", "op1", null),
                            new FlowShape.EndShape("e", 200, 0, "Resolved-Completed")),
                    List.of(
                            new FlowConnector("c1", "s", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .filteredOn(err -> err.errorType() == ErrorType.MISSING_INCOMING_CONNECTOR)
                    .extracting(FlowValidationError::shapeId)
                    .contains("a1");
        }

        @Test
        @DisplayName("Shape without outgoing connector → MISSING_OUTGOING_CONNECTOR")
        void missingOutgoingConnector() {
            // a1 has incoming but no outgoing connector
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.AssignmentShape("a1", 100, 0, "Submit", "op1", null),
                            new FlowShape.EndShape("e", 200, 0, "Resolved-Completed")),
                    List.of(
                            new FlowConnector("c1", "s", "a1", null, null),
                            new FlowConnector("c2", "s", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .filteredOn(err -> err.errorType() == ErrorType.MISSING_OUTGOING_CONNECTOR)
                    .extracting(FlowValidationError::shapeId)
                    .contains("a1");
        }

        @Test
        @DisplayName("StartShape without incoming is OK, EndShape without outgoing is OK")
        void startAndEndExemptions() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.EndShape("e", 100, 0, "Resolved-Completed")),
                    List.of(new FlowConnector("c1", "s", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isTrue();
            assertThat(result.errors()).isEmpty();
        }
    }

    // ─── Reachability validation ────────────────────────────────────────

    @Nested
    @DisplayName("Reachability validation")
    class ReachabilityValidation {

        @Test
        @DisplayName("Unreachable shape → UNREACHABLE_SHAPE error")
        void unreachableShape() {
            // orphanUtil has connectors but is not reachable from start
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.AssignmentShape("a1", 100, 0, "Submit", "op1", null),
                            new FlowShape.EndShape("e", 200, 0, "Resolved-Completed"),
                            new FlowShape.UtilityShape("orphanUtil", 300, 300, "Orphan")),
                    List.of(
                            new FlowConnector("c1", "s", "a1", null, null),
                            new FlowConnector("c2", "a1", "e", null, null),
                            // orphanUtil has a self-referencing connector (has connectors but unreachable)
                            new FlowConnector("c3", "orphanUtil", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .filteredOn(err -> err.errorType() == ErrorType.UNREACHABLE_SHAPE)
                    .extracting(FlowValidationError::shapeId)
                    .contains("orphanUtil");
        }

        @Test
        @DisplayName("Isolated shape (no connectors at all) → ISOLATED_SHAPE error")
        void isolatedShape() {
            var flow = new FlowDefinition(
                    List.of(
                            new FlowShape.StartShape("s", 0, 0),
                            new FlowShape.EndShape("e", 100, 0, "Resolved-Completed"),
                            new FlowShape.UtilityShape("isolated", 500, 500, "Lonely")),
                    List.of(new FlowConnector("c1", "s", "e", null, null)));

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .filteredOn(err -> err.errorType() == ErrorType.ISOLATED_SHAPE)
                    .extracting(FlowValidationError::shapeId)
                    .contains("isolated");
        }
    }

    // ─── Multiple errors ────────────────────────────────────────────────

    @Nested
    @DisplayName("Multiple errors")
    class MultipleErrors {

        @Test
        @DisplayName("Flow with no Start and no End reports both errors")
        void noStartNoEnd() {
            var flow = new FlowDefinition(
                    List.of(new FlowShape.UtilityShape("u1", 0, 0, "Task")),
                    List.of());

            var result = validator.validate(flow);

            assertThat(result.isValid()).isFalse();
            assertThat(result.errors())
                    .extracting(FlowValidationError::errorType)
                    .contains(ErrorType.NO_START_SHAPE, ErrorType.NO_END_SHAPE);
        }
    }
}

package vn.com.fecredit.bpm.workflow.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.workflow.domain.*;
import vn.com.fecredit.bpm.workflow.service.FlowValidationError.ErrorType;

import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Flow Graph Structural Validity (Property 16).
 *
 * <p>Validates that FlowValidator correctly enforces:
 * <ul>
 *   <li>Exactly 1 Start Shape</li>
 *   <li>At least 1 End Shape</li>
 *   <li>All non-Start shapes have ≥1 incoming connector</li>
 *   <li>All non-End shapes have ≥1 outgoing connector</li>
 * </ul>
 *
 * <p><b>Validates: Requirements D4.3, D4.4</b>
 */
class FlowGraphStructuralValidityPropertyTest {

    private final FlowValidator validator = new FlowValidator();
    private final AtomicInteger idCounter = new AtomicInteger(0);

    // ── Property 16a: Valid flow → isValid() == true ───────────────────────

    /**
     * Any flow with exactly 1 Start, ≥1 End, and all shapes properly connected
     * must be accepted by FlowValidator.
     *
     * <b>Validates: Requirements D4.3, D4.4</b>
     */
    @Property(tries = 100)
    void validFlowWithOneStartAndEndsIsAccepted(
            @ForAll("validFlowDefinitions") FlowDefinition flowDef
    ) {
        FlowValidationResult result = validator.validate(flowDef);

        assertThat(result.isValid())
                .as("Flow with 1 Start, ≥1 End, all shapes connected should be valid. Errors: %s",
                        result.errors())
                .isTrue();
    }

    // ── Property 16b: 0 Start shapes → NO_START_SHAPE error ──────────────

    /**
     * Any flow with 0 Start shapes must produce a NO_START_SHAPE error.
     *
     * <b>Validates: Requirements D4.3</b>
     */
    @Property(tries = 100)
    void flowWithNoStartShapeIsRejected(
            @ForAll("flowsWithNoStart") FlowDefinition flowDef
    ) {
        FlowValidationResult result = validator.validate(flowDef);

        assertThat(result.isValid()).isFalse();
        assertThat(result.errors())
                .extracting(FlowValidationError::errorType)
                .as("Flow with 0 Start shapes must contain NO_START_SHAPE error")
                .contains(ErrorType.NO_START_SHAPE);
    }

    // ── Property 16c: >1 Start shapes → MULTIPLE_START_SHAPES error ──────

    /**
     * Any flow with more than 1 Start shape must produce MULTIPLE_START_SHAPES error(s).
     *
     * <b>Validates: Requirements D4.3</b>
     */
    @Property(tries = 100)
    void flowWithMultipleStartShapesIsRejected(
            @ForAll("flowsWithMultipleStarts") FlowDefinition flowDef
    ) {
        FlowValidationResult result = validator.validate(flowDef);

        assertThat(result.isValid()).isFalse();
        assertThat(result.errors())
                .extracting(FlowValidationError::errorType)
                .as("Flow with >1 Start shapes must contain MULTIPLE_START_SHAPES error")
                .contains(ErrorType.MULTIPLE_START_SHAPES);
    }

    // ── Property 16d: 0 End shapes → NO_END_SHAPE error ─────────────────

    /**
     * Any flow with 0 End shapes must produce a NO_END_SHAPE error.
     *
     * <b>Validates: Requirements D4.4</b>
     */
    @Property(tries = 100)
    void flowWithNoEndShapeIsRejected(
            @ForAll("flowsWithNoEnd") FlowDefinition flowDef
    ) {
        FlowValidationResult result = validator.validate(flowDef);

        assertThat(result.isValid()).isFalse();
        assertThat(result.errors())
                .extracting(FlowValidationError::errorType)
                .as("Flow with 0 End shapes must contain NO_END_SHAPE error")
                .contains(ErrorType.NO_END_SHAPE);
    }


    // ── Providers ──────────────────────────────────────────────────────────

    /**
     * Generates valid FlowDefinitions: exactly 1 Start, ≥1 End, all shapes
     * connected in a linear chain (Start → middle shapes → End(s)).
     */
    @Provide
    Arbitrary<FlowDefinition> validFlowDefinitions() {
        return Combinators.combine(
                middleShapes().list().ofMinSize(0).ofMaxSize(5),
                Arbitraries.integers().between(1, 3)
        ).as((middles, endCount) -> buildValidFlow(middles, endCount));
    }

    /**
     * Generates FlowDefinitions with 0 Start shapes (only middle + end shapes).
     */
    @Provide
    Arbitrary<FlowDefinition> flowsWithNoStart() {
        return Combinators.combine(
                middleShapes().list().ofMinSize(1).ofMaxSize(4),
                Arbitraries.integers().between(1, 2)
        ).as((middles, endCount) -> buildFlowWithNoStart(middles, endCount));
    }

    /**
     * Generates FlowDefinitions with 2-4 Start shapes.
     */
    @Provide
    Arbitrary<FlowDefinition> flowsWithMultipleStarts() {
        return Combinators.combine(
                Arbitraries.integers().between(2, 4),
                middleShapes().list().ofMinSize(0).ofMaxSize(3),
                Arbitraries.integers().between(1, 2)
        ).as((startCount, middles, endCount) -> buildFlowWithMultipleStarts(startCount, middles, endCount));
    }

    /**
     * Generates FlowDefinitions with 1 Start but 0 End shapes.
     */
    @Provide
    Arbitrary<FlowDefinition> flowsWithNoEnd() {
        return middleShapes().list().ofMinSize(1).ofMaxSize(5)
                .map(this::buildFlowWithNoEnd);
    }

    /**
     * Generates a random non-Start, non-End shape type for use as middle shapes.
     */
    private Arbitrary<String> middleShapes() {
        return Arbitraries.of(
                "Assignment", "Decision", "Utility", "Notify",
                "Wait", "SubProcess"
        );
    }

    // ── Flow builders ─────────────────────────────────────────────────────

    private FlowDefinition buildValidFlow(List<String> middleTypes, int endCount) {
        idCounter.set(0);
        var shapes = new ArrayList<FlowShape>();
        var connectors = new ArrayList<FlowConnector>();

        // 1 Start
        var start = new FlowShape.StartShape(nextId("start"), 0, 0);
        shapes.add(start);

        // Middle shapes in a chain
        var middleShapes = new ArrayList<FlowShape>();
        for (String type : middleTypes) {
            middleShapes.add(createMiddleShape(type));
        }
        shapes.addAll(middleShapes);

        // End shapes
        var endShapes = new ArrayList<FlowShape>();
        for (int i = 0; i < endCount; i++) {
            endShapes.add(new FlowShape.EndShape(nextId("end"), 0, 0, "Resolved-Completed"));
        }
        shapes.addAll(endShapes);

        // Connect: Start → middles chain → last middle fans out to all Ends
        // If no middles: Start fans out to all Ends
        String previousId = start.id();
        for (FlowShape mid : middleShapes) {
            connectors.add(connector(previousId, mid.id()));
            previousId = mid.id();
        }

        // Connect last node to all end shapes
        for (FlowShape end : endShapes) {
            connectors.add(connector(previousId, end.id()));
        }

        return new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors));
    }

    private FlowDefinition buildFlowWithNoStart(List<String> middleTypes, int endCount) {
        idCounter.set(0);
        var shapes = new ArrayList<FlowShape>();
        var connectors = new ArrayList<FlowConnector>();

        // Middle shapes
        var middleShapes = new ArrayList<FlowShape>();
        for (String type : middleTypes) {
            middleShapes.add(createMiddleShape(type));
        }
        shapes.addAll(middleShapes);

        // End shapes
        for (int i = 0; i < endCount; i++) {
            shapes.add(new FlowShape.EndShape(nextId("end"), 0, 0, "Resolved-Completed"));
        }

        // Chain middles together, last middle → ends
        for (int i = 1; i < middleShapes.size(); i++) {
            connectors.add(connector(middleShapes.get(i - 1).id(), middleShapes.get(i).id()));
        }
        String lastMiddleId = middleShapes.getLast().id();
        for (FlowShape s : shapes) {
            if (s instanceof FlowShape.EndShape) {
                connectors.add(connector(lastMiddleId, s.id()));
            }
        }

        return new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors));
    }

    private FlowDefinition buildFlowWithMultipleStarts(int startCount, List<String> middleTypes, int endCount) {
        idCounter.set(0);
        var shapes = new ArrayList<FlowShape>();
        var connectors = new ArrayList<FlowConnector>();

        // Multiple starts
        var starts = new ArrayList<FlowShape>();
        for (int i = 0; i < startCount; i++) {
            var s = new FlowShape.StartShape(nextId("start"), 0, 0);
            starts.add(s);
        }
        shapes.addAll(starts);

        // Middle shapes
        var middleShapes = new ArrayList<FlowShape>();
        for (String type : middleTypes) {
            middleShapes.add(createMiddleShape(type));
        }
        shapes.addAll(middleShapes);

        // End shapes
        var endShapes = new ArrayList<FlowShape>();
        for (int i = 0; i < endCount; i++) {
            endShapes.add(new FlowShape.EndShape(nextId("end"), 0, 0, "Resolved-Completed"));
        }
        shapes.addAll(endShapes);

        // Connect first start through middles to ends (valid chain)
        String previousId = starts.getFirst().id();
        for (FlowShape mid : middleShapes) {
            connectors.add(connector(previousId, mid.id()));
            previousId = mid.id();
        }
        for (FlowShape end : endShapes) {
            connectors.add(connector(previousId, end.id()));
        }

        // Connect extra starts to first middle or first end
        String targetId = middleShapes.isEmpty() ? endShapes.getFirst().id() : middleShapes.getFirst().id();
        for (int i = 1; i < starts.size(); i++) {
            connectors.add(connector(starts.get(i).id(), targetId));
        }

        return new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors));
    }

    private FlowDefinition buildFlowWithNoEnd(List<String> middleTypes) {
        idCounter.set(0);
        var shapes = new ArrayList<FlowShape>();
        var connectors = new ArrayList<FlowConnector>();

        // 1 Start
        var start = new FlowShape.StartShape(nextId("start"), 0, 0);
        shapes.add(start);

        // Middle shapes in a chain
        var middleShapes = new ArrayList<FlowShape>();
        for (String type : middleTypes) {
            middleShapes.add(createMiddleShape(type));
        }
        shapes.addAll(middleShapes);

        // Connect start → middles chain
        String previousId = start.id();
        for (FlowShape mid : middleShapes) {
            connectors.add(connector(previousId, mid.id()));
            previousId = mid.id();
        }

        return new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors));
    }

    // ── Helpers ────────────────────────────────────────────────────────────

    private FlowShape createMiddleShape(String type) {
        String id = nextId(type.toLowerCase());
        return switch (type) {
            case "Assignment" -> new FlowShape.AssignmentShape(id, 0, 0, "action", "router", null);
            case "Decision" -> new FlowShape.DecisionShape(id, 0, 0, "whenRule");
            case "Utility" -> new FlowShape.UtilityShape(id, 0, 0, "activityRef");
            case "Notify" -> new FlowShape.NotifyShape(id, 0, 0, "corrRef");
            case "Wait" -> new FlowShape.WaitShape(id, 0, 0, "condition", 60);
            case "SubProcess" -> new FlowShape.SubProcessShape(id, 0, 0, "subFlowRef");
            default -> new FlowShape.UtilityShape(id, 0, 0, "fallback");
        };
    }

    private String nextId(String prefix) {
        return prefix + "-" + idCounter.incrementAndGet();
    }

    private FlowConnector connector(String fromId, String toId) {
        return new FlowConnector(nextId("c"), fromId, toId, null, null);
    }
}

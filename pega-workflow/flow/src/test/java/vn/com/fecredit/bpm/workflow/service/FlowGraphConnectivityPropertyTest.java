package vn.com.fecredit.bpm.workflow.service;

import net.jqwik.api.*;
import vn.com.fecredit.bpm.workflow.domain.*;
import vn.com.fecredit.bpm.workflow.service.FlowValidationError.ErrorType;

import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Flow Graph Connectivity (Property 17).
 *
 * <p>Validates that FlowValidator correctly detects:
 * <ul>
 *   <li>All shapes reachable from Start → no UNREACHABLE_SHAPE or ISOLATED_SHAPE errors</li>
 *   <li>Isolated shapes (no connectors at all) → ISOLATED_SHAPE error</li>
 *   <li>Unreachable shapes (has connectors but not reachable from Start) → UNREACHABLE_SHAPE error</li>
 * </ul>
 *
 * <p><b>Validates: Requirements D4.5</b>
 */
class FlowGraphConnectivityPropertyTest {

    private final FlowValidator validator = new FlowValidator();
    private final AtomicInteger idCounter = new AtomicInteger(0);

    // ── Property 17a: All shapes connected from Start → no connectivity errors ──

    /**
     * In any valid flow where all shapes are connected from Start,
     * FlowValidator must report no UNREACHABLE_SHAPE or ISOLATED_SHAPE errors.
     *
     * <b>Validates: Requirements D4.5</b>
     */
    @Property(tries = 100)
    void fullyConnectedFlowHasNoConnectivityErrors(
            @ForAll("fullyConnectedFlows") FlowDefinition flowDef
    ) {
        FlowValidationResult result = validator.validate(flowDef);

        assertThat(result.errors())
                .filteredOn(e -> e.errorType() == ErrorType.UNREACHABLE_SHAPE
                        || e.errorType() == ErrorType.ISOLATED_SHAPE)
                .as("Fully connected flow must have no UNREACHABLE_SHAPE or ISOLATED_SHAPE errors. Errors: %s",
                        result.errors())
                .isEmpty();
    }

    // ── Property 17b: Isolated shape (no connectors) → ISOLATED_SHAPE error ──

    /**
     * In any flow with an isolated shape (no connectors at all),
     * FlowValidator must report an ISOLATED_SHAPE error for that shape.
     *
     * <b>Validates: Requirements D4.5</b>
     */
    @Property(tries = 100)
    void flowWithIsolatedShapeReportsIsolatedError(
            @ForAll("flowsWithIsolatedShape") FlowWithExpectedError flowWithError
    ) {
        FlowValidationResult result = validator.validate(flowWithError.flowDef());

        assertThat(result.errors())
                .filteredOn(e -> e.errorType() == ErrorType.ISOLATED_SHAPE)
                .as("Flow with isolated shape '%s' must contain ISOLATED_SHAPE error",
                        flowWithError.expectedShapeId())
                .isNotEmpty();

        assertThat(result.errors())
                .filteredOn(e -> e.errorType() == ErrorType.ISOLATED_SHAPE
                        && flowWithError.expectedShapeId().equals(e.shapeId()))
                .as("ISOLATED_SHAPE error must reference the isolated shape '%s'",
                        flowWithError.expectedShapeId())
                .isNotEmpty();
    }

    // ── Property 17c: Unreachable shape (has connectors, not reachable from Start) → UNREACHABLE_SHAPE ──

    /**
     * In any flow with an unreachable shape (has connectors but not reachable from Start),
     * FlowValidator must report an UNREACHABLE_SHAPE error for that shape.
     *
     * <b>Validates: Requirements D4.5</b>
     */
    @Property(tries = 100)
    void flowWithUnreachableShapeReportsUnreachableError(
            @ForAll("flowsWithUnreachableShape") FlowWithExpectedError flowWithError
    ) {
        FlowValidationResult result = validator.validate(flowWithError.flowDef());

        assertThat(result.errors())
                .filteredOn(e -> e.errorType() == ErrorType.UNREACHABLE_SHAPE)
                .as("Flow with unreachable shape '%s' must contain UNREACHABLE_SHAPE error",
                        flowWithError.expectedShapeId())
                .isNotEmpty();

        assertThat(result.errors())
                .filteredOn(e -> e.errorType() == ErrorType.UNREACHABLE_SHAPE
                        && flowWithError.expectedShapeId().equals(e.shapeId()))
                .as("UNREACHABLE_SHAPE error must reference the unreachable shape '%s'",
                        flowWithError.expectedShapeId())
                .isNotEmpty();
    }

    // ── Helper record ──────────────────────────────────────────────────────

    record FlowWithExpectedError(FlowDefinition flowDef, String expectedShapeId) {}

    // ── Providers ──────────────────────────────────────────────────────────

    /**
     * Generates fully connected FlowDefinitions: 1 Start, ≥1 End,
     * all shapes in a linear chain (Start → middles → End(s)).
     */
    @Provide
    Arbitrary<FlowDefinition> fullyConnectedFlows() {
        return Combinators.combine(
                middleShapeTypes().list().ofMinSize(0).ofMaxSize(6),
                Arbitraries.integers().between(1, 3)
        ).as(this::buildFullyConnectedFlow);
    }

    /**
     * Generates FlowDefinitions with a valid chain plus one isolated shape
     * (a shape with zero connectors).
     */
    @Provide
    Arbitrary<FlowWithExpectedError> flowsWithIsolatedShape() {
        return Combinators.combine(
                middleShapeTypes().list().ofMinSize(0).ofMaxSize(4),
                Arbitraries.integers().between(1, 2),
                middleShapeTypes()
        ).as(this::buildFlowWithIsolatedShape);
    }

    /**
     * Generates FlowDefinitions with a valid chain plus an unreachable subgraph
     * (shapes with connectors among themselves but not reachable from Start).
     */
    @Provide
    Arbitrary<FlowWithExpectedError> flowsWithUnreachableShape() {
        return Combinators.combine(
                middleShapeTypes().list().ofMinSize(0).ofMaxSize(4),
                Arbitraries.integers().between(1, 2),
                middleShapeTypes().list().ofMinSize(1).ofMaxSize(3)
        ).as(this::buildFlowWithUnreachableShape);
    }

    private Arbitrary<String> middleShapeTypes() {
        return Arbitraries.of(
                "Assignment", "Decision", "Utility", "Notify",
                "Wait", "SubProcess"
        );
    }

    // ── Flow builders ─────────────────────────────────────────────────────

    private FlowDefinition buildFullyConnectedFlow(List<String> middleTypes, int endCount) {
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

        // Connect: Start → middles chain → last fans out to all Ends
        String previousId = start.id();
        for (FlowShape mid : middleShapes) {
            connectors.add(connector(previousId, mid.id()));
            previousId = mid.id();
        }
        for (FlowShape end : endShapes) {
            connectors.add(connector(previousId, end.id()));
        }

        return new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors));
    }

    private FlowWithExpectedError buildFlowWithIsolatedShape(
            List<String> middleTypes, int endCount, String isolatedType) {
        idCounter.set(0);
        var shapes = new ArrayList<FlowShape>();
        var connectors = new ArrayList<FlowConnector>();

        // Build a valid chain: Start → middles → End(s)
        var start = new FlowShape.StartShape(nextId("start"), 0, 0);
        shapes.add(start);

        var middleShapes = new ArrayList<FlowShape>();
        for (String type : middleTypes) {
            middleShapes.add(createMiddleShape(type));
        }
        shapes.addAll(middleShapes);

        var endShapes = new ArrayList<FlowShape>();
        for (int i = 0; i < endCount; i++) {
            endShapes.add(new FlowShape.EndShape(nextId("end"), 0, 0, "Resolved-Completed"));
        }
        shapes.addAll(endShapes);

        String previousId = start.id();
        for (FlowShape mid : middleShapes) {
            connectors.add(connector(previousId, mid.id()));
            previousId = mid.id();
        }
        for (FlowShape end : endShapes) {
            connectors.add(connector(previousId, end.id()));
        }

        // Add an isolated shape — no connectors at all
        FlowShape isolated = createMiddleShape(isolatedType);
        String isolatedId = isolated.id();
        shapes.add(isolated);

        return new FlowWithExpectedError(
                new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors)),
                isolatedId
        );
    }

    private FlowWithExpectedError buildFlowWithUnreachableShape(
            List<String> middleTypes, int endCount, List<String> unreachableTypes) {
        idCounter.set(0);
        var shapes = new ArrayList<FlowShape>();
        var connectors = new ArrayList<FlowConnector>();

        // Build a valid chain: Start → middles → End(s)
        var start = new FlowShape.StartShape(nextId("start"), 0, 0);
        shapes.add(start);

        var middleShapes = new ArrayList<FlowShape>();
        for (String type : middleTypes) {
            middleShapes.add(createMiddleShape(type));
        }
        shapes.addAll(middleShapes);

        var endShapes = new ArrayList<FlowShape>();
        for (int i = 0; i < endCount; i++) {
            endShapes.add(new FlowShape.EndShape(nextId("end"), 0, 0, "Resolved-Completed"));
        }
        shapes.addAll(endShapes);

        String previousId = start.id();
        for (FlowShape mid : middleShapes) {
            connectors.add(connector(previousId, mid.id()));
            previousId = mid.id();
        }
        for (FlowShape end : endShapes) {
            connectors.add(connector(previousId, end.id()));
        }

        // Add an unreachable subgraph — shapes connected among themselves
        // but NOT reachable from Start
        var unreachableShapes = new ArrayList<FlowShape>();
        for (String type : unreachableTypes) {
            unreachableShapes.add(createMiddleShape(type));
        }
        shapes.addAll(unreachableShapes);

        // The first unreachable shape is the one we track
        String firstUnreachableId = unreachableShapes.getFirst().id();

        // Connect unreachable shapes in a chain among themselves
        for (int i = 0; i < unreachableShapes.size() - 1; i++) {
            connectors.add(connector(
                    unreachableShapes.get(i).id(),
                    unreachableShapes.get(i + 1).id()
            ));
        }
        // Close the subgraph: last unreachable → first unreachable (cycle)
        if (unreachableShapes.size() > 1) {
            connectors.add(connector(
                    unreachableShapes.getLast().id(),
                    unreachableShapes.getFirst().id()
            ));
        } else {
            // Single unreachable shape: give it a self-loop connector
            connectors.add(connector(firstUnreachableId, firstUnreachableId));
        }

        return new FlowWithExpectedError(
                new FlowDefinition(List.copyOf(shapes), List.copyOf(connectors)),
                firstUnreachableId
        );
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

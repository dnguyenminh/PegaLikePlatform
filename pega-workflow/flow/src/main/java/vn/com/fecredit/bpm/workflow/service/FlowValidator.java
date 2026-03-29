package vn.com.fecredit.bpm.workflow.service;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.workflow.domain.FlowConnector;
import vn.com.fecredit.bpm.workflow.domain.FlowDefinition;
import vn.com.fecredit.bpm.workflow.domain.FlowShape;
import vn.com.fecredit.bpm.workflow.service.FlowValidationError.ErrorType;

import java.util.*;

/**
 * Validates structural integrity of a {@link FlowDefinition} graph.
 * <p>
 * Checks performed:
 * <ul>
 *   <li>Exactly 1 StartShape</li>
 *   <li>At least 1 EndShape</li>
 *   <li>All shapes reachable from Start (BFS)</li>
 *   <li>Each non-Start shape has ≥1 incoming connector</li>
 *   <li>Each non-End shape has ≥1 outgoing connector</li>
 *   <li>No isolated/orphan shapes</li>
 * </ul>
 *
 * @see FlowDefinition
 */
@Component
public class FlowValidator {

    /**
     * Validate the structural integrity of a flow definition.
     *
     * @param flowDef the flow definition to validate
     * @return validation result with list of errors (empty if valid)
     */
    public FlowValidationResult validate(FlowDefinition flowDef) {
        var errors = new ArrayList<FlowValidationError>();
        var shapes = flowDef.shapes();
        var connectors = flowDef.connectors();

        // ─── 1. Validate Start shapes: exactly 1 ────────────────────────
        var startShapes = shapes.stream()
                .filter(s -> s instanceof FlowShape.StartShape)
                .toList();

        if (startShapes.isEmpty()) {
            errors.add(new FlowValidationError(
                    ErrorType.NO_START_SHAPE, null,
                    "Flow must have exactly 1 StartShape, found 0"));
        } else if (startShapes.size() > 1) {
            for (var extra : startShapes.subList(1, startShapes.size())) {
                errors.add(new FlowValidationError(
                        ErrorType.MULTIPLE_START_SHAPES, extra.id(),
                        "Flow must have exactly 1 StartShape, found " + startShapes.size()));
            }
        }

        // ─── 2. Validate End shapes: at least 1 ─────────────────────────
        var endShapes = shapes.stream()
                .filter(s -> s instanceof FlowShape.EndShape)
                .toList();

        if (endShapes.isEmpty()) {
            errors.add(new FlowValidationError(
                    ErrorType.NO_END_SHAPE, null,
                    "Flow must have at least 1 EndShape, found 0"));
        }

        // ─── 3. Validate connectors ─────────────────────────────────────
        var incomingMap = buildIncomingMap(connectors);
        var outgoingMap = buildOutgoingMap(connectors);

        for (var shape : shapes) {
            boolean isStart = shape instanceof FlowShape.StartShape;
            boolean isEnd = shape instanceof FlowShape.EndShape;

            // Each non-Start shape must have ≥1 incoming connector
            if (!isStart && !incomingMap.containsKey(shape.id())) {
                errors.add(new FlowValidationError(
                        ErrorType.MISSING_INCOMING_CONNECTOR, shape.id(),
                        "Shape '%s' has no incoming connector".formatted(shape.id())));
            }

            // Each non-End shape must have ≥1 outgoing connector
            if (!isEnd && !outgoingMap.containsKey(shape.id())) {
                errors.add(new FlowValidationError(
                        ErrorType.MISSING_OUTGOING_CONNECTOR, shape.id(),
                        "Shape '%s' has no outgoing connector".formatted(shape.id())));
            }
        }

        // ─── 4. Reachability from Start (BFS) ───────────────────────────
        if (startShapes.size() == 1) {
            var reachable = bfsReachable(startShapes.getFirst().id(), shapes, outgoingMap);
            for (var shape : shapes) {
                if (!reachable.contains(shape.id())) {
                    // Determine if truly isolated (no connectors at all) or just unreachable
                    boolean hasAnyConnector = incomingMap.containsKey(shape.id())
                            || outgoingMap.containsKey(shape.id());
                    if (!hasAnyConnector) {
                        errors.add(new FlowValidationError(
                                ErrorType.ISOLATED_SHAPE, shape.id(),
                                "Shape '%s' is isolated (no connectors)".formatted(shape.id())));
                    } else {
                        errors.add(new FlowValidationError(
                                ErrorType.UNREACHABLE_SHAPE, shape.id(),
                                "Shape '%s' is not reachable from Start".formatted(shape.id())));
                    }
                }
            }
        }

        return new FlowValidationResult(List.copyOf(errors));
    }

    // ─── Private helpers ─────────────────────────────────────────────────

    private Map<String, List<FlowConnector>> buildIncomingMap(List<FlowConnector> connectors) {
        var map = new HashMap<String, List<FlowConnector>>();
        for (var c : connectors) {
            map.computeIfAbsent(c.toShapeId(), _ -> new ArrayList<>()).add(c);
        }
        return map;
    }

    private Map<String, List<FlowConnector>> buildOutgoingMap(List<FlowConnector> connectors) {
        var map = new HashMap<String, List<FlowConnector>>();
        for (var c : connectors) {
            map.computeIfAbsent(c.fromShapeId(), _ -> new ArrayList<>()).add(c);
        }
        return map;
    }

    /**
     * BFS from startShapeId, returns set of all reachable shape IDs.
     */
    private Set<String> bfsReachable(String startShapeId,
                                      List<FlowShape> shapes,
                                      Map<String, List<FlowConnector>> outgoingMap) {
        var visited = new HashSet<String>();
        var queue = new ArrayDeque<String>();
        // Only traverse shapes that actually exist in the definition
        var shapeIds = new HashSet<String>();
        for (var s : shapes) {
            shapeIds.add(s.id());
        }

        queue.add(startShapeId);
        visited.add(startShapeId);

        while (!queue.isEmpty()) {
            var current = queue.poll();
            var outgoing = outgoingMap.getOrDefault(current, List.of());
            for (var connector : outgoing) {
                var target = connector.toShapeId();
                if (shapeIds.contains(target) && visited.add(target)) {
                    queue.add(target);
                }
            }
        }
        return visited;
    }
}

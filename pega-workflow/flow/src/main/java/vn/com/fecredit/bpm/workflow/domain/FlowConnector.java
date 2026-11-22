package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 * Kết nối giữa hai Shape trong Flow — per Pega Platform '25 "Connecting shapes in a Process".
 *
 * <p>Connectors support draggable endpoints and detachment:
 * <ul>
 *   <li>Each endpoint can be attached to a shape port or free-floating (detached)</li>
 *   <li>When detached, {@code fromShapeId}/{@code toShapeId} is null and free coordinates are used</li>
 *   <li>Port keys: "top-l", "top-c", "top-r", "right-t", "right-c", "right-b",
 *       "bottom-l", "bottom-c", "bottom-r", "left-t", "left-c", "left-b" (12 ports, 3 per side)</li>
 * </ul>
 *
 * <p>Connectors FROM Assignment/AssignmentService shapes:
 * <ul>
 *   <li>{@code flowActionName} — Flow Action that displays instructions to the user</li>
 *   <li>{@code likelihood} — expected % (1-100) users choose this path</li>
 * </ul>
 *
 * <p>Connectors FROM any other shape:
 * <ul>
 *   <li>{@code conditionType} — ALWAYS, ELSE, RESULT, WHEN, PERCENTAGE</li>
 *   <li>{@code result} — return value to match when conditionType=RESULT</li>
 *   <li>{@code whenRule} — When Rule reference when conditionType=WHEN</li>
 *   <li>{@code likelihood} — expected % for evaluation order</li>
 * </ul>
 *
 * <p>Common properties on all connectors:
 * <ul>
 *   <li>{@code label} — display label on the connector arrow</li>
 *   <li>{@code auditNote} — Rule reference for audit trail message</li>
 *   <li>{@code dataTransformName} — Data Transform to set properties as work advances over this connector</li>
 *   <li>{@code isDefault} — true if this is the default/otherwise (Else) branch</li>
 * </ul>
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public record FlowConnector(
        String id,
        // ── Endpoint: source ──
        String fromShapeId,
        String fromPort,
        Double fromFreeX,
        Double fromFreeY,
        // ── Endpoint: target ──
        String toShapeId,
        String toPort,
        Double toFreeX,
        Double toFreeY,
        // ── Condition & routing ──
        String conditionType,
        String whenRule,
        String result,
        // ── Assignment connector ──
        String flowActionName,
        Integer likelihood,
        // ── Common ──
        String label,
        Boolean isDefault,
        String auditNote,
        String dataTransformName,
        // ── Set Properties (explicit list — mutually exclusive with dataTransformName) ──
        java.util.List<java.util.Map<String, String>> setProperties
) {
    /** Backward-compatible constructor for existing code using 5 args */
    public FlowConnector(String id, String fromShapeId, String toShapeId, String whenRule, String label) {
        this(id, fromShapeId, null, null, null, toShapeId, null, null, null,
                null, whenRule, null, null, null, label, null, null, null, null);
    }
}

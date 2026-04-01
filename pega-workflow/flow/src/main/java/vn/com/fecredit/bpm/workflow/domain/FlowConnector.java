package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 * Kết nối giữa hai Shape trong Flow.
 *
 * <p>Connectors FROM Assignment shapes carry:
 * <ul>
 *   <li>{@code flowActionName} — reference to FlowActionDefinition</li>
 *   <li>{@code likelihood} — expected % users choose this path</li>
 * </ul>
 *
 * <p>Connectors FROM Decision/other shapes carry:
 * <ul>
 *   <li>{@code whenRule} — When Rule for conditional branching</li>
 *   <li>{@code conditionType} — ALWAYS, ELSE, RESULT, WHEN</li>
 * </ul>
 *
 * <p>All new fields are nullable for backward compatibility with existing flows.
 *
 * @param id            unique identifier within the flow
 * @param fromShapeId   source shape ID
 * @param toShapeId     target shape ID
 * @param whenRule      When Rule reference for conditional branching (nullable)
 * @param label         display label on the connector arrow (nullable)
 * @param flowActionName reference to FlowActionDefinition name — for Assignment connectors (nullable)
 * @param likelihood    expected % (1-100) — for Assignment connectors (nullable)
 * @param conditionType ALWAYS/ELSE/RESULT/WHEN — for non-Assignment connectors (nullable)
 * @param isDefault     true if this is the default/otherwise branch (nullable)
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public record FlowConnector(
        String id,
        String fromShapeId,
        String toShapeId,
        String whenRule,
        String label,
        // ── Phase 0 additions (all nullable for backward compat) ──
        String flowActionName,
        Integer likelihood,
        String conditionType,
        Boolean isDefault
) {
    /** Backward-compatible constructor for existing code using 5 args */
    public FlowConnector(String id, String fromShapeId, String toShapeId, String whenRule, String label) {
        this(id, fromShapeId, toShapeId, whenRule, label, null, null, null, null);
    }
}

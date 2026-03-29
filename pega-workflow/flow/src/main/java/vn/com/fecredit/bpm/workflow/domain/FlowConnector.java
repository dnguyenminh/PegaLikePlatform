package vn.com.fecredit.bpm.workflow.domain;

/**
 * Kết nối giữa hai Shape trong Flow.
 * Mỗi connector đại diện cho một đường nối (arrow) trên BPMN canvas.
 *
 * <p>Connector có thể có điều kiện (whenRule) cho branching từ DecisionShape,
 * hoặc không có điều kiện cho sequential flow.
 *
 * @param id          unique identifier within the flow
 * @param fromShapeId source shape ID
 * @param toShapeId   target shape ID
 * @param whenRule    optional When Rule reference for conditional branching (nullable)
 * @param label       display label on the connector arrow (nullable)
 */
public record FlowConnector(
        String id,
        String fromShapeId,
        String toShapeId,
        String whenRule,
        String label
) {}

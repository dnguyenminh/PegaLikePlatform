package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;

/**
 * Cấu trúc nội dung JSONB của Rule-Obj-Flow.
 * Được lưu trong trường {@code content} của bảng {@code rules} với {@code rule_type = 'Rule-Obj-Flow'}.
 *
 * <p>FlowDefinition chứa danh sách Shapes (các node trên BPMN canvas),
 * Connectors (các đường nối giữa các node), và FlowActions (hành động người dùng).
 *
 * @param shapes      danh sách tất cả Shape trong flow
 * @param connectors  danh sách tất cả Connector nối giữa các Shape
 * @param flowActions danh sách FlowAction definitions (nullable for backward compat)
 * @see FlowShape
 * @see FlowConnector
 * @see FlowActionDefinition
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public record FlowDefinition(
        List<FlowShape> shapes,
        List<FlowConnector> connectors,
        List<FlowActionDefinition> flowActions
) {
    /** Backward-compatible constructor for existing code using 2 args */
    public FlowDefinition(List<FlowShape> shapes, List<FlowConnector> connectors) {
        this(shapes, connectors, List.of());
    }
}

package vn.com.fecredit.bpm.workflow.domain;

import java.util.List;

/**
 * Cấu trúc nội dung JSONB của Rule-Obj-Flow.
 * Được lưu trong trường {@code content} của bảng {@code rules} với {@code rule_type = 'Rule-Obj-Flow'}.
 *
 * <p>FlowDefinition chứa danh sách Shapes (các node trên BPMN canvas)
 * và Connectors (các đường nối giữa các node).
 *
 * <p>Ví dụ JSON:
 * <pre>{@code
 * {
 *   "shapes": [
 *     { "id": "start1", "type": "START", "x": 100, "y": 200 },
 *     { "id": "assign1", "type": "ASSIGNMENT", "x": 300, "y": 200, ... }
 *   ],
 *   "connectors": [
 *     { "id": "c1", "from": "start1", "to": "assign1" }
 *   ]
 * }
 * }</pre>
 *
 * @param shapes     danh sách tất cả Shape trong flow
 * @param connectors danh sách tất cả Connector nối giữa các Shape
 * @see FlowShape
 * @see FlowConnector
 */
public record FlowDefinition(
        List<FlowShape> shapes,
        List<FlowConnector> connectors
) {}

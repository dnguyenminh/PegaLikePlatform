package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface mô tả tất cả 10 loại Shape trong một Flow (BPMN).
 * Mỗi Shape có tọa độ (x, y) cho canvas rendering và shapeId duy nhất.
 *
 * <p>Pattern matching với switch expression (Java 21) để xử lý từng loại shape:
 * <pre>{@code
 * switch (shape) {
 *     case StartShape s   -> handleStart(s);
 *     case EndShape e     -> handleEnd(e);
 *     case AssignmentShape a -> handleAssignment(a);
 *     ...
 * }
 * }</pre>
 *
 * @see FlowDefinition
 * @see FlowConnector
 */
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, property = "type")
@JsonSubTypes({
        @JsonSubTypes.Type(value = FlowShape.StartShape.class, name = "StartShape"),
        @JsonSubTypes.Type(value = FlowShape.EndShape.class, name = "EndShape"),
        @JsonSubTypes.Type(value = FlowShape.AssignmentShape.class, name = "AssignmentShape"),
        @JsonSubTypes.Type(value = FlowShape.DecisionShape.class, name = "DecisionShape"),
        @JsonSubTypes.Type(value = FlowShape.ForkShape.class, name = "ForkShape"),
        @JsonSubTypes.Type(value = FlowShape.JoinShape.class, name = "JoinShape"),
        @JsonSubTypes.Type(value = FlowShape.SubProcessShape.class, name = "SubProcessShape"),
        @JsonSubTypes.Type(value = FlowShape.UtilityShape.class, name = "UtilityShape"),
        @JsonSubTypes.Type(value = FlowShape.NotifyShape.class, name = "NotifyShape"),
        @JsonSubTypes.Type(value = FlowShape.WaitShape.class, name = "WaitShape")
})
public sealed interface FlowShape
        permits FlowShape.StartShape,
                FlowShape.EndShape,
                FlowShape.AssignmentShape,
                FlowShape.DecisionShape,
                FlowShape.ForkShape,
                FlowShape.JoinShape,
                FlowShape.SubProcessShape,
                FlowShape.UtilityShape,
                FlowShape.NotifyShape,
                FlowShape.WaitShape {

    /** Unique identifier within the flow */
    String id();

    /** X coordinate on the BPMN canvas */
    double x();

    /** Y coordinate on the BPMN canvas */
    double y();

    // ─── Start ────────────────────────────────────────────────────────────────

    /**
     * Điểm bắt đầu của flow. Mỗi flow có đúng 1 StartShape.
     */
    record StartShape(
            String id,
            double x,
            double y
    ) implements FlowShape {}

    // ─── End ──────────────────────────────────────────────────────────────────

    /**
     * Điểm kết thúc của flow. Một flow có thể có nhiều EndShape.
     *
     * @param status kết quả cuối cùng, e.g. "Resolved-Completed", "Resolved-Rejected"
     */
    record EndShape(
            String id,
            double x,
            double y,
            String status
    ) implements FlowShape {}

    // ─── Assignment ───────────────────────────────────────────────────────────

    /**
     * Bước giao việc cho Operator hoặc Workbasket.
     * Tạo Assignment record và chờ người dùng submit FlowAction.
     *
     * @param flowAction  reference to Rule-Obj-FlowAction
     * @param router      routing expression, e.g. "ToWorklist:operator1"
     * @param slaRef      reference to SLA rule name (nullable)
     */
    record AssignmentShape(
            String id,
            double x,
            double y,
            String flowAction,
            String router,
            String slaRef
    ) implements FlowShape {}

    // ─── Decision ─────────────────────────────────────────────────────────────

    /**
     * Rẽ nhánh dựa trên When Rule evaluation.
     * Connectors từ DecisionShape sử dụng whenRule trên FlowConnector để chọn nhánh.
     *
     * @param whenRule reference to When Rule name for evaluation
     */
    record DecisionShape(
            String id,
            double x,
            double y,
            String whenRule
    ) implements FlowShape {}

    // ─── Fork ─────────────────────────────────────────────────────────────────

    /**
     * Tách flow thành nhiều nhánh song song.
     * Sử dụng StructuredTaskScope (Java 21) cho parallel execution.
     */
    record ForkShape(
            String id,
            double x,
            double y
    ) implements FlowShape {}

    // ─── Join ─────────────────────────────────────────────────────────────────

    /**
     * Hợp nhất các nhánh song song từ ForkShape.
     *
     * @param joinType ALL = chờ tất cả nhánh, ANY = chờ nhánh đầu tiên hoàn thành
     */
    record JoinShape(
            String id,
            double x,
            double y,
            JoinType joinType
    ) implements FlowShape {}

    // ─── SubProcess ───────────────────────────────────────────────────────────

    /**
     * Gọi một Flow khác như sub-process.
     *
     * @param subFlowRef tên FlowDefinition con (Rule-Obj-Flow name)
     */
    record SubProcessShape(
            String id,
            double x,
            double y,
            String subFlowRef
    ) implements FlowShape {}

    // ─── Utility ──────────────────────────────────────────────────────────────

    /**
     * Thực thi Activity hoặc Data Transform tự động (không cần user input).
     *
     * @param activityRef reference to Activity or DataTransform rule name
     */
    record UtilityShape(
            String id,
            double x,
            double y,
            String activityRef
    ) implements FlowShape {}

    // ─── Notify ───────────────────────────────────────────────────────────────

    /**
     * Gửi notification (email/SMS/push) và tiếp tục ngay (non-blocking).
     *
     * @param correspondenceRef reference to Rule-Obj-Corr name
     */
    record NotifyShape(
            String id,
            double x,
            double y,
            String correspondenceRef
    ) implements FlowShape {}

    // ─── Wait ─────────────────────────────────────────────────────────────────

    /**
     * Tạm dừng flow cho đến khi điều kiện được thỏa mãn hoặc timeout.
     *
     * @param waitCondition biểu thức điều kiện chờ
     * @param timeoutMinutes thời gian timeout tối đa (0 = vô hạn)
     */
    record WaitShape(
            String id,
            double x,
            double y,
            String waitCondition,
            int timeoutMinutes
    ) implements FlowShape {}
}

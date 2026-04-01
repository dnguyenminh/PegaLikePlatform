package vn.com.fecredit.bpm.workflow.engine;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface mô tả tất cả loại Shape trong một Flow.
 * Mirrors Pega's 9 shape types trong Flow Designer.
 *
 * Pattern matching với switch expression để xử lý từng loại shape.
 */
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, property = "type")
@JsonSubTypes({
        @JsonSubTypes.Type(value = FlowShape.StartShape.class, names = {"StartShape", "START"}),
        @JsonSubTypes.Type(value = FlowShape.EndShape.class, names = {"EndShape", "END"}),
        @JsonSubTypes.Type(value = FlowShape.AssignmentShape.class, names = {"AssignmentShape", "ASSIGNMENT"}),
        @JsonSubTypes.Type(value = FlowShape.UtilityShape.class, names = {"UtilityShape", "UTILITY", "AUTOMATION"}),
        @JsonSubTypes.Type(value = FlowShape.DecisionShape.class, names = {"DecisionShape", "DECISION"}),
        @JsonSubTypes.Type(value = FlowShape.ForkShape.class, names = {"ForkShape", "FORK"}),
        @JsonSubTypes.Type(value = FlowShape.JoinShape.class, names = {"JoinShape", "JOIN"}),
        @JsonSubTypes.Type(value = FlowShape.SubProcessShape.class, names = {"SubProcessShape", "SUBPROCESS"}),
        @JsonSubTypes.Type(value = FlowShape.NotifyShape.class, names = {"NotifyShape", "NOTIFY"}),
        @JsonSubTypes.Type(value = FlowShape.WaitShape.class, names = {"WaitShape", "WAIT"})
})
public sealed interface FlowShape
        permits FlowShape.StartShape,
                FlowShape.EndShape,
                FlowShape.AssignmentShape,
                FlowShape.UtilityShape,
                FlowShape.DecisionShape,
                FlowShape.ForkShape,
                FlowShape.JoinShape,
                FlowShape.SubProcessShape,
                FlowShape.NotifyShape,
                FlowShape.WaitShape {

    String shapeId();
    String label();

    // ─── Start ────────────────────────────────────────────────────────────────

    /**
     * Điểm bắt đầu của flow. Mỗi flow có đúng 1 StartShape.
     * nextShapeId: shape đầu tiên sau khi flow khởi động.
     */
    record StartShape(
            String shapeId,
            String label,
            String nextShapeId
    ) implements FlowShape {}

    // ─── End ──────────────────────────────────────────────────────────────────

    /**
     * Điểm kết thúc của flow.
     * resolution: kết quả cuối cùng (Approved, Rejected, Completed..).
     */
    record EndShape(
            String shapeId,
            String label,
            String resolution
    ) implements FlowShape {}

    // ─── Assignment ───────────────────────────────────────────────────────────

    /**
     * Bước giao việc cho Operator hoặc Workbasket.
     * Tạo Assignment record và chờ người dùng submit.
     */
    record AssignmentShape(
            String shapeId,
            String label,
            String stepName,
            String routingType,       // Worklist | Workbasket | SkillBased | RoundRobin | LoadBased
            String assignTo,          // operatorId hoặc queueId
            String sectionName,       // UI Section để render
            List<String> outcomes,    // Các nút bấm: ["Approve", "Reject"]
            Map<String, String> connectors  // outcome → nextShapeId
    ) implements FlowShape {}

    // ─── Utility ──────────────────────────────────────────────────────────────

    /**
     * Thực thi Activity hoặc Data Transform tự động (không cần user input).
     */
    record UtilityShape(
            String shapeId,
            String label,
            String activityName,      // Activity hoặc DataTransform để gọi
            String nextShapeId
    ) implements FlowShape {}

    // ─── Decision ─────────────────────────────────────────────────────────────

    /**
     * Rẽ nhánh dựa trên WhenRule hoặc Decision Table.
     * conditions: danh sách (conditionName → nextShapeId), evaluate theo thứ tự.
     * defaultShapeId: nhánh mặc định nếu không có condition nào match.
     */
    record DecisionShape(
            String shapeId,
            String label,
            List<DecisionBranch> conditions,
            String defaultShapeId
    ) implements FlowShape {
        public record DecisionBranch(String conditionName, String whenRuleId, String nextShapeId) {}
    }

    // ─── Fork ─────────────────────────────────────────────────────────────────

    /**
     * Tách flow thành nhiều nhánh song song.
     * parallelShapeIds: danh sách shape đầu tiên của mỗi nhánh.
     * Sử dụng StructuredTaskScope.ShutdownOnFailure (Java 21).
     */
    record ForkShape(
            String shapeId,
            String label,
            List<String> parallelShapeIds,
            String joinShapeId
    ) implements FlowShape {}

    // ─── Join ─────────────────────────────────────────────────────────────────

    /**
     * Hợp nhất các nhánh song song từ ForkShape.
     * Chờ TẤT CẢ nhánh hoàn thành trước khi tiếp tục.
     */
    record JoinShape(
            String shapeId,
            String label,
            String nextShapeId,
            int expectedBranches
    ) implements FlowShape {}

    // ─── SubProcess ───────────────────────────────────────────────────────────

    /**
     * Gọi một Flow khác như sub-process.
     * subFlowName: tên FlowDefinition con.
     */
    record SubProcessShape(
            String shapeId,
            String label,
            String subFlowName,
            String nextShapeId
    ) implements FlowShape {}

    // ─── Notify ───────────────────────────────────────────────────────────────

    /**
     * Gửi notification (email/SMS/in-app) và tiếp tục ngay.
     * templateName: tên Notification Template.
     */
    record NotifyShape(
            String shapeId,
            String label,
            String templateName,
            String channel,           // EMAIL | SMS | IN_APP | PUSH
            String recipientExpression,
            String nextShapeId
    ) implements FlowShape {}

    // ─── Wait ─────────────────────────────────────────────────────────────────

    /**
     * Tạm dừng flow cho đến khi điều kiện được thỏa mãn.
     * waitType: TIMER | CASE_DEPENDENCY | EVENT.
     */
    record WaitShape(
            String shapeId,
            String label,
            WaitType waitType,
            Long durationSeconds,     // cho TIMER
            String dependentCaseType, // cho CASE_DEPENDENCY
            String dependentStatus,   // cho CASE_DEPENDENCY
            String ticketName,        // cho EVENT (Ticket)
            String nextShapeId
    ) implements FlowShape {
        public enum WaitType { TIMER, CASE_DEPENDENCY, EVENT }
    }
}

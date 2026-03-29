package vn.com.fecredit.bpm.workflow.domain;

/**
 * Chiến lược hợp nhất nhánh song song tại JoinShape.
 *
 * @see FlowShape.JoinShape
 */
public enum JoinType {
    /** Chờ TẤT CẢ nhánh hoàn thành trước khi tiếp tục */
    ALL,
    /** Chờ BẤT KỲ nhánh nào hoàn thành đầu tiên */
    ANY
}

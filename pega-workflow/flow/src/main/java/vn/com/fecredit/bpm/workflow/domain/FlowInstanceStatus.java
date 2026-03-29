package vn.com.fecredit.bpm.workflow.domain;

/**
 * Trạng thái vòng đời của một FlowInstance.
 *
 * @see FlowInstance
 */
public enum FlowInstanceStatus {
    /** Flow đang chạy */
    RUNNING,
    /** Flow hoàn thành thành công */
    COMPLETED,
    /** Flow gặp lỗi */
    ERROR,
    /** Flow bị tạm dừng (manual hoặc wait condition) */
    SUSPENDED
}

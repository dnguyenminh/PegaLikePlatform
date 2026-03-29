package vn.com.fecredit.bpm.workflow.service;

/**
 * Lỗi validation của Flow graph.
 *
 * @param errorType loại lỗi
 * @param shapeId   ID của shape liên quan (nullable nếu lỗi ở mức flow)
 * @param message   mô tả chi tiết lỗi
 */
public record FlowValidationError(
        ErrorType errorType,
        String shapeId,
        String message
) {

    public enum ErrorType {
        NO_START_SHAPE,
        MULTIPLE_START_SHAPES,
        NO_END_SHAPE,
        UNREACHABLE_SHAPE,
        MISSING_OUTGOING_CONNECTOR,
        MISSING_INCOMING_CONNECTOR,
        ISOLATED_SHAPE
    }
}

package vn.com.fecredit.bpm.workflow.service;

import java.util.List;

/**
 * Kết quả validation của Flow graph.
 *
 * @param errors danh sách lỗi (rỗng nếu flow hợp lệ)
 */
public record FlowValidationResult(List<FlowValidationError> errors) {

    public boolean isValid() {
        return errors.isEmpty();
    }
}

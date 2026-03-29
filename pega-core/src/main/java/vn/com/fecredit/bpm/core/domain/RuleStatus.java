package vn.com.fecredit.bpm.core.domain;

/**
 * Rule Status Enum — 7 statuses aligned with Pega Infinity '25.
 * Controls the lifecycle of individual Rule instances.
 */
public enum RuleStatus {
    DRAFT,        // Mới tạo, chưa check in
    CHECKED_OUT,  // Đang được edit bởi operator (checkout_by, checkout_at)
    CHECKED_IN,   // Đã check in, sẵn sàng review
    AVAILABLE,    // Đã approve, sẵn sàng sử dụng trong Rule Resolution
    BLOCKED,      // Bị block, không resolve được
    WITHDRAWN,    // Đã rút, không sử dụng
    FINAL         // Phiên bản cuối, không cho sửa/xóa
}

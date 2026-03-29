package vn.com.fecredit.bpm.core.domain;

/**
 * Ruleset Lifecycle Status — controls write access to rules within a ruleset.
 * OPEN → LOCKED → AVAILABLE
 */
public enum RulesetStatus {
    OPEN,      // Cho phép write (thêm/sửa rules)
    LOCKED,    // Đã khóa, đang review — không cho write
    AVAILABLE  // Đã publish, sẵn sàng sử dụng trong Rule Resolution
}

package vn.com.fecredit.bpm.core.domain;

/**
 * 6 loại Class trong Pega Class Hierarchy.
 * Lưu trong rules table với rule_type = "Rule-Obj-Class".
 */
public enum ClassType {
    ABSTRACT,   // Abstract class — không tạo instance trực tiếp
    CONCRETE,   // Concrete class — có thể tạo instance
    DATA,       // Data class (Data-)
    CASE,       // Case class (Work-)
    EMBED,      // Embedded class (Embed-)
    CODE        // Code class (Code-)
}

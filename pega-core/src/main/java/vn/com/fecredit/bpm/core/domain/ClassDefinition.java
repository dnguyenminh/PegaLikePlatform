package vn.com.fecredit.bpm.core.domain;

import java.util.List;

/**
 * Class Definition — Lưu trong rules table với rule_type = "Rule-Obj-Class".
 * Mô tả một class trong Pega Class Hierarchy (OOP).
 *
 * @param className           Tên class, ví dụ: "Work-Loan", "Data-Customer"
 * @param classType           Loại class: ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE
 * @param inheritsFrom        Parent class theo Pattern Inheritance
 * @param directedInheritance Explicit parent class (Directed Inheritance)
 * @param keys                Primary keys cho Concrete classes
 * @param description         Mô tả class
 */
public record ClassDefinition(
    String className,
    ClassType classType,
    String inheritsFrom,
    String directedInheritance,
    List<String> keys,
    String description
) {}

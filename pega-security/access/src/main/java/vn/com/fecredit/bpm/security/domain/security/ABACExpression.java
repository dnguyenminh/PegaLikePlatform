package vn.com.fecredit.bpm.security.domain.security;

import java.util.List;

/**
 * Sealed interface đại diện cho ABAC (Attribute-Based Access Control) expressions.
 * Java 21: Sealed interface + Records.
 *
 * <p>Hỗ trợ 4 loại expression:
 * <ul>
 *   <li>{@link SubjectAttribute} — thuộc tính của người dùng (role, department, clearanceLevel)</li>
 *   <li>{@link ResourceAttribute} — thuộc tính của tài nguyên (owner, classification, tenantId)</li>
 *   <li>{@link EnvironmentAttribute} — thuộc tính môi trường (time, location, ipRange)</li>
 *   <li>{@link CompoundABAC} — kết hợp nhiều expressions với AND/OR logic</li>
 * </ul>
 */
public sealed interface ABACExpression permits
        ABACExpression.SubjectAttribute,
        ABACExpression.ResourceAttribute,
        ABACExpression.EnvironmentAttribute,
        ABACExpression.CompoundABAC {

    /**
     * Thuộc tính của Subject (người dùng): role, department, clearanceLevel.
     *
     * @param attributeName tên thuộc tính (vd: "department", "clearanceLevel")
     * @param operator      toán tử so sánh: "equals", "contains", "in", "greaterThan"
     * @param value         giá trị cần so sánh
     */
    record SubjectAttribute(String attributeName, String operator, String value)
            implements ABACExpression {}

    /**
     * Thuộc tính của Resource (tài nguyên): owner, classification, tenantId.
     *
     * @param attributeName tên thuộc tính tài nguyên (vd: "classification", "tenantId")
     * @param operator      toán tử so sánh
     * @param value         giá trị cần so sánh
     */
    record ResourceAttribute(String attributeName, String operator, String value)
            implements ABACExpression {}

    /**
     * Thuộc tính môi trường: time, location, ipRange.
     *
     * @param attributeName tên thuộc tính môi trường (vd: "timeOfDay", "ipRange")
     * @param operator      toán tử so sánh
     * @param value         giá trị cần so sánh
     */
    record EnvironmentAttribute(String attributeName, String operator, String value)
            implements ABACExpression {}

    /**
     * Kết hợp nhiều expressions với AND/OR logic.
     *
     * @param logic       "AND" hoặc "OR"
     * @param expressions danh sách các sub-expressions
     */
    record CompoundABAC(String logic, List<ABACExpression> expressions)
            implements ABACExpression {}
}

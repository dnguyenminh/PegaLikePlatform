package vn.com.fecredit.bpm.security.domain;

/**
 * RBAC Permission types for class-level access control.
 * Each permission maps to a level (0-5) in the Access Role's permissions map.
 * Level 0 = denied, level > 0 = allowed with that access level.
 *
 * @see <a href="design.md §6">pega-security — RBAC + ABAC</a>
 */
public enum Permission {
    READ,
    WRITE,
    DELETE,
    EXECUTE_ACTIVITIES,
    EXECUTE_REPORTS
}

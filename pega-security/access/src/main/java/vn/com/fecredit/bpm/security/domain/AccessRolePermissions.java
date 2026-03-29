package vn.com.fecredit.bpm.security.domain;

import java.util.Map;

/**
 * RBAC Access Role with class-level permissions map.
 * Each class maps to a {@link ClassPermissions} record containing permission levels 0-5.
 * Level 0 = denied, level > 0 = allowed with that access level.
 *
 * <p>Equivalent to Pega's Rule-Access-Role-Obj.
 *
 * @param roleName       unique role identifier (e.g., "SysAdmin", "CaseWorker")
 * @param description    human-readable description
 * @param parentRole     optional parent role for inheritance
 * @param classPermissions map of className → permission levels
 * @param privileges     set of privilege names granted to this role
 */
public record AccessRolePermissions(
    String roleName,
    String description,
    String parentRole,
    Map<String, ClassPermissions> classPermissions,
    java.util.Set<String> privileges
) {
    /**
     * Permission levels for a specific class.
     * Each level is 0-5 where 0 = denied, > 0 = allowed.
     *
     * @param read              read permission level (0-5)
     * @param write             write permission level (0-5)
     * @param delete            delete permission level (0-5)
     * @param executeActivities activity execution permission level (0-5)
     * @param executeReports    report execution permission level (0-5)
     */
    public record ClassPermissions(
        int read,
        int write,
        int delete,
        int executeActivities,
        int executeReports
    ) {
        /** Get the permission level for a given Permission type. */
        public int levelFor(Permission permission) {
            return switch (permission) {
                case READ -> read;
                case WRITE -> write;
                case DELETE -> delete;
                case EXECUTE_ACTIVITIES -> executeActivities;
                case EXECUTE_REPORTS -> executeReports;
            };
        }
    }
}

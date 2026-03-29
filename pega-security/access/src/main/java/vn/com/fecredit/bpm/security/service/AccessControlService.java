package vn.com.fecredit.bpm.security.service;

import vn.com.fecredit.bpm.security.domain.AccessGroup;
import vn.com.fecredit.bpm.security.domain.Permission;
import vn.com.fecredit.bpm.security.domain.PropertyAccessResult;

/**
 * Access Control Service — RBAC + ABAC + Privilege checking.
 *
 * <p>Implements the 7-step security pipeline's authorization checks:
 * <ol>
 *   <li>RBAC: Role-based permission check via Access Role permissions map (levels 0-5)</li>
 *   <li>Deny Rules: Absolute deny overrides any allow (Rule-Access-Deny-Obj)</li>
 *   <li>ABAC: Attribute-based property-level access with masking</li>
 *   <li>Privilege: Special action tokens</li>
 * </ol>
 *
 * @see <a href="design.md §6">pega-security — RBAC + ABAC</a>
 */
public interface AccessControlService {

    /**
     * Check RBAC permission for an operator on a class.
     * Evaluates the operator's Access Role permissions map for the given class.
     * Deny rules are checked first — if a deny rule matches, returns false immediately.
     *
     * @param operatorId the operator identifier
     * @param className  the class to check permission for
     * @param permission the permission type to check
     * @return true if permission level > 0 and no deny rule blocks it
     */
    boolean hasPermission(String operatorId, String className, Permission permission);

    /**
     * Check ABAC policy for property-level access.
     * Returns whether the property is accessible and what masking strategy to apply.
     *
     * @param operatorId   the operator identifier
     * @param className    the class containing the property
     * @param propertyName the property to check access for
     * @param action       the action being performed ("read" or "write")
     * @return PropertyAccessResult with allowed flag and masking strategy
     */
    PropertyAccessResult checkPropertyAccess(String operatorId, String className,
                                              String propertyName, String action);

    /**
     * Get the Access Group for an operator.
     *
     * @param operatorId the operator identifier
     * @return the operator's AccessGroup
     * @throws IllegalArgumentException if operator not found
     */
    AccessGroup getAccessGroup(String operatorId);

    /**
     * Check if an operator has a specific privilege token.
     * Privileges grant special actions beyond standard RBAC permissions.
     *
     * @param operatorId    the operator identifier
     * @param privilegeName the privilege to check
     * @return true if the operator's roles include the privilege
     */
    boolean hasPrivilege(String operatorId, String privilegeName);
}

package vn.com.fecredit.bpm.security.domain;

import java.util.Set;

/**
 * Deny rule for absolute access denial.
 * Equivalent to Pega's Rule-Access-Deny-Obj.
 *
 * <p>Deny rules override any allow rules — if a deny rule matches,
 * access is rejected regardless of RBAC or ABAC allow rules.
 *
 * @param ruleName    unique deny rule identifier
 * @param className   the class this deny rule applies to
 * @param permissions set of permissions that are absolutely denied
 */
public record AccessDenyRule(
    String ruleName,
    String className,
    Set<Permission> permissions
) {}

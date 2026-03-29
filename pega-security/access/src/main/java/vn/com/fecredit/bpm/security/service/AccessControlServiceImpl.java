package vn.com.fecredit.bpm.security.service;

import vn.com.fecredit.bpm.security.domain.*;
import vn.com.fecredit.bpm.security.domain.AccessRolePermissions.ClassPermissions;
import vn.com.fecredit.bpm.security.repository.AccessGroupRepository;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Implementation of {@link AccessControlService}.
 *
 * <p>Security evaluation order (matching the 7-step pipeline):
 * <ol>
 *   <li>Deny rules checked first — absolute deny overrides everything</li>
 *   <li>RBAC: permissions map level check (0 = denied, > 0 = allowed)</li>
 *   <li>ABAC: property-level access with masking strategies</li>
 *   <li>Privilege: special action tokens from role definitions</li>
 * </ol>
 *
 * <p>This service uses in-memory registries for roles, policies, deny rules,
 * and privileges. In production these would be loaded from the rules table
 * (Rule-Access-Role-Obj, Rule-Access-Deny-Obj, etc.) via RuleResolutionService.
 */
@Service
public class AccessControlServiceImpl implements AccessControlService {

    private static final Logger log = LoggerFactory.getLogger(AccessControlServiceImpl.class);

    private final OperatorRepository operatorRepository;
    private final AccessGroupRepository accessGroupRepository;

    // In-memory registries — keyed by roleName
    private final Map<String, AccessRolePermissions> roleRegistry = new ConcurrentHashMap<>();
    // Deny rules — keyed by className
    private final Map<String, List<AccessDenyRule>> denyRuleRegistry = new ConcurrentHashMap<>();
    // Access policies — keyed by className
    private final Map<String, List<AccessPolicy>> policyRegistry = new ConcurrentHashMap<>();

    public AccessControlServiceImpl(OperatorRepository operatorRepository,
                                     AccessGroupRepository accessGroupRepository) {
        this.operatorRepository = operatorRepository;
        this.accessGroupRepository = accessGroupRepository;
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Registry management (for loading rules into memory)
    // ──────────────────────────────────────────────────────────────────────

    /** Register an Access Role with its permissions map. */
    public void registerRole(AccessRolePermissions role) {
        roleRegistry.put(role.roleName(), role);
        log.debug("Registered access role: {}", role.roleName());
    }

    /** Register a deny rule. */
    public void registerDenyRule(AccessDenyRule denyRule) {
        denyRuleRegistry.computeIfAbsent(denyRule.className(), k -> new ArrayList<>())
                .add(denyRule);
        log.debug("Registered deny rule: {} for class {}", denyRule.ruleName(), denyRule.className());
    }

    /** Register an access policy. */
    public void registerPolicy(AccessPolicy policy) {
        policyRegistry.computeIfAbsent(policy.className(), k -> new ArrayList<>())
                .add(policy);
        log.debug("Registered access policy: {} for class {}", policy.policyName(), policy.className());
    }

    /** Clear all registries (useful for testing). */
    public void clearRegistries() {
        roleRegistry.clear();
        denyRuleRegistry.clear();
        policyRegistry.clear();
    }

    // ──────────────────────────────────────────────────────────────────────
    //  AccessControlService implementation
    // ──────────────────────────────────────────────────────────────────────

    @Override
    public boolean hasPermission(String operatorId, String className, Permission permission) {
        // Step 1: Check deny rules first — absolute deny overrides everything
        List<AccessDenyRule> denyRules = denyRuleRegistry.getOrDefault(className, List.of());
        for (AccessDenyRule denyRule : denyRules) {
            if (denyRule.permissions().contains(permission)) {
                log.debug("Access denied by deny rule '{}' for operator={}, class={}, permission={}",
                        denyRule.ruleName(), operatorId, className, permission);
                return false;
            }
        }

        // Step 2: Resolve operator's roles via AccessGroup
        Set<String> operatorRoles = resolveOperatorRoles(operatorId);
        if (operatorRoles.isEmpty()) {
            log.debug("No roles found for operator={}, denying access", operatorId);
            return false;
        }

        // Step 3: Check RBAC permissions map — any role granting level > 0 is sufficient
        for (String roleName : operatorRoles) {
            AccessRolePermissions role = roleRegistry.get(roleName);
            if (role == null) {
                continue;
            }

            ClassPermissions classPerms = role.classPermissions().get(className);
            if (classPerms != null && classPerms.levelFor(permission) > 0) {
                log.debug("Permission granted: operator={}, class={}, permission={}, role={}, level={}",
                        operatorId, className, permission, roleName, classPerms.levelFor(permission));
                return true;
            }
        }

        log.debug("No role grants permission: operator={}, class={}, permission={}", operatorId, className, permission);
        return false;
    }

    @Override
    public PropertyAccessResult checkPropertyAccess(String operatorId, String className,
                                                     String propertyName, String action) {
        // Check deny rules first for the class
        List<AccessDenyRule> denyRules = denyRuleRegistry.getOrDefault(className, List.of());
        Permission actionPermission = "write".equalsIgnoreCase(action) ? Permission.WRITE : Permission.READ;
        for (AccessDenyRule denyRule : denyRules) {
            if (denyRule.permissions().contains(actionPermission)) {
                return PropertyAccessResult.denied();
            }
        }

        // Check ABAC policies for the class
        List<AccessPolicy> policies = policyRegistry.getOrDefault(className, List.of());
        for (AccessPolicy policy : policies) {
            for (AccessPolicy.PropertyRule rule : policy.rules()) {
                if (rule.propertyName().equals(propertyName)) {
                    boolean allowed = "write".equalsIgnoreCase(action)
                            ? rule.writeAllowed()
                            : rule.readAllowed();
                    MaskingStrategy masking = allowed ? rule.masking() : MaskingStrategy.HIDE;
                    return new PropertyAccessResult(allowed, masking);
                }
            }
        }

        // Default: allowed with no masking if no policy restricts it
        return PropertyAccessResult.grant();
    }

    @Override
    public AccessGroup getAccessGroup(String operatorId) {
        var operator = operatorRepository.findByOperatorId(operatorId)
                .orElseThrow(() -> new IllegalArgumentException("Operator not found: " + operatorId));

        var accessGroup = operator.getAccessGroup();
        if (accessGroup == null) {
            throw new IllegalArgumentException("No access group assigned to operator: " + operatorId);
        }
        return accessGroup;
    }

    @Override
    public boolean hasPrivilege(String operatorId, String privilegeName) {
        Set<String> operatorRoles = resolveOperatorRoles(operatorId);

        for (String roleName : operatorRoles) {
            AccessRolePermissions role = roleRegistry.get(roleName);
            if (role != null && role.privileges() != null && role.privileges().contains(privilegeName)) {
                log.debug("Privilege granted: operator={}, privilege={}, role={}",
                        operatorId, privilegeName, roleName);
                return true;
            }
        }

        log.debug("Privilege not found: operator={}, privilege={}", operatorId, privilegeName);
        return false;
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Internal helpers
    // ──────────────────────────────────────────────────────────────────────

    /**
     * Resolve the set of role names for an operator via their AccessGroup.
     */
    private Set<String> resolveOperatorRoles(String operatorId) {
        var operator = operatorRepository.findByOperatorId(operatorId).orElse(null);
        if (operator == null || operator.getAccessGroup() == null) {
            return Set.of();
        }

        var accessGroup = operator.getAccessGroup();
        if (accessGroup.getRoles() == null) {
            return Set.of();
        }

        Set<String> roleNames = new HashSet<>();
        for (var role : accessGroup.getRoles()) {
            roleNames.add(role.getRoleName());
        }
        return roleNames;
    }
}

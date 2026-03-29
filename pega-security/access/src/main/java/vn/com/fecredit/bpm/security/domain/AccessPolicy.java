package vn.com.fecredit.bpm.security.domain;

import java.util.List;

/**
 * ABAC Access Policy for property-level access control.
 * Defines which properties are accessible and how they should be masked.
 *
 * <p>Equivalent to Pega's Rule-Access-Policy.
 *
 * @param policyName  unique policy identifier
 * @param className   the class this policy applies to
 * @param rules       list of property access rules
 */
public record AccessPolicy(
    String policyName,
    String className,
    List<PropertyRule> rules
) {
    /**
     * A single property access rule within a policy.
     *
     * @param propertyName  the property this rule applies to
     * @param readAllowed   whether reading is allowed
     * @param writeAllowed  whether writing is allowed
     * @param masking       masking strategy when reading
     * @param conditions    optional ABAC conditions that must be met
     */
    public record PropertyRule(
        String propertyName,
        boolean readAllowed,
        boolean writeAllowed,
        MaskingStrategy masking,
        List<PolicyCondition> conditions
    ) {}

    /**
     * An ABAC condition for a property rule.
     *
     * @param attribute  attribute name to evaluate (e.g., "operator.department")
     * @param operator   comparison operator ("equals", "contains", "in")
     * @param value      expected value
     */
    public record PolicyCondition(
        String attribute,
        String operator,
        String value
    ) {}
}

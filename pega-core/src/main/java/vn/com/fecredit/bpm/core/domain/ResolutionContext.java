package vn.com.fecredit.bpm.core.domain;

import java.util.List;
import java.util.UUID;

/**
 * Resolution Context — contains contextual information for rule resolution.
 * Includes tenant, ruleset stack (Application → Framework → System), and operator.
 */
public record ResolutionContext(
    UUID tenantId,
    List<RulesetStack> rulesetStack,
    String operatorId
) {}

package vn.com.fecredit.bpm.core.service;

import vn.com.fecredit.bpm.core.domain.ResolutionContext;
import vn.com.fecredit.bpm.core.domain.Rule;

import java.util.List;
import java.util.Optional;

/**
 * Rule Resolution Engine — Situational Layer Cake algorithm (B4.1).
 *
 * Resolution order:
 *   1. Exact match on className
 *   2. Pattern Inheritance (strip name segments right-to-left)
 *   3. Directed Inheritance (follow directedInheritance chain)
 *   4. Optional.empty()
 *
 * Shadowing Policy (B2.3, B6.1): stop at first class containing a matching rule.
 * Version Selection (B2.4): pick highest version with status AVAILABLE or CHECKED_IN.
 * Ruleset Priority (B4.2): APPLICATION > FRAMEWORK > SYSTEM.
 * Caching (B4.4): Caffeine cache with TTL 10 minutes.
 */
public interface RuleResolver {

    /**
     * Resolve a single rule using the 4-step Situational Layer Cake algorithm.
     */
    Optional<Rule> resolve(String className, String ruleName, String ruleType);

    /**
     * Resolve a single rule with explicit resolution context (tenant, ruleset stack).
     */
    Optional<Rule> resolve(ResolutionContext context, String className, String ruleName, String ruleType);

    /**
     * Find all rules applicable to a class (including inherited), respecting shadowing.
     */
    List<Rule> resolveAll(String className, String ruleType);

    /**
     * Invalidate cache for a specific rule key.
     */
    void invalidateCache(String className, String ruleName, String ruleType);

    /**
     * Invalidate all cache entries related to a class hierarchy change.
     */
    void invalidateClassHierarchy(String className);
}

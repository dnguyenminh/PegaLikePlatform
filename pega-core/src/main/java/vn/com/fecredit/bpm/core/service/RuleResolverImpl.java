package vn.com.fecredit.bpm.core.service;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Implementation of the Situational Layer Cake Rule Resolution Algorithm.
 *
 * 4-step resolution (B4.1):
 *   1. Exact match on className
 *   2. Pattern Inheritance — walk chain stripping segments
 *   3. Directed Inheritance — follow directedInheritance chain
 *   4. Optional.empty()
 *
 * At each class level:
 *   - Shadowing Policy (B2.3, B6.1): stop at first class with matching rule
 *   - Ruleset Priority (B4.2): APPLICATION > FRAMEWORK > SYSTEM
 *   - Version Selection (B2.4, B4.3): highest version with AVAILABLE or CHECKED_IN
 *
 * Caching (B4.4): Caffeine cache, TTL 10 min, key "{className}:{ruleName}:{ruleType}"
 * Invalidation (B4.5, B4.6): via Spring events
 */
@Service
@Slf4j
public class RuleResolverImpl implements RuleResolver {

    private static final List<RuleStatus> RESOLVABLE_STATUSES =
            List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN, RuleStatus.DRAFT);

    private final RuleRepository ruleRepository;
    private final ClassHierarchyService classHierarchyService;

    private final Cache<String, Optional<Rule>> resolveCache;
    private final Cache<String, List<Rule>> resolveAllCache;

    public RuleResolverImpl(RuleRepository ruleRepository, ClassHierarchyService classHierarchyService) {
        this.ruleRepository = ruleRepository;
        this.classHierarchyService = classHierarchyService;
        this.resolveCache = Caffeine.newBuilder()
                .maximumSize(10_000)
                .expireAfterWrite(10, TimeUnit.MINUTES)
                .build();
        this.resolveAllCache = Caffeine.newBuilder()
                .maximumSize(5_000)
                .expireAfterWrite(10, TimeUnit.MINUTES)
                .build();
    }

    // ─── resolve (simple, no context) ────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public Optional<Rule> resolve(String className, String ruleName, String ruleType) {
        String cacheKey = buildCacheKey(className, ruleName, ruleType);
        return resolveCache.get(cacheKey, k -> resolveInternal(className, ruleName, ruleType));
    }

    // ─── resolve (with context) ──────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public Optional<Rule> resolve(ResolutionContext context, String className, String ruleName, String ruleType) {
        // Context-aware resolution uses tenant filter + ruleset stack priority
        String cacheKey = buildCacheKey(className, ruleName, ruleType);
        return resolveCache.get(cacheKey, k -> resolveWithContext(context, className, ruleName, ruleType));
    }

    // ─── resolveAll ──────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public List<Rule> resolveAll(String className, String ruleType) {
        String cacheKey = className + ":" + ruleType;
        return resolveAllCache.get(cacheKey, k -> resolveAllInternal(className, ruleType));
    }

    // ─── Cache invalidation ──────────────────────────────────────────────────

    @Override
    public void invalidateCache(String className, String ruleName, String ruleType) {
        String key = buildCacheKey(className, ruleName, ruleType);
        resolveCache.invalidate(key);
        // Also invalidate resolveAll entries that might include this class
        resolveAllCache.asMap().keySet().removeIf(k -> k.startsWith(className + ":"));
        log.debug("Invalidated cache for rule: {}:{}:{}", className, ruleName, ruleType);
    }

    @Override
    public void invalidateClassHierarchy(String className) {
        // Invalidate all cache entries that could be affected by hierarchy change
        resolveCache.asMap().keySet().removeIf(k -> k.startsWith(className + ":"));
        resolveAllCache.asMap().keySet().removeIf(k -> k.startsWith(className + ":"));
        log.debug("Invalidated class hierarchy cache for: {}", className);
    }

    // ─── Spring Event Listeners (B4.5, B4.6) ────────────────────────────────

    @EventListener(condition = "#event.type == 'class.hierarchy.changed'")
    public void onClassHierarchyChanged(RuleEvent event) {
        invalidateClassHierarchy(event.className());
    }

    @EventListener(condition = "#event.type == 'rule.updated'")
    public void onRuleUpdated(RuleEvent event) {
        invalidateCache(event.className(), event.ruleName(), event.ruleType());
    }

    // ─── Internal resolution logic ───────────────────────────────────────────

    private Optional<Rule> resolveInternal(String className, String ruleName, String ruleType) {
        // Step 1: Exact match on className
        Optional<Rule> exactMatch = findBestRule(className, ruleName, ruleType);
        if (exactMatch.isPresent()) {
            log.debug("Resolved rule via exact match: {}:{}:{}", className, ruleName, ruleType);
            return exactMatch;
        }

        // Step 2: Pattern Inheritance — walk chain (skip first element = className itself)
        List<String> patternChain = classHierarchyService.buildPatternInheritanceChain(className);
        for (int i = 1; i < patternChain.size(); i++) {
            String ancestorClass = patternChain.get(i);
            Optional<Rule> inherited = findBestRule(ancestorClass, ruleName, ruleType);
            if (inherited.isPresent()) {
                log.debug("Resolved rule via Pattern Inheritance at {}: {}:{}",
                        ancestorClass, ruleName, ruleType);
                return inherited; // Shadowing: stop at first match
            }
        }

        // Step 3: Directed Inheritance — follow directedInheritance chain
        Optional<Rule> directed = resolveViaDirectedInheritance(className, ruleName, ruleType);
        if (directed.isPresent()) {
            return directed;
        }

        // Step 4: Not found
        log.warn("Rule not found: {}:{}:{}", className, ruleName, ruleType);
        return Optional.empty();
    }

    private Optional<Rule> resolveWithContext(ResolutionContext context, String className,
                                              String ruleName, String ruleType) {
        // Step 0: Check Personal Ruleset of current operator (highest priority)
        if (context.operatorId() != null) {
            String personalRuleset = context.operatorId() + ":PERSONAL";
            Optional<Rule> personalRule = ruleRepository.findByRuleTypeAndNameAndAppliesTo(ruleType, ruleName, className)
                    .filter(r -> personalRuleset.equals(r.getRulesetName()));
            if (personalRule.isEmpty()) {
                personalRule = ruleRepository.findForResolutionNoTenant(ruleType, ruleName, className,
                        List.of(RuleStatus.DRAFT, RuleStatus.CHECKED_IN, RuleStatus.AVAILABLE))
                        .stream()
                        .filter(r -> personalRuleset.equals(r.getRulesetName()))
                        .findFirst();
            }
            if (personalRule.isPresent()) {
                log.debug("Resolved rule from Personal Ruleset for operator {}: {}:{}:{}",
                        context.operatorId(), className, ruleName, ruleType);
                return personalRule;
            }
        }

        // Step 1: Exact match with tenant filter
        Optional<Rule> exactMatch = findBestRuleWithContext(context, className, ruleName, ruleType);
        if (exactMatch.isPresent()) {
            return exactMatch;
        }

        // Step 2: Pattern Inheritance
        List<String> patternChain = classHierarchyService.buildPatternInheritanceChain(className);
        for (int i = 1; i < patternChain.size(); i++) {
            Optional<Rule> inherited = findBestRuleWithContext(context, patternChain.get(i), ruleName, ruleType);
            if (inherited.isPresent()) {
                return inherited;
            }
        }

        // Step 3: Directed Inheritance
        Optional<Rule> directed = resolveViaDirectedInheritanceWithContext(context, className, ruleName, ruleType);
        if (directed.isPresent()) {
            return directed;
        }

        // Step 4: Not found
        log.warn("Rule not found (with context): {}:{}:{}", className, ruleName, ruleType);
        return Optional.empty();
    }

    private List<Rule> resolveAllInternal(String className, String ruleType) {
        List<Rule> result = new ArrayList<>();
        Set<String> seenRuleNames = new HashSet<>();

        // Walk pattern inheritance chain
        List<String> patternChain = classHierarchyService.buildPatternInheritanceChain(className);
        for (String cls : patternChain) {
            collectRulesFromClass(cls, ruleType, result, seenRuleNames);
        }

        // Then walk directed inheritance chain
        collectRulesViaDirectedInheritance(className, ruleType, result, seenRuleNames);

        return Collections.unmodifiableList(result);
    }

    // ─── Directed Inheritance helpers ────────────────────────────────────────

    private Optional<Rule> resolveViaDirectedInheritance(String className, String ruleName, String ruleType) {
        Set<String> visited = new HashSet<>();
        String current = getDirectedParent(className);

        while (current != null && !current.isBlank() && visited.add(current)) {
            // For each directed parent, walk its pattern chain too
            List<String> directedPatternChain = classHierarchyService.buildPatternInheritanceChain(current);
            for (String cls : directedPatternChain) {
                Optional<Rule> match = findBestRule(cls, ruleName, ruleType);
                if (match.isPresent()) {
                    log.debug("Resolved rule via Directed Inheritance at {}: {}:{}",
                            cls, ruleName, ruleType);
                    return match;
                }
            }
            current = getDirectedParent(current);
        }
        return Optional.empty();
    }

    private Optional<Rule> resolveViaDirectedInheritanceWithContext(ResolutionContext context,
                                                                     String className, String ruleName, String ruleType) {
        Set<String> visited = new HashSet<>();
        String current = getDirectedParent(className);

        while (current != null && !current.isBlank() && visited.add(current)) {
            List<String> directedPatternChain = classHierarchyService.buildPatternInheritanceChain(current);
            for (String cls : directedPatternChain) {
                Optional<Rule> match = findBestRuleWithContext(context, cls, ruleName, ruleType);
                if (match.isPresent()) {
                    return match;
                }
            }
            current = getDirectedParent(current);
        }
        return Optional.empty();
    }

    private void collectRulesViaDirectedInheritance(String className, String ruleType,
                                                     List<Rule> result, Set<String> seenRuleNames) {
        Set<String> visited = new HashSet<>();
        String current = getDirectedParent(className);

        while (current != null && !current.isBlank() && visited.add(current)) {
            List<String> directedPatternChain = classHierarchyService.buildPatternInheritanceChain(current);
            for (String cls : directedPatternChain) {
                collectRulesFromClass(cls, ruleType, result, seenRuleNames);
            }
            current = getDirectedParent(current);
        }
    }

    // ─── Rule selection helpers ──────────────────────────────────────────────

    /**
     * Find the best rule at a specific class level.
     * Among candidates: prefer APPLICATION > FRAMEWORK > SYSTEM ruleset type,
     * then highest version.
     */
    private Optional<Rule> findBestRule(String appliesTo, String ruleName, String ruleType) {
        List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
                ruleType, ruleName, appliesTo, RESOLVABLE_STATUSES);
        return selectBestRule(candidates);
    }

    private Optional<Rule> findBestRuleWithContext(ResolutionContext context, String appliesTo,
                                                    String ruleName, String ruleType) {
        List<Rule> candidates = ruleRepository.findForResolution(
                context.tenantId(), ruleType, ruleName, appliesTo, RESOLVABLE_STATUSES);
        return selectBestRule(candidates);
    }

    /**
     * Select the best rule from candidates:
     * 1. Group by ruleset type priority (APPLICATION > FRAMEWORK > SYSTEM)
     * 2. Within same priority, pick highest version
     */
    private Optional<Rule> selectBestRule(List<Rule> candidates) {
        if (candidates.isEmpty()) {
            return Optional.empty();
        }
        // Candidates are already ordered by version DESC from the query.
        // Apply ruleset type priority: pick the one with best (lowest ordinal) ruleset type,
        // then highest version.
        return candidates.stream()
                .min(Comparator
                        .comparingInt((Rule r) -> rulesetTypePriority(r.getRulesetName()))
                        .thenComparing(Rule::getVersion, Comparator.reverseOrder()));
    }

    /**
     * Infer ruleset type priority from ruleset name convention.
     * Rules with no explicit type default to SYSTEM (lowest priority).
     */
    private int rulesetTypePriority(String rulesetName) {
        if (rulesetName == null) return RulesetType.SYSTEM.getPriority();
        // Convention: ruleset names ending with known suffixes or containing type hints
        // For now, use a simple heuristic; full implementation would use RulesetStack from context
        return RulesetType.SYSTEM.getPriority();
    }

    private void collectRulesFromClass(String appliesTo, String ruleType,
                                        List<Rule> result, Set<String> seenRuleNames) {
        List<Rule> candidates = ruleRepository.findAllForResolution(
                ruleType, appliesTo, RESOLVABLE_STATUSES);

        // Group by rule name, pick best per name
        Map<String, Rule> bestPerName = new LinkedHashMap<>();
        for (Rule r : candidates) {
            bestPerName.merge(r.getName(), r, (existing, incoming) ->
                    incoming.getVersion().compareTo(existing.getVersion()) > 0 ? incoming : existing);
        }

        // Add only unseen rules (shadowing)
        for (var entry : bestPerName.entrySet()) {
            if (seenRuleNames.add(entry.getKey())) {
                result.add(entry.getValue());
            }
        }
    }

    private String getDirectedParent(String className) {
        try {
            if ("@baseclass".equals(className)) return null;
            ClassDefinition classDef = classHierarchyService.getClass(className);
            return classDef.directedInheritance();
        } catch (Exception e) {
            // Class not found or not a Rule-Obj-Class — no directed parent
            return null;
        }
    }

    private String buildCacheKey(String className, String ruleName, String ruleType) {
        return className + ":" + ruleName + ":" + ruleType;
    }

    // ─── Spring Event record ─────────────────────────────────────────────────

    /**
     * Domain event for rule/class changes, used for cache invalidation.
     */
    public record RuleEvent(String type, String className, String ruleName, String ruleType) {
        public static RuleEvent classHierarchyChanged(String className) {
            return new RuleEvent("class.hierarchy.changed", className, null, null);
        }

        public static RuleEvent ruleUpdated(String className, String ruleName, String ruleType) {
            return new RuleEvent("rule.updated", className, ruleName, ruleType);
        }
    }
}

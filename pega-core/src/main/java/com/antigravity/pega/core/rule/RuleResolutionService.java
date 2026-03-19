package com.antigravity.pega.core.rule;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.function.Function;

/**
 * Implements the Pega Situational Layer Cake Rule Resolution Algorithm.
 *
 * Resolution order:
 *   1. Current Class
 *   2. Pattern Inheritance: A-B-C → A-B → A
 *   3. @baseclass
 *
 * Tie-breaking rules:
 *   - Highest version wins within the same class
 *   - Shadowing: child class overrides parent class (first match wins)
 *
 * Results are cached with Caffeine (TTL = 30 min, max 10,000 entries).
 */
@Service
public class RuleResolutionService {

    private final Cache<String, Optional<?>> cache = Caffeine.newBuilder()
            .maximumSize(10_000)
            .expireAfterWrite(30, TimeUnit.MINUTES)
            .build();

    /**
     * Resolve a single rule by class + name using the Situational Layer Cake algorithm.
     *
     * @param className    Starting class for resolution (e.g. "Work-Cover-Loan")
     * @param ruleName     Name of the rule to find
     * @param ruleType     Expected rule type (used as part of cache key)
     * @param repositoryFn Function that returns all rules for a given class name
     * @return The best-matching rule, or empty if not found
     */
    public <T extends BaseRule> Optional<T> resolve(
            String className,
            String ruleName,
            Class<T> ruleType,
            Function<String, List<T>> repositoryFn
    ) {
        String cacheKey = className + ":" + ruleName + ":" + ruleType.getSimpleName();

        @SuppressWarnings("unchecked")
        Optional<T> cached = (Optional<T>) cache.getIfPresent(cacheKey);
        if (cached != null) return cached;

        Optional<T> result = resolveInternal(className, ruleName, repositoryFn);
        cache.put(cacheKey, result);
        return result;
    }

    private <T extends BaseRule> Optional<T> resolveInternal(
            String className,
            String ruleName,
            Function<String, List<T>> repositoryFn
    ) {
        List<String> classHierarchy = buildPatternInheritanceChain(className);

        for (String cls : classHierarchy) {
            List<T> candidates = repositoryFn.apply(cls);
            Optional<T> match = candidates.stream()
                    .filter(r -> r.getName().equals(ruleName))
                    .max(Comparator.comparing(BaseRule::getVersion));
            if (match.isPresent()) return match;
        }
        return Optional.empty();
    }

    /**
     * Resolve all rules for a class hierarchy.
     *
     * Behavior:
     * - For each class in the pattern-inheritance chain (child -> parent -> base),
     *   pick the highest-version rule for each ruleKey within that class.
     * - Then iterate classes in order and add rules unless already shadowed by a child.
     */
    public <T extends BaseRule> List<T> resolveAll(
            String className,
            Function<String, List<T>> repositoryFn
    ) {
        List<String> classHierarchy = buildPatternInheritanceChain(className);
        List<T> allRules = new ArrayList<>();
        Set<String> seenRuleKeys = new HashSet<>();

        for (String cls : classHierarchy) {
            List<T> candidates = repositoryFn.apply(cls);
            // Select highest-version candidate per ruleKey within this class
            Map<String, T> bestForClass = new LinkedHashMap<>();
            for (T rule : candidates) {
                String key = rule.getRuleKey();
                if (!bestForClass.containsKey(key) ||
                        compareVersion(rule.getVersion(), bestForClass.get(key).getVersion()) > 0) {
                    bestForClass.put(key, rule);
                }
            }
            // Add class-level winners in encountered order unless shadowed
            for (T rule : bestForClass.values()) {
                if (!seenRuleKeys.contains(rule.getRuleKey())) {
                    allRules.add(rule);
                    seenRuleKeys.add(rule.getRuleKey());
                }
            }
        }
        return allRules;
    }

    /**
     * Compare two version strings like "01-01-02". Returns >0 if v1>v2, 0 if equal, <0 if v1<v2.
     */
    private int compareVersion(String v1, String v2) {
        if (v1 == null && v2 == null) return 0;
        if (v1 == null) return -1;
        if (v2 == null) return 1;
        String[] a = v1.split("[^0-9]+");
        String[] b = v2.split("[^0-9]+");
        int n = Math.max(a.length, b.length);
        for (int i = 0; i < n; i++) {
            int ai = i < a.length && !a[i].isEmpty() ? Integer.parseInt(a[i]) : 0;
            int bi = i < b.length && !b[i].isEmpty() ? Integer.parseInt(b[i]) : 0;
            if (ai != bi) return Integer.compare(ai, bi);
        }
        return 0;
    }

    /**
     * Build the Pattern Inheritance chain for a class name.
     * Example: "Work-Cover-Loan" → ["Work-Cover-Loan", "Work-Cover", "Work", "@baseclass"]
     */
    public List<String> buildPatternInheritanceChain(String className) {
        List<String> chain = new ArrayList<>();
        chain.add(className);

        String current = className;
        while (current.contains("-")) {
            int lastDash = current.lastIndexOf('-');
            current = current.substring(0, lastDash);
            chain.add(current);
        }
        chain.add("@baseclass");
        return chain;
    }

    /**
     * Invalidate all cache entries for a specific class + rule combination.
     */
    public void invalidateCache(String className, String ruleName) {
        String prefix = className + ":" + ruleName;
        cache.asMap().keySet().removeIf(k -> k.startsWith(prefix));
    }

    /**
     * Invalidate the entire rule resolution cache.
     */
    public void invalidateAll() {
        cache.invalidateAll();
    }
}

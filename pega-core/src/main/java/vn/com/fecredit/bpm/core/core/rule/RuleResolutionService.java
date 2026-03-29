package vn.com.fecredit.bpm.core.core.rule;

import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Function;

/**
 * Core Rule Resolution Service implementing Pega's Situational Layer Cake algorithm.
 * Resolves rules by walking the class hierarchy (child → parent) and applying shadowing:
 * a child-class rule with the same name shadows the parent-class rule.
 */
@Service
public class RuleResolutionService {

    private final Map<String, List<? extends BaseRule>> cache = new ConcurrentHashMap<>();

    /**
     * Resolve all rules for a given class, walking the class hierarchy.
     * Child-class rules shadow parent-class rules with the same name.
     *
     * @param className    the starting class (most specific)
     * @param repositoryFn function that returns rules for a given class name
     * @return resolved list of rules (shadowed)
     */
    public <T extends BaseRule> List<T> resolveAll(String className, Function<String, List<T>> repositoryFn) {
        Map<String, T> resolved = new LinkedHashMap<>();
        List<String> hierarchy = buildClassHierarchy(className);

        // Walk from most specific (child) to least specific (parent)
        for (String cls : hierarchy) {
            List<T> rules = repositoryFn.apply(cls);
            for (T rule : rules) {
                // Child shadows parent: only add if not already present
                resolved.putIfAbsent(rule.getName(), rule);
            }
        }

        return new ArrayList<>(resolved.values());
    }

    /**
     * Build class hierarchy by splitting on '-' delimiter.
     * E.g., "A-B-C" → ["A-B-C", "A-B", "A"]
     */
    private List<String> buildClassHierarchy(String className) {
        List<String> hierarchy = new ArrayList<>();
        String current = className;
        hierarchy.add(current);

        while (current.contains("-")) {
            current = current.substring(0, current.lastIndexOf('-'));
            hierarchy.add(current);
        }

        return hierarchy;
    }

    /**
     * Invalidate all cached resolutions.
     */
    public void invalidateAll() {
        cache.clear();
    }

    /**
     * Resolve a single rule by name, walking the pattern inheritance chain.
     * Returns the first match (shadowing), preferring highest version.
     */
    public <T extends BaseRule> Optional<T> resolve(String className, String ruleName,
                                                     Class<T> ruleType,
                                                     Function<String, List<T>> repositoryFn) {
        List<String> chain = buildPatternInheritanceChain(className);
        for (String cls : chain) {
            List<T> rules = repositoryFn.apply(cls);
            List<T> matching = rules.stream()
                    .filter(r -> r.getName().equals(ruleName))
                    .sorted(Comparator.comparing(BaseRule::getVersion).reversed())
                    .toList();
            if (!matching.isEmpty()) {
                return Optional.of(matching.getFirst());
            }
        }
        return Optional.empty();
    }

    /**
     * Build pattern inheritance chain: strip last segment iteratively, end with @baseclass.
     * E.g., "Work-Cover-Loan" → ["Work-Cover-Loan", "Work-Cover", "Work", "@baseclass"]
     */
    public List<String> buildPatternInheritanceChain(String className) {
        if (className == null || className.isBlank() || "@baseclass".equals(className)) {
            return List.of("@baseclass");
        }
        List<String> chain = new ArrayList<>();
        String current = className;
        chain.add(current);
        while (current.contains("-")) {
            current = current.substring(0, current.lastIndexOf('-'));
            chain.add(current);
        }
        if (!chain.getLast().equals("@baseclass")) {
            chain.add("@baseclass");
        }
        return Collections.unmodifiableList(chain);
    }

    /**
     * Invalidate cache for a specific class/rule combination.
     */
    public void invalidateCache(String className, String ruleName) {
        cache.remove(className + ":" + ruleName);
    }
}

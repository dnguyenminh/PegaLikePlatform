package vn.com.fecredit.bpm.core.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.core.core.rule.RuleResolutionService;
import vn.com.fecredit.bpm.core.domain.DataTransformRule;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Rule Resolution (Situational Layer Cake).
 *
 * **Validates: Requirements 2.9**
 */
class RuleResolutionPropertyTest {

    private final RuleResolutionService service = new RuleResolutionService();

    /**
     * P1 — Shadowing: child class rule shadows parent class rule with same name.
     *
     * Given class hierarchy A-B (child) → A (parent), when both define a rule
     * with the same name, resolveAll() must return the child (A-B) version only.
     *
     * **Validates: Requirements 2.9**
     */
    @Property(tries = 100)
    void shadowingProperty(
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String parentName,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String childSuffix,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String ruleName
    ) {
        String parent = parentName;
        String child = parentName + "-" + childSuffix;

        // Both rules have the same name — child should shadow parent
        DataTransformRule parentRule = DataTransformRule.builder()
                .name(ruleName).className(parent).ruleset("Base").version("01-01-01").build();
        DataTransformRule childRule = DataTransformRule.builder()
                .name(ruleName).className(child).ruleset("App").version("01-01-01").build();

        List<DataTransformRule> result = service.resolveAll(child, cls -> {
            if (cls.equals(child)) return List.of(childRule);
            if (cls.equals(parent)) return List.of(parentRule);
            return List.of();
        });

        // The rule name appears only once (shadowed), and it belongs to the child class
        long matchingRules = result.stream()
                .filter(r -> r.getName().equals(ruleName))
                .count();
        assertThat(matchingRules)
                .as("Rule '%s' must appear exactly once (child shadows parent)", ruleName)
                .isEqualTo(1);

        DataTransformRule resolved = result.stream()
                .filter(r -> r.getName().equals(ruleName))
                .findFirst()
                .orElseThrow();
        assertThat(resolved.getClassName())
                .as("Resolved rule must come from child class '%s', not parent '%s'", child, parent)
                .isEqualTo(child);
    }

    /**
     * P2 — Determinism: calling resolveAll() twice with the same inputs returns identical results.
     *
     * **Validates: Requirements 2.9**
     */
    @Property(tries = 100)
    void determinismProperty(
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String className,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String ruleName
    ) {
        // Invalidate cache between calls to test pure determinism (not cache hits)
        service.invalidateAll();

        DataTransformRule rule = DataTransformRule.builder()
                .name(ruleName).className(className).ruleset("Base").version("01-01-01").build();

        List<DataTransformRule> result1 = service.resolveAll(className, cls ->
                cls.equals(className) ? List.of(rule) : List.of());

        service.invalidateAll();

        List<DataTransformRule> result2 = service.resolveAll(className, cls ->
                cls.equals(className) ? List.of(rule) : List.of());

        assertThat(result1).hasSameSizeAs(result2);
        for (int i = 0; i < result1.size(); i++) {
            assertThat(result1.get(i).getName())
                    .as("Rule at index %d must have same name in both calls", i)
                    .isEqualTo(result2.get(i).getName());
        }
    }
}

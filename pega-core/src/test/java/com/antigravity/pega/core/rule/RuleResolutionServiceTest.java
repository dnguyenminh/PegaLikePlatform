package com.antigravity.pega.core.rule;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Unit tests for RuleResolutionService — Situational Layer Cake algorithm.
 *
 * Covers:
 *  1. Resolve from current class
 *  2. Pattern Inheritance fallback to parent class
 *  3. Shadowing: child class overrides parent
 *  4. Highest version wins within the same class
 *  5. Returns empty when rule not found anywhere
 *  6. Correct pattern inheritance chain construction
 *  7. Cache invalidation forces re-resolution from repository
 */
class RuleResolutionServiceTest {

    private RuleResolutionService service;

    /** Minimal BaseRule implementation for testing. */
    record TestRule(String name, String className, String ruleset, String version) implements BaseRule {
        public String getName()      { return name; }
        public String getClassName() { return className; }
        public String getRuleset()   { return ruleset; }
        public String getVersion()   { return version; }
    }

    @BeforeEach
    void setUp() {
        service = new RuleResolutionService();
    }

    // ─── 1. Resolve from current class ───────────────────────────────────────

    @Test
    void shouldResolveFromCurrentClass() {
        var rule = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-01-01");

        Optional<TestRule> result = service.resolve(
                "Work-Cover-Loan", "MyRule", TestRule.class,
                cls -> cls.equals("Work-Cover-Loan") ? List.of(rule) : List.of());

        assertThat(result).isPresent().contains(rule);
    }

    // ─── 2. Pattern Inheritance fallback ─────────────────────────────────────

    @Test
    void shouldFallbackToParentClass() {
        var parentRule = new TestRule("MyRule", "Work-Cover", "MyApp", "01-01-01");

        Optional<TestRule> result = service.resolve(
                "Work-Cover-Loan", "MyRule", TestRule.class,
                cls -> cls.equals("Work-Cover") ? List.of(parentRule) : List.of());

        assertThat(result).isPresent().contains(parentRule);
    }

    @Test
    void shouldFallbackToBaseclass() {
        var baseRule = new TestRule("MyRule", "@baseclass", "MyApp", "01-01-01");

        Optional<TestRule> result = service.resolve(
                "Work-Cover-Loan", "MyRule", TestRule.class,
                cls -> cls.equals("@baseclass") ? List.of(baseRule) : List.of());

        assertThat(result).isPresent().contains(baseRule);
    }

    // ─── 3. Shadowing: child overrides parent ─────────────────────────────────

    @Test
    void shouldPreferChildClassOverParent() {
        var childRule  = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-01-01");
        var parentRule = new TestRule("MyRule", "Work-Cover",      "MyApp", "01-01-01");

        Optional<TestRule> result = service.resolve(
                "Work-Cover-Loan", "MyRule", TestRule.class,
                cls -> switch (cls) {
                    case "Work-Cover-Loan" -> List.of(childRule);
                    case "Work-Cover"      -> List.of(parentRule);
                    default                -> List.of();
                });

        assertThat(result).isPresent().contains(childRule);
    }

    // ─── 4. Highest version wins ──────────────────────────────────────────────

    @Test
    void shouldSelectHighestVersion() {
        var v1 = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-01-01");
        var v2 = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-02-01");

        Optional<TestRule> result = service.resolve(
                "Work-Cover-Loan", "MyRule", TestRule.class,
                cls -> cls.equals("Work-Cover-Loan") ? List.of(v1, v2) : List.of());

        assertThat(result).isPresent();
        assertThat(result.get().version()).isEqualTo("01-02-01");
    }

    // ─── 5. Not found ─────────────────────────────────────────────────────────

    @Test
    void shouldReturnEmptyWhenNotFound() {
        Optional<TestRule> result = service.resolve(
                "Work-Cover-Loan", "NonExistentRule", TestRule.class,
                cls -> List.of());

        assertThat(result).isEmpty();
    }

    // ─── 6. Pattern inheritance chain ─────────────────────────────────────────

    @Test
    void shouldBuildCorrectPatternInheritanceChain() {
        List<String> chain = service.buildPatternInheritanceChain("Work-Cover-Loan");

        assertThat(chain).containsExactly("Work-Cover-Loan", "Work-Cover", "Work", "@baseclass");
    }

    @Test
    void shouldBuildChainForSingleSegmentClass() {
        List<String> chain = service.buildPatternInheritanceChain("Work");

        assertThat(chain).containsExactly("Work", "@baseclass");
    }

    // ─── 7. Cache invalidation ────────────────────────────────────────────────

    @Test
    void shouldInvalidateCacheAndReResolve() {
        var rule1 = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-01-01");
        var rule2 = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-02-01");
        int[] callCount = {0};

        // First resolve — caches rule1
        service.resolve("Work-Cover-Loan", "MyRule", TestRule.class, cls -> {
            callCount[0]++;
            return cls.equals("Work-Cover-Loan") ? List.of(rule1) : List.of();
        });

        // Invalidate
        service.invalidateCache("Work-Cover-Loan", "MyRule");

        // Second resolve — must call repository again
        Optional<TestRule> result = service.resolve("Work-Cover-Loan", "MyRule", TestRule.class, cls -> {
            callCount[0]++;
            return cls.equals("Work-Cover-Loan") ? List.of(rule2) : List.of();
        });

        assertThat(callCount[0]).isGreaterThan(1);
        assertThat(result).isPresent();
        assertThat(result.get().version()).isEqualTo("01-02-01");
    }

    @Test
    void shouldReturnCachedResultOnSecondCall() {
        var rule = new TestRule("MyRule", "Work-Cover-Loan", "MyApp", "01-01-01");
        int[] callCount = {0};

        // First call — populates cache (traverses the full chain)
        service.resolve("Work-Cover-Loan", "MyRule", TestRule.class, cls -> {
            callCount[0]++;
            return cls.equals("Work-Cover-Loan") ? List.of(rule) : List.of();
        });

        int callsAfterFirst = callCount[0];
        assertThat(callsAfterFirst).isGreaterThan(0);

        // Second call — should hit cache, repository NOT called again
        service.resolve("Work-Cover-Loan", "MyRule", TestRule.class, cls -> {
            callCount[0]++;
            return cls.equals("Work-Cover-Loan") ? List.of(rule) : List.of();
        });

        // callCount must not have increased on the second resolve
        assertThat(callCount[0]).isEqualTo(callsAfterFirst);
    }
}

package vn.com.fecredit.bpm.core.service;

import net.jqwik.api.*;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Class Hierarchy Reachability.
 *
 * <p><b>Property 9: Class Hierarchy Reachability</b> — Mọi class đều phải đến được
 * {@code @baseclass} qua inheritance chain.</p>
 *
 * <p><b>Validates: Requirements B1.1, B1.2, B1.3</b></p>
 */
class ClassHierarchyReachabilityPropertyTest {

    private final ClassHierarchyService service = createService();

    // ── Arbitraries ──────────────────────────────────────────────────────────

    /**
     * Generates a single non-empty alpha segment (no dashes).
     */
    @Provide
    Arbitrary<String> segment() {
        return Arbitraries.strings()
                .alpha()
                .ofMinLength(1)
                .ofMaxLength(12);
    }

    /**
     * Generates a class name with 1-6 segments joined by '-'.
     */
    @Provide
    Arbitrary<String> className() {
        return segment().list().ofMinSize(1).ofMaxSize(6)
                .map(segments -> String.join("-", segments));
    }

    /**
     * Generates a multi-segment class name (2+ segments, guaranteed to contain '-').
     */
    @Provide
    Arbitrary<String> multiSegmentClassName() {
        return segment().list().ofMinSize(2).ofMaxSize(6)
                .map(segments -> String.join("-", segments));
    }

    // ── Property 9a: @baseclass is always reachable ──────────────────────────

    /**
     * <b>Property 9a: @baseclass is always reachable from any class</b>
     *
     * <p>For any generated class name, the pattern inheritance chain must
     * contain {@code @baseclass}, proving that every class can reach the
     * root ancestor.</p>
     *
     * <p><b>Validates: Requirements B1.1</b></p>
     */
    @Property(tries = 200)
    void baseclassAlwaysReachable(@ForAll("className") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        assertThat(chain)
                .as("Chain for '%s' must contain @baseclass", name)
                .contains(ClassHierarchyService.BASE_CLASS);
    }

    // ── Property 9b: Sub-chain reachability (transitive closure) ─────────────

    /**
     * <b>Property 9b: For any class in the chain, its own chain also reaches @baseclass</b>
     *
     * <p>For any intermediate class in the inheritance chain, building a new chain
     * from that class must also terminate at {@code @baseclass}. This verifies
     * the transitive closure property of the hierarchy.</p>
     *
     * <p><b>Validates: Requirements B1.2, B1.3</b></p>
     */
    @Property(tries = 200)
    void subChainAlsoReachesBaseclass(@ForAll("multiSegmentClassName") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        for (String intermediate : chain) {
            List<String> subChain = service.buildPatternInheritanceChain(intermediate);

            assertThat(subChain)
                    .as("Sub-chain for intermediate '%s' (from chain of '%s') must contain @baseclass",
                            intermediate, name)
                    .contains(ClassHierarchyService.BASE_CLASS);

            assertThat(subChain.getLast())
                    .as("Sub-chain for '%s' must end with @baseclass", intermediate)
                    .isEqualTo(ClassHierarchyService.BASE_CLASS);
        }
    }

    // ── Property 9c: No infinite loops (chain is finite and acyclic) ─────────

    /**
     * <b>Property 9c: No infinite loops — chain has no duplicate entries</b>
     *
     * <p>The pattern inheritance chain must be strictly decreasing in length
     * (each step strips a segment), so there must be no duplicate entries,
     * proving no cycles exist.</p>
     *
     * <p><b>Validates: Requirements B1.1, B1.2</b></p>
     */
    @Property(tries = 200)
    void chainHasNoDuplicates(@ForAll("className") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        Set<String> seen = new HashSet<>();
        for (String element : chain) {
            boolean added = seen.add(element);
            assertThat(added)
                    .as("Chain for '%s' must not contain duplicate '%s'", name, element)
                    .isTrue();
        }

        assertThat(seen).hasSameSizeAs(chain);
    }

    // ── Property 9d: Chain is strictly decreasing in segment count ───────────

    /**
     * <b>Property 9d: Chain elements are strictly decreasing in segment count</b>
     *
     * <p>Each successive element in the chain (before {@code @baseclass}) must have
     * strictly fewer dash-separated segments than the previous one. This structural
     * property guarantees termination and prevents infinite loops.</p>
     *
     * <p><b>Validates: Requirements B1.1, B1.3</b></p>
     */
    @Property(tries = 200)
    void chainIsStrictlyDecreasingInSegments(@ForAll("multiSegmentClassName") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        // Check all elements before @baseclass are strictly decreasing
        for (int i = 0; i < chain.size() - 2; i++) {
            String current = chain.get(i);
            String next = chain.get(i + 1);

            long currentSegments = countSegments(current);
            long nextSegments = countSegments(next);

            assertThat(nextSegments)
                    .as("Segment count of '%s' (%d) must be less than '%s' (%d)",
                            next, nextSegments, current, currentSegments)
                    .isLessThan(currentSegments);
        }
    }

    // ── Property 9e: Sub-chain is a suffix of the parent chain ───────────────

    /**
     * <b>Property 9e: Building a chain from any intermediate class produces a suffix of the original chain</b>
     *
     * <p>If we pick any element from the chain and build a new chain from it,
     * the result must be a suffix (tail) of the original chain. This confirms
     * the hierarchy is consistent and deterministic.</p>
     *
     * <p><b>Validates: Requirements B1.2, B1.3</b></p>
     */
    @Property(tries = 200)
    void subChainIsSuffixOfParentChain(@ForAll("multiSegmentClassName") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        for (int i = 0; i < chain.size(); i++) {
            String intermediate = chain.get(i);
            List<String> subChain = service.buildPatternInheritanceChain(intermediate);
            List<String> expectedSuffix = chain.subList(i, chain.size());

            assertThat(subChain)
                    .as("Sub-chain from '%s' must equal suffix of parent chain starting at index %d",
                            intermediate, i)
                    .isEqualTo(expectedSuffix);
        }
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private static long countSegments(String className) {
        if (className == null || className.isEmpty()) return 0;
        return className.chars().filter(c -> c == '-').count() + 1;
    }

    /**
     * Creates a ClassHierarchyService with null dependencies since
     * buildPatternInheritanceChain is a pure function that doesn't use them.
     */
    private static ClassHierarchyService createService() {
        return new ClassHierarchyService(null, null);
    }
}

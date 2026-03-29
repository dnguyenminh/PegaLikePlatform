package vn.com.fecredit.bpm.core.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Pattern Inheritance Chain Correctness.
 *
 * <p><b>Property 10: Pattern Inheritance Chain Correctness</b> — Chain phải strip segment cuối,
 * kết thúc bằng {@code @baseclass}.</p>
 *
 * <p><b>Validates: Requirements B2.1</b></p>
 */
class PatternInheritanceChainPropertyTest {

    private final ClassHierarchyService service = createService();

    // ── Arbitraries ──────────────────────────────────────────────────────────

    /**
     * Generates a single non-empty segment (alphanumeric, no dashes).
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
     * Example: "Seg1-Seg2-Seg3"
     */
    @Provide
    Arbitrary<String> className() {
        return segment().list().ofMinSize(1).ofMaxSize(6)
                .map(segments -> String.join("-", segments));
    }

    /**
     * Generates a class name with exactly 2+ segments (guaranteed to contain '-').
     */
    @Provide
    Arbitrary<String> multiSegmentClassName() {
        return segment().list().ofMinSize(2).ofMaxSize(6)
                .map(segments -> String.join("-", segments));
    }

    // ── Property 10a: Chain starts with original className ───────────────────

    /**
     * <b>Property 10a: Chain starts with the original className</b>
     *
     * <p>For any generated class name, the first element of the pattern inheritance
     * chain must be the original class name itself.</p>
     *
     * <p><b>Validates: Requirements B2.1</b></p>
     */
    @Property(tries = 200)
    void chainStartsWithOriginalClassName(@ForAll("className") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        assertThat(chain)
                .as("Chain for '%s' must not be empty", name)
                .isNotEmpty();

        assertThat(chain.getFirst())
                .as("Chain for '%s' must start with the original class name", name)
                .isEqualTo(name);
    }

    // ── Property 10b: Chain ends with @baseclass ─────────────────────────────

    /**
     * <b>Property 10b: Chain always ends with @baseclass</b>
     *
     * <p>For any generated class name, the last element of the pattern inheritance
     * chain must always be {@code @baseclass}.</p>
     *
     * <p><b>Validates: Requirements B2.1</b></p>
     */
    @Property(tries = 200)
    void chainEndsWithBaseclass(@ForAll("className") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        assertThat(chain.getLast())
                .as("Chain for '%s' must end with @baseclass", name)
                .isEqualTo(ClassHierarchyService.BASE_CLASS);
    }

    // ── Property 10c: Each intermediate strips last segment ──────────────────

    /**
     * <b>Property 10c: Each intermediate element strips the last '-' segment</b>
     *
     * <p>For a multi-segment class name, each element in the chain (excluding the last
     * {@code @baseclass}) must be the previous element with the last dash-separated
     * segment removed.</p>
     *
     * <p><b>Validates: Requirements B2.1</b></p>
     */
    @Property(tries = 200)
    void eachIntermediateStripsLastSegment(@ForAll("multiSegmentClassName") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        // Check consecutive pairs (excluding the final @baseclass transition)
        for (int i = 0; i < chain.size() - 2; i++) {
            String current = chain.get(i);
            String next = chain.get(i + 1);

            int lastDash = current.lastIndexOf('-');
            if (lastDash > 0) {
                String expectedNext = current.substring(0, lastDash);
                assertThat(next)
                        .as("Element after '%s' must be '%s' (strip last segment)", current, expectedNext)
                        .isEqualTo(expectedNext);
            }
        }
    }

    // ── Property 10d: Chain length = number of '-' segments + 2 ──────────────

    /**
     * <b>Property 10d: Chain length equals number of '-' segments + 2</b>
     *
     * <p>For a class name with N dash-separated segments, the chain must contain
     * exactly N + 1 elements: the original name, N-1 intermediate stripped names,
     * the single-segment root, and {@code @baseclass}. Total = N + 1.</p>
     *
     * <p><b>Validates: Requirements B2.1</b></p>
     */
    @Property(tries = 200)
    void chainLengthEqualsSegmentCountPlusOne(@ForAll("className") String name) {
        List<String> chain = service.buildPatternInheritanceChain(name);

        long dashCount = name.chars().filter(c -> c == '-').count();
        // chain = [original, stripped..., single-segment-root, @baseclass]
        // number of elements before @baseclass = dashCount + 1 (original + dashCount intermediates)
        // total = dashCount + 1 + 1 (@baseclass) = dashCount + 2
        int expectedLength = (int) dashCount + 2;

        assertThat(chain)
                .as("Chain for '%s' (with %d dashes) must have length %d", name, dashCount, expectedLength)
                .hasSize(expectedLength);
    }

    // ── Property 10e: @baseclass input returns singleton chain ───────────────

    /**
     * <b>Property 10e: @baseclass returns singleton chain</b>
     *
     * <p>When the input is {@code @baseclass} itself, the chain must contain
     * exactly one element: {@code @baseclass}.</p>
     *
     * <p><b>Validates: Requirements B2.1</b></p>
     */
    @Property(tries = 100)
    void baseclassReturnsSingletonChain() {
        List<String> chain = service.buildPatternInheritanceChain(ClassHierarchyService.BASE_CLASS);

        assertThat(chain)
                .as("Chain for @baseclass must be singleton [@baseclass]")
                .containsExactly(ClassHierarchyService.BASE_CLASS);
    }

    // ── Helper ───────────────────────────────────────────────────────────────

    /**
     * Creates a ClassHierarchyService with null dependencies since
     * buildPatternInheritanceChain is a pure function that doesn't use them.
     */
    private static ClassHierarchyService createService() {
        return new ClassHierarchyService(null, null);
    }
}

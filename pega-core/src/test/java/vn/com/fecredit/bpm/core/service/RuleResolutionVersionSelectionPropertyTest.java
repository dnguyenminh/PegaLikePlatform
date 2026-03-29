package vn.com.fecredit.bpm.core.service;

import net.jqwik.api.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

/**
 * Property-Based Tests for Rule Resolution Version Selection.
 *
 * <p><b>Property 12: Rule Resolution Version Selection</b> — Phải chọn version cao nhất
 * có status AVAILABLE hoặc CHECKED_IN.</p>
 *
 * <p><b>Validates: Requirements B2.4</b></p>
 */
class RuleResolutionVersionSelectionPropertyTest {

    private static final List<RuleStatus> RESOLVABLE = List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> className() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(8);
    }

    @Provide
    Arbitrary<String> ruleName() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(10);
    }

    @Provide
    Arbitrary<String> ruleType() {
        return Arbitraries.of("Rule-Obj-Flow", "Rule-HTML-Section", "Rule-Obj-Activity");
    }

    /**
     * Generates a valid version string in MM.mm.pp format (01-99 for each part).
     */
    @Provide
    Arbitrary<String> version() {
        return Arbitraries.integers().between(1, 99).list().ofSize(3)
                .map(parts -> String.format("%02d.%02d.%02d", parts.get(0), parts.get(1), parts.get(2)));
    }

    /**
     * Generates a list of 2-5 distinct version strings.
     */
    @Provide
    Arbitrary<List<String>> distinctVersions() {
        return version().set().ofMinSize(2).ofMaxSize(5)
                .map(s -> new ArrayList<>(s));
    }

    @Provide
    Arbitrary<RuleStatus> resolvableStatus() {
        return Arbitraries.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);
    }

    // ── Property 12a: Highest version is selected ────────────────────────────

    /**
     * <b>Property 12a: Among multiple rules at the same class with different versions,
     * resolve returns the one with the highest version</b>
     *
     * <p>Given multiple rules at the same class with different versions (all AVAILABLE),
     * the resolver must pick the highest version string (lexicographic comparison
     * on MM.mm.pp format).</p>
     *
     * <p><b>Validates: Requirements B2.4</b></p>
     */
    @Property(tries = 100)
    void highestVersionIsSelected(
            @ForAll("className") String cls,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type,
            @ForAll("distinctVersions") List<String> versions) {

        // Build rules with different versions, all AVAILABLE
        List<Rule> candidates = versions.stream()
                .map(v -> buildRule(cls, name, type, v, RuleStatus.AVAILABLE))
                .collect(Collectors.toList());

        String expectedHighest = versions.stream()
                .max(Comparator.naturalOrder())
                .orElseThrow();

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ClassHierarchyService chs = new ClassHierarchyService(null, null);

        // Return all candidates for the exact class
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(cls), eq(RESOLVABLE)))
                .thenReturn(candidates);
        // All other classes return empty
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(cls)), eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(cls, name, type);

        assertThat(result)
                .as("Resolution must find a rule among %d candidates", candidates.size())
                .isPresent();
        assertThat(result.get().getVersion())
                .as("Resolved rule must have the highest version '%s' from %s",
                        expectedHighest, versions)
                .isEqualTo(expectedHighest);
    }

    // ── Property 12b: CHECKED_IN version also eligible ───────────────────────

    /**
     * <b>Property 12b: A CHECKED_IN rule with higher version is preferred over
     * an AVAILABLE rule with lower version</b>
     *
     * <p>Both AVAILABLE and CHECKED_IN are resolvable statuses. The version
     * comparison applies regardless of which specific resolvable status the rule has.</p>
     *
     * <p><b>Validates: Requirements B2.4</b></p>
     */
    @Property(tries = 100)
    void checkedInHigherVersionPreferredOverAvailableLower(
            @ForAll("className") String cls,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        Rule lowerAvailable = buildRule(cls, name, type, "01.01.01", RuleStatus.AVAILABLE);
        Rule higherCheckedIn = buildRule(cls, name, type, "02.01.01", RuleStatus.CHECKED_IN);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ClassHierarchyService chs = new ClassHierarchyService(null, null);

        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(cls), eq(RESOLVABLE)))
                .thenReturn(List.of(lowerAvailable, higherCheckedIn));
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(cls)), eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(cls, name, type);

        assertThat(result).isPresent();
        assertThat(result.get().getVersion())
                .as("Higher version CHECKED_IN (02.01.01) must be preferred over lower AVAILABLE (01.01.01)")
                .isEqualTo("02.01.01");
    }

    // ── Property 12c: Single candidate always selected ───────────────────────

    /**
     * <b>Property 12c: A single resolvable rule is always selected regardless of version</b>
     *
     * <p>When only one rule exists with a resolvable status, it must be returned.</p>
     *
     * <p><b>Validates: Requirements B2.4</b></p>
     */
    @Property(tries = 100)
    void singleCandidateAlwaysSelected(
            @ForAll("className") String cls,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type,
            @ForAll("version") String ver,
            @ForAll("resolvableStatus") RuleStatus status) {

        Rule singleRule = buildRule(cls, name, type, ver, status);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ClassHierarchyService chs = new ClassHierarchyService(null, null);

        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(cls), eq(RESOLVABLE)))
                .thenReturn(List.of(singleRule));
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(cls)), eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(cls, name, type);

        assertThat(result)
                .as("Single resolvable rule must be selected")
                .isPresent();
        assertThat(result.get().getVersion())
                .isEqualTo(ver);
        assertThat(result.get().getStatus())
                .isIn(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);
    }

    // ── Helper ───────────────────────────────────────────────────────────────

    private Rule buildRule(String appliesTo, String name, String ruleType,
                           String version, RuleStatus status) {
        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(ruleType)
                .name(name)
                .appliesTo(appliesTo)
                .version(version)
                .status(status)
                .rulesetName(null)
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }
}

package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

/**
 * Property-Based Tests for Directed Inheritance Fallback.
 *
 * <p><b>Property 13: Directed Inheritance Fallback</b> — Nếu Pattern Inheritance
 * không tìm thấy rule, tiếp tục theo Directed Inheritance chain.</p>
 *
 * <p><b>Validates: Requirements B3.2</b></p>
 */
class DirectedInheritanceFallbackPropertyTest {

    private static final List<RuleStatus> RESOLVABLE = List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);
    private static final String CLASS_RULE_TYPE = "Rule-Obj-Class";
    private static final ObjectMapper MAPPER = new ObjectMapper();

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> segment() {
        return Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8);
    }

    /**
     * Generates a single-segment class name (no dashes) so pattern inheritance
     * chain is just [className, @baseclass] — ensuring pattern inheritance
     * won't find the rule, forcing directed inheritance fallback.
     */
    @Provide
    Arbitrary<String> singleSegmentClass() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(10);
    }

    @Provide
    Arbitrary<String> ruleName() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(10);
    }

    @Provide
    Arbitrary<String> ruleType() {
        return Arbitraries.of("Rule-Obj-Flow", "Rule-HTML-Section", "Rule-Obj-Activity");
    }

    // ── Property 13a: Directed inheritance finds rule when pattern fails ─────

    /**
     * <b>Property 13a: When pattern inheritance finds no rule, directed inheritance
     * chain is followed and the rule is found at the directed parent</b>
     *
     * <p>Given class "ChildClass" with directedInheritance pointing to "ParentClass",
     * and a rule exists only at "ParentClass", resolution for "ChildClass" must
     * find the rule via directed inheritance.</p>
     *
     * <p><b>Validates: Requirements B3.2</b></p>
     */
    @Property(tries = 100)
    void directedInheritanceFindsRuleWhenPatternFails(
            @ForAll("singleSegmentClass") String childClass,
            @ForAll("singleSegmentClass") String directedParent,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        // Ensure child and parent are different
        Assume.that(!childClass.equals(directedParent));

        Rule parentRule = buildRule(directedParent, name, type, "01.01.01", RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ObjectMapper objectMapper = new ObjectMapper();

        // Set up ClassHierarchyService with a real repo mock that returns class definitions
        ClassHierarchyService chs = Mockito.spy(new ClassHierarchyService(repo, objectMapper));

        // Child class definition with directedInheritance pointing to parent
        ClassDefinition childDef = new ClassDefinition(
                childClass, ClassType.CONCRETE, null, directedParent, List.of(), "test child");
        Rule childClassRule = buildClassRule(childClass, childDef);

        // Parent class definition with no directed inheritance
        ClassDefinition parentDef = new ClassDefinition(
                directedParent, ClassType.ABSTRACT, null, null, List.of(), "test parent");
        Rule parentClassRule = buildClassRule(directedParent, parentDef);

        // Mock class lookups for getDirectedParent (via getClass)
        when(repo.findByRuleTypeAndNameAndAppliesTo(CLASS_RULE_TYPE, childClass, childClass))
                .thenReturn(Optional.of(childClassRule));
        when(repo.findByRuleTypeAndNameAndAppliesTo(CLASS_RULE_TYPE, directedParent, directedParent))
                .thenReturn(Optional.of(parentClassRule));

        // No rule at child class or @baseclass via pattern inheritance
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(childClass), eq(RESOLVABLE)))
                .thenReturn(List.of());
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq("@baseclass"), eq(RESOLVABLE)))
                .thenReturn(List.of());

        // Rule exists at directed parent
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(directedParent), eq(RESOLVABLE)))
                .thenReturn(List.of(parentRule));

        // Default: other classes return empty
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(childClass) && !c.equals(directedParent) && !c.equals("@baseclass")),
                eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(childClass, name, type);

        assertThat(result)
                .as("Resolution for '%s' must find rule via directed inheritance at '%s'",
                        childClass, directedParent)
                .isPresent();
        assertThat(result.get().getAppliesTo())
                .as("Resolved rule must come from directed parent '%s'", directedParent)
                .isEqualTo(directedParent);
    }

    // ── Property 13b: Pattern inheritance takes priority over directed ────────

    /**
     * <b>Property 13b: When pattern inheritance finds a rule, directed inheritance
     * is NOT consulted (pattern takes priority)</b>
     *
     * <p>Given a multi-segment class "A-B" with a rule at pattern ancestor "A",
     * and also a directedInheritance parent "DirParent" with a rule,
     * resolution must return the pattern ancestor's rule.</p>
     *
     * <p><b>Validates: Requirements B3.2</b></p>
     */
    @Property(tries = 100)
    void patternInheritanceTakesPriorityOverDirected(
            @ForAll("singleSegmentClass") String segA,
            @ForAll("singleSegmentClass") String segB,
            @ForAll("singleSegmentClass") String directedParent,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        String childClass = segA + "-" + segB;
        // Pattern chain: [segA-segB, segA, @baseclass]

        Assume.that(!segA.equals(directedParent));

        Rule patternRule = buildRule(segA, name, type, "01.01.01", RuleStatus.AVAILABLE);
        Rule directedRule = buildRule(directedParent, name, type, "01.01.01", RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ObjectMapper objectMapper = new ObjectMapper();
        ClassHierarchyService chs = Mockito.spy(new ClassHierarchyService(repo, objectMapper));

        // Child class definition with directedInheritance
        ClassDefinition childDef = new ClassDefinition(
                childClass, ClassType.CONCRETE, null, directedParent, List.of(), "test");
        Rule childClassRule = buildClassRule(childClass, childDef);
        when(repo.findByRuleTypeAndNameAndAppliesTo(CLASS_RULE_TYPE, childClass, childClass))
                .thenReturn(Optional.of(childClassRule));

        // No rule at child or @baseclass
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(childClass), eq(RESOLVABLE)))
                .thenReturn(List.of());
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq("@baseclass"), eq(RESOLVABLE)))
                .thenReturn(List.of());

        // Rule at pattern ancestor segA
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(segA), eq(RESOLVABLE)))
                .thenReturn(List.of(patternRule));

        // Rule also at directed parent
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(directedParent), eq(RESOLVABLE)))
                .thenReturn(List.of(directedRule));

        // Default empty
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(childClass) && !c.equals(segA)
                        && !c.equals(directedParent) && !c.equals("@baseclass")),
                eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(childClass, name, type);

        assertThat(result)
                .as("Resolution must find a rule")
                .isPresent();
        assertThat(result.get().getAppliesTo())
                .as("Pattern inheritance rule at '%s' must take priority over directed parent '%s'",
                        segA, directedParent)
                .isEqualTo(segA);
    }

    // ── Property 13c: Empty when neither pattern nor directed finds rule ─────

    /**
     * <b>Property 13c: When neither pattern nor directed inheritance finds a rule,
     * resolve returns Optional.empty()</b>
     *
     * <p><b>Validates: Requirements B3.2</b></p>
     */
    @Property(tries = 100)
    void emptyWhenNeitherPatternNorDirectedFindsRule(
            @ForAll("singleSegmentClass") String childClass,
            @ForAll("singleSegmentClass") String directedParent,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        Assume.that(!childClass.equals(directedParent));

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ObjectMapper objectMapper = new ObjectMapper();
        ClassHierarchyService chs = Mockito.spy(new ClassHierarchyService(repo, objectMapper));

        // Child class with directed inheritance
        ClassDefinition childDef = new ClassDefinition(
                childClass, ClassType.CONCRETE, null, directedParent, List.of(), "test");
        Rule childClassRule = buildClassRule(childClass, childDef);
        when(repo.findByRuleTypeAndNameAndAppliesTo(CLASS_RULE_TYPE, childClass, childClass))
                .thenReturn(Optional.of(childClassRule));

        // Directed parent class with no further directed inheritance
        ClassDefinition parentDef = new ClassDefinition(
                directedParent, ClassType.ABSTRACT, null, null, List.of(), "test parent");
        Rule parentClassRule = buildClassRule(directedParent, parentDef);
        when(repo.findByRuleTypeAndNameAndAppliesTo(CLASS_RULE_TYPE, directedParent, directedParent))
                .thenReturn(Optional.of(parentClassRule));

        // No rules anywhere
        when(repo.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(childClass, name, type);

        assertThat(result)
                .as("Resolution must return empty when no rule found via pattern or directed inheritance")
                .isEmpty();
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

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

    private Rule buildClassRule(String className, ClassDefinition definition) {
        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(CLASS_RULE_TYPE)
                .name(className)
                .appliesTo(className)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(MAPPER.valueToTree(definition))
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }
}

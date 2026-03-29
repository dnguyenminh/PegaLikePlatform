package vn.com.fecredit.bpm.core.service;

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
 * Property-Based Tests for Rule Resolution Shadowing.
 *
 * <p><b>Property 11: Rule Resolution Shadowing</b> — Rule Resolution trả về rule từ class
 * gần nhất theo inheritance order. Khi tìm thấy rule tại một class, dừng tìm kiếm
 * và không tiếp tục tìm ở class cha.</p>
 *
 * <p><b>Validates: Requirements B2.3, B6.1</b></p>
 */
class RuleResolutionShadowingPropertyTest {

    private static final List<RuleStatus> RESOLVABLE = List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> segment() {
        return Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8);
    }

    /**
     * Generates a class hierarchy with 3 segments: "A-B-C".
     * Pattern chain: ["A-B-C", "A-B", "A", "@baseclass"]
     * We place a rule at both the child (A-B-C) and a parent (A-B) to test shadowing.
     */
    @Provide
    Arbitrary<String[]> hierarchyWithShadowing() {
        return segment().list().ofSize(3).map(segs -> new String[]{
                segs.get(0) + "-" + segs.get(1) + "-" + segs.get(2),  // child: A-B-C
                segs.get(0) + "-" + segs.get(1),                       // parent: A-B
                segs.get(0)                                             // grandparent: A
        });
    }

    @Provide
    Arbitrary<String> ruleName() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(10);
    }

    @Provide
    Arbitrary<String> ruleType() {
        return Arbitraries.of("Rule-Obj-Flow", "Rule-HTML-Section", "Rule-Obj-Activity",
                "Rule-Declare-DecisionTable", "Rule-Obj-When");
    }

    // ── Property 11a: Child rule shadows parent rule ─────────────────────────

    /**
     * <b>Property 11a: When both child and parent have a matching rule,
     * resolve returns the child's rule (shadowing)</b>
     *
     * <p>Given a class hierarchy A-B-C with rules at both A-B-C and A-B,
     * resolution for A-B-C must return the rule from A-B-C, not A-B.</p>
     *
     * <p><b>Validates: Requirements B2.3, B6.1</b></p>
     */
    @Property(tries = 100)
    void childRuleShadowsParentRule(
            @ForAll("hierarchyWithShadowing") String[] hierarchy,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        String childClass = hierarchy[0];
        String parentClass = hierarchy[1];

        Rule childRule = buildRule(childClass, name, type, "01.01.01", RuleStatus.AVAILABLE);
        Rule parentRule = buildRule(parentClass, name, type, "01.01.01", RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ClassHierarchyService chs = new ClassHierarchyService(null, null);

        // Child class has a matching rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(childClass), eq(RESOLVABLE)))
                .thenReturn(List.of(childRule));
        // Parent class also has a matching rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(parentClass), eq(RESOLVABLE)))
                .thenReturn(List.of(parentRule));
        // All other classes return empty
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(childClass) && !c.equals(parentClass)), eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(childClass, name, type);

        assertThat(result)
                .as("Resolution for '%s' must find a rule", childClass)
                .isPresent();
        assertThat(result.get().getAppliesTo())
                .as("Resolved rule must come from child class '%s', not parent '%s'",
                        childClass, parentClass)
                .isEqualTo(childClass);
    }

    // ── Property 11b: Parent rule returned when child has no rule ────────────

    /**
     * <b>Property 11b: When only the parent has a matching rule,
     * resolve returns the parent's rule via inheritance</b>
     *
     * <p>Given a class hierarchy where only the parent has the rule,
     * resolution for the child must walk up and find the parent's rule.</p>
     *
     * <p><b>Validates: Requirements B2.3, B6.1</b></p>
     */
    @Property(tries = 100)
    void parentRuleReturnedWhenChildHasNoRule(
            @ForAll("hierarchyWithShadowing") String[] hierarchy,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        String childClass = hierarchy[0];
        String parentClass = hierarchy[1];

        Rule parentRule = buildRule(parentClass, name, type, "01.01.01", RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ClassHierarchyService chs = new ClassHierarchyService(null, null);

        // Child class has NO matching rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(childClass), eq(RESOLVABLE)))
                .thenReturn(List.of());
        // Parent class has a matching rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(parentClass), eq(RESOLVABLE)))
                .thenReturn(List.of(parentRule));
        // All other classes return empty
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(childClass) && !c.equals(parentClass)), eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(childClass, name, type);

        assertThat(result)
                .as("Resolution for '%s' must find parent rule at '%s'", childClass, parentClass)
                .isPresent();
        assertThat(result.get().getAppliesTo())
                .as("Resolved rule must come from parent class '%s'", parentClass)
                .isEqualTo(parentClass);
    }

    // ── Property 11c: Shadowing stops at first match ─────────────────────────

    /**
     * <b>Property 11c: When rules exist at multiple ancestor levels,
     * resolve returns the CLOSEST ancestor's rule</b>
     *
     * <p>Given rules at parent (A-B) and grandparent (A), resolution for child (A-B-C)
     * with no rule at A-B-C must return A-B's rule, not A's rule.</p>
     *
     * <p><b>Validates: Requirements B2.3, B6.1</b></p>
     */
    @Property(tries = 100)
    void shadowingStopsAtClosestAncestor(
            @ForAll("hierarchyWithShadowing") String[] hierarchy,
            @ForAll("ruleName") String name,
            @ForAll("ruleType") String type) {

        String childClass = hierarchy[0];
        String parentClass = hierarchy[1];
        String grandparentClass = hierarchy[2];

        Rule parentRule = buildRule(parentClass, name, type, "01.01.01", RuleStatus.AVAILABLE);
        Rule grandparentRule = buildRule(grandparentClass, name, type, "01.01.01", RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        ClassHierarchyService chs = new ClassHierarchyService(null, null);

        // Child has no rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(childClass), eq(RESOLVABLE)))
                .thenReturn(List.of());
        // Parent has a rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(parentClass), eq(RESOLVABLE)))
                .thenReturn(List.of(parentRule));
        // Grandparent also has a rule
        when(repo.findForResolutionNoTenant(eq(type), eq(name), eq(grandparentClass), eq(RESOLVABLE)))
                .thenReturn(List.of(grandparentRule));
        // All other classes return empty
        when(repo.findForResolutionNoTenant(eq(type), eq(name),
                argThat(c -> !c.equals(childClass) && !c.equals(parentClass) && !c.equals(grandparentClass)),
                eq(RESOLVABLE)))
                .thenReturn(List.of());

        RuleResolverImpl resolver = new RuleResolverImpl(repo, chs);

        Optional<Rule> result = resolver.resolve(childClass, name, type);

        assertThat(result)
                .as("Resolution must find a rule")
                .isPresent();
        assertThat(result.get().getAppliesTo())
                .as("Resolved rule must come from closest ancestor '%s', not grandparent '%s'",
                        parentClass, grandparentClass)
                .isEqualTo(parentClass);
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

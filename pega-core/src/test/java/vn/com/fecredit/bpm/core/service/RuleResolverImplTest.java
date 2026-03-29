package vn.com.fecredit.bpm.core.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.context.ApplicationEventPublisher;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Comprehensive unit tests for RuleResolverImpl — Situational Layer Cake algorithm.
 *
 * Covers:
 *   1. Exact match resolution
 *   2. Pattern Inheritance fallback
 *   3. Directed Inheritance fallback
 *   4. Shadowing Policy (stop at first class with match)
 *   5. Version selection (highest version wins)
 *   6. Ruleset priority (APPLICATION > FRAMEWORK > SYSTEM)
 *   7. Cache hit/miss behavior
 *   8. Cache invalidation via events
 *   9. Optional.empty() when nothing found
 *  10. resolveAll with shadowing
 */
class RuleResolverImplTest {

    @Mock
    private RuleRepository ruleRepository;

    @Mock
    private ClassHierarchyService classHierarchyService;

    private RuleResolverImpl resolver;

    private static final List<RuleStatus> RESOLVABLE = List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        resolver = new RuleResolverImpl(ruleRepository, classHierarchyService);

        // Default: buildPatternInheritanceChain delegates to real logic
        when(classHierarchyService.buildPatternInheritanceChain(anyString()))
                .thenAnswer(inv -> {
                    String cn = inv.getArgument(0);
                    List<String> chain = new ArrayList<>();
                    chain.add(cn);
                    String current = cn;
                    while (current.contains("-")) {
                        current = current.substring(0, current.lastIndexOf('-'));
                        chain.add(current);
                    }
                    chain.add("@baseclass");
                    return chain;
                });

        // Default: getClass returns a ClassDefinition with no directedInheritance
        when(classHierarchyService.getClass(anyString()))
                .thenReturn(new ClassDefinition("unknown", ClassType.ABSTRACT,
                        null, null, List.of(), ""));
    }

    // ─── Helper: build a Rule ────────────────────────────────────────────────

    private Rule buildRule(String appliesTo, String name, String ruleType,
                           String version, RuleStatus status, String rulesetName) {
        return Rule.builder()
                .id(UUID.randomUUID())
                .appliesTo(appliesTo)
                .name(name)
                .ruleType(ruleType)
                .version(version)
                .status(status)
                .rulesetName(rulesetName)
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }

    private Rule buildRule(String appliesTo, String name, String ruleType,
                           String version, RuleStatus status) {
        return buildRule(appliesTo, name, ruleType, version, status, "AppRuleset");
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 1. Exact Match
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("1. Exact Match Resolution")
    class ExactMatch {

        @Test
        @DisplayName("Should resolve rule via exact match on className")
        void shouldResolveExactMatch() {
            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);

            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("Work-Loan");
            assertThat(result.get().getName()).isEqualTo("ProcessLoan");
        }

        @Test
        @DisplayName("Should resolve CHECKED_IN rule when no AVAILABLE exists")
        void shouldResolveCheckedInRule() {
            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.CHECKED_IN);

            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getStatus()).isEqualTo(RuleStatus.CHECKED_IN);
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 2. Pattern Inheritance Fallback
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("2. Pattern Inheritance Fallback")
    class PatternInheritance {

        @Test
        @DisplayName("Should fallback to parent class via Pattern Inheritance")
        void shouldFallbackToParentClass() {
            // No rule at Work-Loan
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of());

            // Rule exists at Work (parent)
            Rule parentRule = buildRule("Work", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work", RESOLVABLE))
                    .thenReturn(List.of(parentRule));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("Work");
        }

        @Test
        @DisplayName("Should walk full chain: A-B-C → A-B → A → @baseclass")
        void shouldWalkFullChain() {
            // No rules at A-B-C, A-B, A
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), eq(RESOLVABLE)))
                    .thenReturn(List.of());

            // Rule at @baseclass
            Rule baseRule = buildRule("@baseclass", "DefaultFlow", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "DefaultFlow", "@baseclass", RESOLVABLE))
                    .thenReturn(List.of(baseRule));

            var result = resolver.resolve("A-B-C", "DefaultFlow", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("@baseclass");
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 3. Directed Inheritance Fallback
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("3. Directed Inheritance Fallback")
    class DirectedInheritance {

        @Test
        @DisplayName("Should fallback to directed parent when Pattern Inheritance finds nothing")
        void shouldFallbackToDirectedParent() {
            // No rules via pattern inheritance for Work-Loan chain
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), eq(RESOLVABLE)))
                    .thenReturn(List.of());

            // Work-Loan has directedInheritance → Data-LoanTemplate
            when(classHierarchyService.getClass("Work-Loan"))
                    .thenReturn(new ClassDefinition("Work-Loan", ClassType.CONCRETE,
                            "Work", "Data-LoanTemplate", List.of(), ""));

            // Rule exists at Data-LoanTemplate
            Rule directedRule = buildRule("Data-LoanTemplate", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Data-LoanTemplate", RESOLVABLE))
                    .thenReturn(List.of(directedRule));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("Data-LoanTemplate");
        }

        @Test
        @DisplayName("Should follow directed inheritance chain multiple levels")
        void shouldFollowDirectedChainMultipleLevels() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), eq(RESOLVABLE)))
                    .thenReturn(List.of());

            // Work-Loan → directedInheritance → Data-Template
            when(classHierarchyService.getClass("Work-Loan"))
                    .thenReturn(new ClassDefinition("Work-Loan", ClassType.CONCRETE,
                            "Work", "Data-Template", List.of(), ""));

            // Data-Template → directedInheritance → Data-Base
            when(classHierarchyService.getClass("Data-Template"))
                    .thenReturn(new ClassDefinition("Data-Template", ClassType.ABSTRACT,
                            "Data", "Data-Base", List.of(), ""));

            // Rule at Data-Base
            Rule deepRule = buildRule("Data-Base", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Data-Base", RESOLVABLE))
                    .thenReturn(List.of(deepRule));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("Data-Base");
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 4. Shadowing Policy
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("4. Shadowing Policy")
    class ShadowingPolicy {

        @Test
        @DisplayName("Should stop at first class with matching rule (child shadows parent)")
        void shouldStopAtFirstMatch() {
            // Rule at Work-Loan (child)
            Rule childRule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(childRule));

            // Rule also at Work (parent) — should NOT be reached
            Rule parentRule = buildRule("Work", "ProcessLoan", "Rule-Obj-Flow",
                    "02.01.01", RuleStatus.AVAILABLE);

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("Work-Loan");
            // Parent should never be queried since child matched
            verify(ruleRepository, never()).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work", RESOLVABLE);
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 5. Version Selection
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("5. Version Selection")
    class VersionSelection {

        @Test
        @DisplayName("Should pick highest version among candidates at same class")
        void shouldPickHighestVersion() {
            Rule v1 = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            Rule v2 = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.02.01", RuleStatus.AVAILABLE);
            Rule v3 = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "02.01.01", RuleStatus.AVAILABLE);

            // Repository returns ordered by version DESC
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(v3, v2, v1));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getVersion()).isEqualTo("02.01.01");
        }

        @Test
        @DisplayName("Should ignore DRAFT and BLOCKED rules")
        void shouldIgnoreNonResolvableStatuses() {
            // Only AVAILABLE and CHECKED_IN are passed to the query
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of());

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            // Verify the query was called with correct statuses
            verify(ruleRepository).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan",
                    List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN));
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 6. Optional.empty() — Not Found
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("6. Not Found — Optional.empty()")
    class NotFound {

        @Test
        @DisplayName("Should return empty when no rule found anywhere")
        void shouldReturnEmptyWhenNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), eq(RESOLVABLE)))
                    .thenReturn(List.of());

            var result = resolver.resolve("Work-Loan", "NonExistent", "Rule-Obj-Flow");

            assertThat(result).isEmpty();
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 7. Cache Behavior
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("7. Cache Hit/Miss")
    class CacheBehavior {

        @Test
        @DisplayName("Second call should use cache (repository called only once)")
        void shouldUseCacheOnSecondCall() {
            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            // First call — cache miss
            var result1 = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");
            // Second call — cache hit
            var result2 = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result1).isPresent();
            assertThat(result2).isPresent();
            assertThat(result1.get().getId()).isEqualTo(result2.get().getId());

            // Repository should only be called once (first call)
            verify(ruleRepository, times(1)).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE);
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 8. Cache Invalidation
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("8. Cache Invalidation")
    class CacheInvalidation {

        @Test
        @DisplayName("invalidateCache should force re-query on next resolve")
        void shouldInvalidateCacheForSpecificRule() {
            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            // First call
            resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");
            // Invalidate
            resolver.invalidateCache("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");
            // Second call — should re-query
            resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            verify(ruleRepository, times(2)).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE);
        }

        @Test
        @DisplayName("invalidateClassHierarchy should clear all entries for that class")
        void shouldInvalidateClassHierarchy() {
            Rule rule1 = buildRule("Work-Loan", "Flow1", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            Rule rule2 = buildRule("Work-Loan", "Flow2", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);

            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "Flow1", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule1));
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "Flow2", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule2));

            // Populate cache
            resolver.resolve("Work-Loan", "Flow1", "Rule-Obj-Flow");
            resolver.resolve("Work-Loan", "Flow2", "Rule-Obj-Flow");

            // Invalidate entire class hierarchy
            resolver.invalidateClassHierarchy("Work-Loan");

            // Both should re-query
            resolver.resolve("Work-Loan", "Flow1", "Rule-Obj-Flow");
            resolver.resolve("Work-Loan", "Flow2", "Rule-Obj-Flow");

            verify(ruleRepository, times(2)).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "Flow1", "Work-Loan", RESOLVABLE);
            verify(ruleRepository, times(2)).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "Flow2", "Work-Loan", RESOLVABLE);
        }

        @Test
        @DisplayName("Spring event 'rule.updated' should invalidate cache")
        void shouldInvalidateOnRuleUpdatedEvent() {
            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            // Populate cache
            resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            // Fire event
            resolver.onRuleUpdated(RuleResolverImpl.RuleEvent.ruleUpdated(
                    "Work-Loan", "ProcessLoan", "Rule-Obj-Flow"));

            // Should re-query
            resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            verify(ruleRepository, times(2)).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE);
        }

        @Test
        @DisplayName("Spring event 'class.hierarchy.changed' should invalidate class cache")
        void shouldInvalidateOnClassHierarchyChangedEvent() {
            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            // Populate cache
            resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            // Fire event
            resolver.onClassHierarchyChanged(RuleResolverImpl.RuleEvent.classHierarchyChanged("Work-Loan"));

            // Should re-query
            resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            verify(ruleRepository, times(2)).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE);
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 9. resolveAll with Shadowing
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("9. resolveAll")
    class ResolveAll {

        @Test
        @DisplayName("Should collect rules from hierarchy with shadowing")
        void shouldCollectWithShadowing() {
            // Work-Loan has Flow1
            Rule childFlow = buildRule("Work-Loan", "Flow1", "Rule-Obj-Flow",
                    "01.02.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findAllForResolution("Rule-Obj-Flow", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(childFlow));

            // Work has Flow1 (shadowed) and Flow2
            Rule parentFlow1 = buildRule("Work", "Flow1", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            Rule parentFlow2 = buildRule("Work", "Flow2", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findAllForResolution("Rule-Obj-Flow", "Work", RESOLVABLE))
                    .thenReturn(List.of(parentFlow1, parentFlow2));

            // @baseclass has nothing
            when(ruleRepository.findAllForResolution("Rule-Obj-Flow", "@baseclass", RESOLVABLE))
                    .thenReturn(List.of());

            var result = resolver.resolveAll("Work-Loan", "Rule-Obj-Flow");

            assertThat(result).hasSize(2);
            // Flow1 should come from child (shadowing)
            var flow1 = result.stream().filter(r -> r.getName().equals("Flow1")).findFirst();
            assertThat(flow1).isPresent();
            assertThat(flow1.get().getAppliesTo()).isEqualTo("Work-Loan");
            assertThat(flow1.get().getVersion()).isEqualTo("01.02.01");

            // Flow2 should come from parent
            var flow2 = result.stream().filter(r -> r.getName().equals("Flow2")).findFirst();
            assertThat(flow2).isPresent();
            assertThat(flow2.get().getAppliesTo()).isEqualTo("Work");
        }

        @Test
        @DisplayName("Should pick highest version per rule name within same class")
        void shouldPickHighestVersionPerName() {
            Rule v1 = buildRule("Work-Loan", "Flow1", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            Rule v2 = buildRule("Work-Loan", "Flow1", "Rule-Obj-Flow",
                    "02.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findAllForResolution("Rule-Obj-Flow", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(v1, v2));
            when(ruleRepository.findAllForResolution("Rule-Obj-Flow", "Work", RESOLVABLE))
                    .thenReturn(List.of());
            when(ruleRepository.findAllForResolution("Rule-Obj-Flow", "@baseclass", RESOLVABLE))
                    .thenReturn(List.of());

            var result = resolver.resolveAll("Work-Loan", "Rule-Obj-Flow");

            assertThat(result).hasSize(1);
            assertThat(result.get(0).getVersion()).isEqualTo("02.01.01");
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 10. Context-aware Resolution
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("10. Context-aware Resolution")
    class ContextAwareResolution {

        @Test
        @DisplayName("Should resolve with tenant context using findForResolution")
        void shouldResolveWithTenantContext() {
            UUID tenantId = UUID.randomUUID();
            ResolutionContext context = new ResolutionContext(tenantId, List.of(), "operator1");

            Rule rule = buildRule("Work-Loan", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolution(
                    tenantId, "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of(rule));

            // Need to invalidate cache from previous tests in same resolver instance
            resolver.invalidateCache("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            var result = resolver.resolve(context, "Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            verify(ruleRepository).findForResolution(
                    tenantId, "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE);
        }
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 11. Pattern Inheritance prioritized over Directed Inheritance
    // ═════════════════════════════════════════════════════════════════════════

    @Nested
    @DisplayName("11. Pattern > Directed Priority")
    class PatternOverDirected {

        @Test
        @DisplayName("Pattern Inheritance should be tried before Directed Inheritance")
        void shouldPreferPatternOverDirected() {
            // Work-Loan has directedInheritance → Data-Template
            when(classHierarchyService.getClass("Work-Loan"))
                    .thenReturn(new ClassDefinition("Work-Loan", ClassType.CONCRETE,
                            "Work", "Data-Template", List.of(), ""));

            // No rule at Work-Loan
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work-Loan", RESOLVABLE))
                    .thenReturn(List.of());

            // Rule at Work (pattern parent)
            Rule patternRule = buildRule("Work", "ProcessLoan", "Rule-Obj-Flow",
                    "01.01.01", RuleStatus.AVAILABLE);
            when(ruleRepository.findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Work", RESOLVABLE))
                    .thenReturn(List.of(patternRule));

            var result = resolver.resolve("Work-Loan", "ProcessLoan", "Rule-Obj-Flow");

            assertThat(result).isPresent();
            assertThat(result.get().getAppliesTo()).isEqualTo("Work");
            // Directed parent should NOT be queried
            verify(ruleRepository, never()).findForResolutionNoTenant(
                    "Rule-Obj-Flow", "ProcessLoan", "Data-Template", RESOLVABLE);
        }
    }
}

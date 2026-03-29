package vn.com.fecredit.bpm.decision.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.*;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for When Rule Boolean Evaluation.
 *
 * <b>Validates: Requirements A5.2</b>
 *
 * Tests that {@link DecisionServiceImpl#parseAndEvaluateLogicString(String, Map)}
 * correctly evaluates Boolean logic strings with AND > OR precedence and parentheses support.
 *
 * Properties tested:
 * <ol>
 *   <li>AND has higher precedence than OR: "A AND B OR C" == (A && B) || C</li>
 *   <li>Parentheses override precedence: "(A OR B) AND C" == (A || B) && C</li>
 *   <li>Single label evaluates to its boolean value</li>
 *   <li>All AND: "A AND B AND C" == A && B && C</li>
 *   <li>All OR: "A OR B OR C" == A || B || C</li>
 *   <li>Complex expressions with multiple AND/OR groups</li>
 * </ol>
 */
class WhenRuleBooleanEvaluationPropertyTest {

    private final DecisionServiceImpl service;

    WhenRuleBooleanEvaluationPropertyTest() {
        RuleRepository ruleRepository = Mockito.mock(RuleRepository.class);
        ObjectMapper objectMapper = new ObjectMapper();
        this.service = new DecisionServiceImpl(ruleRepository, objectMapper);
    }

    // ── Property 6a: AND has higher precedence than OR ────────────────────

    /**
     * P6a — "A AND B OR C" must evaluate as (A && B) || C.
     * AND binds tighter than OR per standard Boolean precedence.
     *
     * <b>Validates: Requirements A5.2</b>
     */
    @Property(tries = 100)
    void andHasHigherPrecedenceThanOr(
            @ForAll boolean a,
            @ForAll boolean b,
            @ForAll boolean c
    ) {
        Map<String, Boolean> labels = Map.of("A", a, "B", b, "C", c);
        boolean result = service.parseAndEvaluateLogicString("A AND B OR C", labels);
        boolean expected = (a && b) || c;

        assertThat(result)
                .as("'A AND B OR C' with A=%s, B=%s, C=%s must equal (A && B) || C = %s", a, b, c, expected)
                .isEqualTo(expected);
    }

    // ── Property 6b: Parentheses override precedence ──────────────────────

    /**
     * P6b — "(A OR B) AND C" must evaluate as (A || B) && C.
     * Parentheses override the default AND > OR precedence.
     *
     * <b>Validates: Requirements A5.2</b>
     */
    @Property(tries = 100)
    void parenthesesOverridePrecedence(
            @ForAll boolean a,
            @ForAll boolean b,
            @ForAll boolean c
    ) {
        Map<String, Boolean> labels = Map.of("A", a, "B", b, "C", c);
        boolean result = service.parseAndEvaluateLogicString("(A OR B) AND C", labels);
        boolean expected = (a || b) && c;

        assertThat(result)
                .as("'(A OR B) AND C' with A=%s, B=%s, C=%s must equal (A || B) && C = %s", a, b, c, expected)
                .isEqualTo(expected);
    }

    // ── Property 6c: Single label evaluates to its boolean value ──────────

    /**
     * P6c — A single label "X" evaluates to the label's boolean value directly.
     *
     * <b>Validates: Requirements A5.2</b>
     */
    @Property(tries = 100)
    void singleLabelEvaluatesToItsValue(
            @ForAll("labelNames") String label,
            @ForAll boolean value
    ) {
        Map<String, Boolean> labels = Map.of(label, value);
        boolean result = service.parseAndEvaluateLogicString(label, labels);

        assertThat(result)
                .as("Single label '%s' with value %s must evaluate to %s", label, value, value)
                .isEqualTo(value);
    }

    // ── Property 6d: All AND chain ────────────────────────────────────────

    /**
     * P6d — "A AND B AND C" evaluates to A && B && C.
     *
     * <b>Validates: Requirements A5.2</b>
     */
    @Property(tries = 100)
    void allAndChainEvaluation(
            @ForAll boolean a,
            @ForAll boolean b,
            @ForAll boolean c
    ) {
        Map<String, Boolean> labels = Map.of("A", a, "B", b, "C", c);
        boolean result = service.parseAndEvaluateLogicString("A AND B AND C", labels);
        boolean expected = a && b && c;

        assertThat(result)
                .as("'A AND B AND C' with A=%s, B=%s, C=%s must equal %s", a, b, c, expected)
                .isEqualTo(expected);
    }

    // ── Property 6e: All OR chain ─────────────────────────────────────────

    /**
     * P6e — "A OR B OR C" evaluates to A || B || C.
     *
     * <b>Validates: Requirements A5.2</b>
     */
    @Property(tries = 100)
    void allOrChainEvaluation(
            @ForAll boolean a,
            @ForAll boolean b,
            @ForAll boolean c
    ) {
        Map<String, Boolean> labels = Map.of("A", a, "B", b, "C", c);
        boolean result = service.parseAndEvaluateLogicString("A OR B OR C", labels);
        boolean expected = a || b || c;

        assertThat(result)
                .as("'A OR B OR C' with A=%s, B=%s, C=%s must equal %s", a, b, c, expected)
                .isEqualTo(expected);
    }

    // ── Property 6f: Complex expressions with multiple AND/OR groups ──────

    /**
     * P6f — Complex expressions like "A AND B OR C AND D" evaluate as (A && B) || (C && D),
     * and "A OR B AND C OR D" evaluates as A || (B && C) || D.
     *
     * <b>Validates: Requirements A5.2</b>
     */
    @Property(tries = 100)
    void complexExpressionsWithMultipleGroups(
            @ForAll boolean a,
            @ForAll boolean b,
            @ForAll boolean c,
            @ForAll boolean d
    ) {
        Map<String, Boolean> labels = Map.of("A", a, "B", b, "C", c, "D", d);

        // "A AND B OR C AND D" == (A && B) || (C && D)
        boolean result1 = service.parseAndEvaluateLogicString("A AND B OR C AND D", labels);
        boolean expected1 = (a && b) || (c && d);
        assertThat(result1)
                .as("'A AND B OR C AND D' must equal (A && B) || (C && D)")
                .isEqualTo(expected1);

        // "A OR B AND C OR D" == A || (B && C) || D
        boolean result2 = service.parseAndEvaluateLogicString("A OR B AND C OR D", labels);
        boolean expected2 = a || (b && c) || d;
        assertThat(result2)
                .as("'A OR B AND C OR D' must equal A || (B && C) || D")
                .isEqualTo(expected2);

        // "(A OR B) AND (C OR D)" == (A || B) && (C || D)
        boolean result3 = service.parseAndEvaluateLogicString("(A OR B) AND (C OR D)", labels);
        boolean expected3 = (a || b) && (c || d);
        assertThat(result3)
                .as("'(A OR B) AND (C OR D)' must equal (A || B) && (C || D)")
                .isEqualTo(expected3);
    }

    // ── Providers ─────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> labelNames() {
        return Arbitraries.of("A", "B", "C", "X", "Y", "Z", "Cond1", "Cond2", "Label1");
    }
}

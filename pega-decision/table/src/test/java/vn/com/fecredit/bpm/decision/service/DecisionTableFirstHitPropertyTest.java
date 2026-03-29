package vn.com.fecredit.bpm.decision.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.decision.domain.DecisionTableContent;
import vn.com.fecredit.bpm.decision.domain.DecisionTableContent.*;
import vn.com.fecredit.bpm.decision.domain.EvaluationStrategy;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

/**
 * Property-Based Tests for Decision Table FIRST_HIT Strategy.
 *
 * <b>Validates: Requirements A5.1</b>
 *
 * Properties tested:
 * <ol>
 *   <li>First matching row's result is returned</li>
 *   <li>No match returns defaultReturn/otherwiseRow</li>
 *   <li>Disabled rows are never returned even if they match</li>
 *   <li>If multiple rows match, only the first one's result is returned</li>
 * </ol>
 */
class DecisionTableFirstHitPropertyTest {

    private final ObjectMapper objectMapper = new ObjectMapper();

    private DecisionServiceImpl createService(DecisionTableContent content) {
        RuleRepository ruleRepository = Mockito.mock(RuleRepository.class);
        JsonNode contentNode = objectMapper.valueToTree(content);
        Rule rule = Rule.builder()
                .id(UUID.randomUUID())
                .name("TestDT")
                .appliesTo("Work-Test")
                .ruleType("Rule-Declare-DecisionTable")
                .status(RuleStatus.AVAILABLE)
                .content(contentNode)
                .rulesetName("App")
                .rulesetVersion("01-01-01")
                .build();
        when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Declare-DecisionTable"), eq("TestDT"), eq("Work-Test"), anyList()))
                .thenReturn(List.of(rule));
        return new DecisionServiceImpl(ruleRepository, objectMapper);
    }

    // ── Property 5a: First matching row's result is returned ──────────────

    /**
     * P5a — For any decision table with FIRST_HIT strategy and N rows where
     * row K matches, the result equals row K's result (the first matching row).
     *
     * <b>Validates: Requirements A5.1</b>
     */
    @Property(tries = 100)
    void firstMatchingRowResultIsReturned(
            @ForAll("tablesWithGuaranteedMatch") TableWithExpected tableWithExpected
    ) {
        var service = createService(tableWithExpected.content());
        Object result = service.evaluateDecisionTable("TestDT", "Work-Test", tableWithExpected.inputs());

        assertThat(result)
                .as("FIRST_HIT must return the result of the first matching row")
                .isEqualTo(tableWithExpected.expectedResult());
    }

    // ── Property 5b: No match returns defaultReturn ───────────────────────

    /**
     * P5b — For any decision table with FIRST_HIT strategy where no rows match,
     * the result equals the defaultReturn/otherwiseRow.
     *
     * <b>Validates: Requirements A5.1</b>
     */
    @Property(tries = 100)
    void noMatchReturnsDefault(
            @ForAll("tablesWithNoMatch") TableWithExpected tableWithExpected
    ) {
        var service = createService(tableWithExpected.content());
        Object result = service.evaluateDecisionTable("TestDT", "Work-Test", tableWithExpected.inputs());

        assertThat(result)
                .as("FIRST_HIT with no matching rows must return defaultReturn")
                .isEqualTo(tableWithExpected.expectedResult());
    }

    // ── Property 5c: Disabled rows are never returned ─────────────────────

    /**
     * P5c — Disabled rows are never returned even if they match the input conditions.
     *
     * <b>Validates: Requirements A5.1</b>
     */
    @Property(tries = 100)
    void disabledRowsNeverReturned(
            @ForAll("tablesWithDisabledMatch") TableWithExpected tableWithExpected
    ) {
        var service = createService(tableWithExpected.content());
        Object result = service.evaluateDecisionTable("TestDT", "Work-Test", tableWithExpected.inputs());

        assertThat(result)
                .as("Disabled rows must be skipped; result must not be the disabled row's result")
                .isEqualTo(tableWithExpected.expectedResult());
    }

    // ── Property 5d: Multiple matches → only first one returned ───────────

    /**
     * P5d — If multiple rows match, only the first one's result is returned.
     *
     * <b>Validates: Requirements A5.1</b>
     */
    @Property(tries = 100)
    void multipleMatchesReturnFirstOnly(
            @ForAll("tablesWithMultipleMatches") TableWithExpected tableWithExpected
    ) {
        var service = createService(tableWithExpected.content());
        Object result = service.evaluateDecisionTable("TestDT", "Work-Test", tableWithExpected.inputs());

        assertThat(result)
                .as("FIRST_HIT with multiple matching rows must return only the first match's result")
                .isEqualTo(tableWithExpected.expectedResult());
    }

    // ── Record to carry test data ─────────────────────────────────────────

    record TableWithExpected(
            DecisionTableContent content,
            Map<String, Object> inputs,
            Object expectedResult
    ) {}

    // ── Providers ─────────────────────────────────────────────────────────

    /**
     * Generates a decision table where exactly one row is guaranteed to match
     * the input. The matching row is the first enabled row whose condition
     * value equals the input.
     */
    @Provide
    Arbitrary<TableWithExpected> tablesWithGuaranteedMatch() {
        return Combinators.combine(
                Arbitraries.integers().between(1, 6),           // total rows
                Arbitraries.integers().between(0, 5),           // index of matching row (clamped)
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8), // input value
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8)  // result value
        ).as((totalRows, matchIdx, inputVal, resultVal) -> {
            int safeMatchIdx = Math.min(matchIdx, totalRows - 1);
            List<DecisionRow> rows = new ArrayList<>();
            for (int i = 0; i < totalRows; i++) {
                String condVal = (i == safeMatchIdx) ? inputVal : inputVal + "_no" + i;
                String resVal = (i == safeMatchIdx) ? resultVal : "other_" + i;
                rows.add(new DecisionRow("row" + i, i,
                        Map.of("c1", condVal), Map.of("r1", resVal), null, true));
            }
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new ConditionColumn("c1", "Val", "equals", "Val")),
                    List.of(new ResultColumn("r1", "Out", "String", "Out")),
                    rows, null, "SINGLE_VALUE");
            return new TableWithExpected(content, Map.of("Val", inputVal), resultVal);
        });
    }

    /**
     * Generates a decision table where NO row matches the input.
     * An otherwiseRow with a known default result is always present.
     */
    @Provide
    Arbitrary<TableWithExpected> tablesWithNoMatch() {
        return Combinators.combine(
                Arbitraries.integers().between(1, 6),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8)
        ).as((totalRows, inputVal, defaultVal) -> {
            List<DecisionRow> rows = new ArrayList<>();
            for (int i = 0; i < totalRows; i++) {
                // Ensure no row matches by appending suffix
                rows.add(new DecisionRow("row" + i, i,
                        Map.of("c1", inputVal + "_miss" + i),
                        Map.of("r1", "wrong_" + i), null, true));
            }
            var otherwise = new DecisionRow("default", 99,
                    Map.of(), Map.of("r1", defaultVal), null, true);
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new ConditionColumn("c1", "Val", "equals", "Val")),
                    List.of(new ResultColumn("r1", "Out", "String", "Out")),
                    rows, otherwise, "SINGLE_VALUE");
            return new TableWithExpected(content, Map.of("Val", inputVal), defaultVal);
        });
    }

    /**
     * Generates a decision table where the first matching row is DISABLED,
     * and a subsequent enabled row matches. The result must be the enabled row's result.
     */
    @Provide
    Arbitrary<TableWithExpected> tablesWithDisabledMatch() {
        return Combinators.combine(
                Arbitraries.integers().between(2, 6),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8)
        ).as((totalRows, inputVal, disabledResult, enabledResult) -> {
            List<DecisionRow> rows = new ArrayList<>();
            // First row: matches but DISABLED
            rows.add(new DecisionRow("row0", 0,
                    Map.of("c1", inputVal), Map.of("r1", disabledResult), null, false));
            // Second row: matches and ENABLED — this should be the result
            rows.add(new DecisionRow("row1", 1,
                    Map.of("c1", inputVal), Map.of("r1", enabledResult), null, true));
            // Remaining rows: don't match
            for (int i = 2; i < totalRows; i++) {
                rows.add(new DecisionRow("row" + i, i,
                        Map.of("c1", inputVal + "_no" + i),
                        Map.of("r1", "filler_" + i), null, true));
            }
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new ConditionColumn("c1", "Val", "equals", "Val")),
                    List.of(new ResultColumn("r1", "Out", "String", "Out")),
                    rows, null, "SINGLE_VALUE");
            return new TableWithExpected(content, Map.of("Val", inputVal), enabledResult);
        });
    }

    /**
     * Generates a decision table where MULTIPLE rows match the input.
     * The expected result is always the first matching row's result.
     */
    @Provide
    Arbitrary<TableWithExpected> tablesWithMultipleMatches() {
        return Combinators.combine(
                Arbitraries.integers().between(2, 6),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8),
                Arbitraries.strings().alpha().ofMinLength(2).ofMaxLength(8).list()
                        .ofMinSize(2).ofMaxSize(6)
        ).as((totalRows, inputVal, resultValues) -> {
            int matchCount = Math.min(totalRows, resultValues.size());
            List<DecisionRow> rows = new ArrayList<>();
            for (int i = 0; i < matchCount; i++) {
                // All these rows match the input
                rows.add(new DecisionRow("row" + i, i,
                        Map.of("c1", inputVal),
                        Map.of("r1", resultValues.get(i)), null, true));
            }
            // Add non-matching filler rows if needed
            for (int i = matchCount; i < totalRows; i++) {
                rows.add(new DecisionRow("row" + i, i,
                        Map.of("c1", inputVal + "_no" + i),
                        Map.of("r1", "filler_" + i), null, true));
            }
            var content = new DecisionTableContent(
                    EvaluationStrategy.FIRST_HIT,
                    List.of(new ConditionColumn("c1", "Val", "equals", "Val")),
                    List.of(new ResultColumn("r1", "Out", "String", "Out")),
                    rows, null, "SINGLE_VALUE");
            // Expected: first row's result (index 0)
            return new TableWithExpected(content, Map.of("Val", inputVal), resultValues.getFirst());
        });
    }
}

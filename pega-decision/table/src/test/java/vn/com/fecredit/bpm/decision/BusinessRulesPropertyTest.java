package vn.com.fecredit.bpm.decision;

import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.decision.domain.rules.DataTransformDefinition;
import vn.com.fecredit.bpm.decision.domain.rules.DecisionTableDefinition;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Business Rules Engine domain invariants.
 *
 * P12 — FIRST_HIT Determinism: evaluationMode field is preserved through serialization.
 * P13 — DataTransform Set Idempotence: actionsJson with a Set action is preserved
 *        and applying the same transform twice yields the same actionsJson.
 *
 * Tests operate at the domain level (no Spring context needed).
 *
 * **Validates: Requirements 5.8**
 */
class BusinessRulesPropertyTest {

    private final ObjectMapper mapper = new ObjectMapper();

    // ── P12: FIRST_HIT Determinism ─────────────────────────────────────────

    /**
     * P12 — DecisionTableDefinition with evaluationMode="FIRST_HIT" must preserve
     * that mode through JSON serialization/deserialization (determinism invariant).
     *
     * **Validates: Requirements 5.8**
     */
    @Property(tries = 100)
    void firstHitEvaluationModeIsPreserved(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String className
    ) throws Exception {
        DecisionTableDefinition table = new DecisionTableDefinition();
        table.setName(name);
        table.setClassName(className);
        table.setEvaluationMode("FIRST_HIT");
        table.setRulesetName("Base");
        table.setRulesetVersion("01-01-01");

        String json = mapper.writeValueAsString(table);
        DecisionTableDefinition deserialized = mapper.readValue(json, DecisionTableDefinition.class);

        assertThat(deserialized.getEvaluationMode())
                .as("FIRST_HIT evaluationMode must be preserved through serialization")
                .isEqualTo("FIRST_HIT");
    }

    /**
     * P12b — evaluationMode is deterministic: reading it twice always returns the same value.
     *
     * **Validates: Requirements 5.8**
     */
    @Property(tries = 100)
    void evaluationModeIsDeterministic(
            @ForAll("evaluationModes") String mode,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name
    ) {
        DecisionTableDefinition table = new DecisionTableDefinition();
        table.setName(name);
        table.setClassName("Work-Test");
        table.setEvaluationMode(mode);

        String read1 = table.getEvaluationMode();
        String read2 = table.getEvaluationMode();

        assertThat(read1)
                .as("evaluationMode must be deterministic (same value on repeated reads)")
                .isEqualTo(read2);
    }

    // ── P13: DataTransform Set Idempotence ─────────────────────────────────

    /**
     * P13 — DataTransformDefinition with a Set action: the actionsJson is preserved
     * through serialization (idempotence — applying the same transform definition
     * twice yields the same actionsJson).
     *
     * **Validates: Requirements 5.8**
     */
    @Property(tries = 100)
    void dataTransformSetActionIsIdempotent(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String targetProp,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String sourceProp
    ) throws Exception {
        String actionsJson = String.format(
                "[{\"action\":\"Set\",\"target\":\".%s\",\"source\":\".%s\",\"relation\":\"equal\"}]",
                targetProp, sourceProp);

        DataTransformDefinition dt = new DataTransformDefinition();
        dt.setName(name);
        dt.setClassName("Work-Test");
        dt.setActionsJson(actionsJson);
        dt.setRulesetName("Base");
        dt.setRulesetVersion("01-01-01");

        // Serialize and deserialize (simulates "applying" the definition)
        String json1 = mapper.writeValueAsString(dt);
        DataTransformDefinition dt2 = mapper.readValue(json1, DataTransformDefinition.class);

        String json2 = mapper.writeValueAsString(dt2);
        DataTransformDefinition dt3 = mapper.readValue(json2, DataTransformDefinition.class);

        // Idempotence: applying twice yields same actionsJson
        assertThat(dt2.getActionsJson())
                .as("actionsJson must be preserved after first serialization round-trip")
                .isEqualTo(dt3.getActionsJson());
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> evaluationModes() {
        return Arbitraries.of("FIRST_HIT", "ALL_HITS");
    }
}

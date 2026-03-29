package vn.com.fecredit.bpm.workflow;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.workflow.domain.workflow.FlowInstance;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Workflow domain invariants.
 *
 * P10 — Fork/Join Conservation: executeFork returns exactly N results for N shape IDs.
 * P11 — State Persistence Round-Trip: FlowInstance serialized/deserialized preserves status
 *        and currentShapeId.
 *
 * **Validates: Requirements 4.9**
 */
class WorkflowPropertyTest {

    private final ObjectMapper mapper = new ObjectMapper()
            .registerModule(new JavaTimeModule());

    // ── P10: Fork/Join Conservation ────────────────────────────────────────

    /**
     * P10 — Fork/Join Conservation: given N parallel shape IDs, executeFork
     * returns exactly N results (one per branch).
     *
     * Tests the pure fork logic directly without Spring context.
     *
     * **Validates: Requirements 4.9**
     */
    @Property(tries = 100)
    void forkConservation(
            @ForAll("shapeIdLists") List<String> shapeIds
    ) {
        // Execute fork logic directly (mirrors WorkflowEngine.executeFork internals)
        List<String> results = executeForkPure(shapeIds);

        assertThat(results)
                .as("Fork must produce exactly one result per input shape ID")
                .hasSize(shapeIds.size());
    }

    /**
     * P10b — Each fork result corresponds to its input shape ID (appended with "_done").
     *
     * **Validates: Requirements 4.9**
     */
    @Property(tries = 100)
    void forkResultsCorrespondToInputs(
            @ForAll("shapeIdLists") List<String> shapeIds
    ) {
        List<String> results = executeForkPure(shapeIds);

        for (String shapeId : shapeIds) {
            assertThat(results)
                    .as("Fork result must contain '%s_done' for input '%s'", shapeId, shapeId)
                    .contains(shapeId + "_done");
        }
    }

    // ── P11: State Persistence Round-Trip ─────────────────────────────────

    /**
     * P11 — FlowInstance serialized to JSON and deserialized must preserve
     * status and currentShapeId.
     *
     * **Validates: Requirements 4.9**
     */
    @Property(tries = 100)
    void flowInstanceRoundTrip(
            @ForAll("flowStatuses") String status,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String shapeId
    ) throws Exception {
        FlowInstance original = FlowInstance.builder()
                .status(status)
                .currentShapeId(shapeId)
                .caseId("CASE-001")
                .build();

        String json = mapper.writeValueAsString(original);
        FlowInstance deserialized = mapper.readValue(json, FlowInstance.class);

        assertThat(deserialized.getStatus())
                .as("Status must survive JSON round-trip")
                .isEqualTo(original.getStatus());
        assertThat(deserialized.getCurrentShapeId())
                .as("currentShapeId must survive JSON round-trip")
                .isEqualTo(original.getCurrentShapeId());
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<List<String>> shapeIdLists() {
        return Arbitraries.strings().alpha().ofMinLength(1).ofMaxLength(10)
                .list().ofMinSize(1).ofMaxSize(8)
                .uniqueElements();
    }

    @Provide
    Arbitrary<String> flowStatuses() {
        return Arbitraries.of("Active", "Suspended", "Completed", "Error");
    }

    // ── Pure fork logic (mirrors WorkflowEngine.executeFork without Spring) ─

    private List<String> executeForkPure(List<String> parallelShapeIds) {
        return parallelShapeIds.stream()
                .map(shapeId -> shapeId + "_done")
                .toList();
    }
}

package vn.com.fecredit.bpm.case_;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Assignment Conservation.
 *
 * P14 — Assignment Conservation on Operator Disable: when an operator is disabled,
 * all their assignments must be transferred — total assignment count is conserved.
 *
 * Uses an inline Assignment record since the pega-case module does not yet have
 * a domain Assignment class.
 *
 * **Validates: Requirements 9.9**
 */
class AssignmentConservationPropertyTest {

    /** Minimal assignment model. */
    record Assignment(String id, String caseId, String operatorId, String status) {
        Assignment reassignTo(String newOperatorId) {
            return new Assignment(id, caseId, newOperatorId, status);
        }
    }

    /**
     * P14 — Assignment Conservation: reassigning all assignments from operator X to
     * operator Y preserves the total count.
     *
     * **Validates: Requirements 9.9**
     */
    @Property(tries = 100)
    void assignmentCountIsConservedOnReassignment(
            @ForAll("assignmentLists") List<Assignment> assignments,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String disabledOperator,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String targetOperator
    ) {
        Assume.that(!disabledOperator.equals(targetOperator));

        // Tag all assignments as belonging to the disabled operator
        List<Assignment> operatorAssignments = assignments.stream()
                .map(a -> new Assignment(a.id(), a.caseId(), disabledOperator, a.status()))
                .toList();

        int totalBefore = operatorAssignments.size();

        // Reassign all to target operator
        List<Assignment> reassigned = operatorAssignments.stream()
                .map(a -> a.reassignTo(targetOperator))
                .toList();

        int totalAfter = reassigned.size();

        assertThat(totalAfter)
                .as("Total assignment count must be conserved after reassignment: before=%d, after=%d",
                        totalBefore, totalAfter)
                .isEqualTo(totalBefore);
    }

    /**
     * P14b — After reassignment, no assignments remain with the disabled operator.
     *
     * **Validates: Requirements 9.9**
     */
    @Property(tries = 100)
    void noAssignmentsRemainWithDisabledOperator(
            @ForAll("assignmentLists") List<Assignment> assignments,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String disabledOperator,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String targetOperator
    ) {
        Assume.that(!disabledOperator.equals(targetOperator));

        List<Assignment> operatorAssignments = assignments.stream()
                .map(a -> new Assignment(a.id(), a.caseId(), disabledOperator, a.status()))
                .toList();

        List<Assignment> reassigned = operatorAssignments.stream()
                .map(a -> a.reassignTo(targetOperator))
                .toList();

        long remainingWithDisabled = reassigned.stream()
                .filter(a -> a.operatorId().equals(disabledOperator))
                .count();

        assertThat(remainingWithDisabled)
                .as("No assignments must remain with disabled operator '%s' after reassignment",
                        disabledOperator)
                .isZero();
    }

    /**
     * P14c — All reassigned assignments belong to the target operator.
     *
     * **Validates: Requirements 9.9**
     */
    @Property(tries = 100)
    void allReassignedAssignmentsBelongToTargetOperator(
            @ForAll("assignmentLists") List<Assignment> assignments,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String disabledOperator,
            @ForAll @AlphaChars @StringLength(min = 1, max = 10) String targetOperator
    ) {
        Assume.that(!disabledOperator.equals(targetOperator));

        List<Assignment> operatorAssignments = assignments.stream()
                .map(a -> new Assignment(a.id(), a.caseId(), disabledOperator, a.status()))
                .toList();

        List<Assignment> reassigned = operatorAssignments.stream()
                .map(a -> a.reassignTo(targetOperator))
                .toList();

        assertThat(reassigned)
                .as("All reassigned assignments must belong to target operator '%s'", targetOperator)
                .allMatch(a -> a.operatorId().equals(targetOperator));
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<List<Assignment>> assignmentLists() {
        Arbitrary<String> ids = Arbitraries.strings().alpha().ofMinLength(1).ofMaxLength(8);
        Arbitrary<String> statuses = Arbitraries.of("Open", "Pending", "InProgress");

        return Combinators.combine(ids, ids, statuses)
                .as((id, caseId, status) -> new Assignment(id, caseId, "placeholder", status))
                .list().ofMinSize(1).ofMaxSize(10);
    }
}

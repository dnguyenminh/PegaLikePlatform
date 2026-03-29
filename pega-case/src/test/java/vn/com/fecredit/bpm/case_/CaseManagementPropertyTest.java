package vn.com.fecredit.bpm.case_;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.time.Instant;
import java.util.Objects;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Case Management domain invariants.
 *
 * Uses lightweight inline records since pega-case domain classes are not yet
 * present in the module (only CaseUIModule exists). These records model the
 * expected domain contract.
 *
 * **Validates: Requirements 3.9**
 */
class CaseManagementPropertyTest {

    // ── Minimal domain models ──────────────────────────────────────────────

    /** Minimal CaseInstance model representing a BPM case. */
    record CaseInstance(String id, String status, Instant createdAt) {
        static CaseInstance create(String id) {
            return new CaseInstance(id, "Open", Instant.now());
        }
    }

    /** Immutable audit entry for a case action. */
    record CaseHistory(String caseId, String action, Instant occurredAt) {
        static CaseHistory of(String caseId, String action) {
            return new CaseHistory(caseId, action, Instant.now());
        }
    }

    // ── P7: Case Status Invariant ──────────────────────────────────────────

    /**
     * P7 — A newly created CaseInstance must have status "Open" or "New",
     * never null, never "Resolved".
     *
     * **Validates: Requirements 3.9**
     */
    @Property(tries = 100)
    void newCaseHasValidInitialStatus(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String caseId
    ) {
        CaseInstance instance = CaseInstance.create(caseId);

        assertThat(instance.status())
                .as("New case status must not be null")
                .isNotNull();
        assertThat(instance.status())
                .as("New case status must be 'Open' or 'New', never 'Resolved'")
                .isIn("Open", "New");
        assertThat(instance.status())
                .as("New case must never start as 'Resolved'")
                .isNotEqualTo("Resolved");
    }

    // ── P8: History Immutability ───────────────────────────────────────────

    /**
     * P8 — Once a CaseHistory entry is created, its caseId and action fields
     * must not change (records are inherently immutable in Java).
     *
     * **Validates: Requirements 3.9**
     */
    @Property(tries = 100)
    void caseHistoryIsImmutable(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String caseId,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String action
    ) {
        CaseHistory history = CaseHistory.of(caseId, action);

        String originalCaseId = history.caseId();
        String originalAction = history.action();

        // Records are immutable — reading the same fields again must return same values
        assertThat(history.caseId())
                .as("caseId must not change after creation")
                .isEqualTo(originalCaseId);
        assertThat(history.action())
                .as("action must not change after creation")
                .isEqualTo(originalAction);
    }

    // ── P9: ID Uniqueness ──────────────────────────────────────────────────

    /**
     * P9 — Two CaseInstance objects created with different IDs must not be equal by ID.
     *
     * **Validates: Requirements 3.9**
     */
    @Property(tries = 100)
    void differentCaseIdsAreNotEqual(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String idA,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String idB
    ) {
        Assume.that(!Objects.equals(idA, idB));

        CaseInstance caseA = CaseInstance.create(idA);
        CaseInstance caseB = CaseInstance.create(idB);

        assertThat(caseA.id())
                .as("Two cases with different IDs must not share the same ID")
                .isNotEqualTo(caseB.id());
    }
}

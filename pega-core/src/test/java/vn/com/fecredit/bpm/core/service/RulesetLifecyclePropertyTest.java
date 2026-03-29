package vn.com.fecredit.bpm.core.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.AlphaChars;
import net.jqwik.api.constraints.StringLength;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.domain.Ruleset;
import vn.com.fecredit.bpm.core.domain.RulesetStatus;
import vn.com.fecredit.bpm.core.exception.InvalidRulesetTransitionException;
import vn.com.fecredit.bpm.core.exception.RulesetLockedException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.core.repository.RulesetRepository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

/**
 * Property-Based Tests for Ruleset Lifecycle State Machine.
 *
 * <p><b>Property 15: Ruleset Lifecycle State Machine</b> —
 * Chỉ transition OPEN→LOCKED→AVAILABLE hợp lệ, write trên LOCKED/AVAILABLE bị reject.</p>
 *
 * <p><b>Validates: Requirements B5.1, B5.2, B5.3</b></p>
 */
class RulesetLifecyclePropertyTest {

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> rulesetName() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(15);
    }

    @Provide
    Arbitrary<String> rulesetVersion() {
        return Arbitraries.integers().between(1, 99).list().ofSize(2)
                .map(parts -> "%02d.%02d".formatted(parts.get(0), parts.get(1)));
    }

    @Provide
    Arbitrary<RulesetStatus> nonOpenStatus() {
        return Arbitraries.of(RulesetStatus.LOCKED, RulesetStatus.AVAILABLE);
    }

    @Provide
    Arbitrary<RulesetStatus> anyStatus() {
        return Arbitraries.of(RulesetStatus.OPEN, RulesetStatus.LOCKED, RulesetStatus.AVAILABLE);
    }

    // ── Property 15a: OPEN → LOCKED is a valid transition ────────────────────

    /**
     * <b>Property 15a: OPEN → LOCKED transition is always valid</b>
     *
     * <p>For any ruleset in OPEN state with valid rules, locking must succeed
     * and the resulting status must be LOCKED.</p>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void openToLockedIsValid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.OPEN);

        var result = service.lockRuleset(name, version, "admin");

        assertThat(result.getStatus())
                .as("OPEN → LOCKED must produce LOCKED status")
                .isEqualTo(RulesetStatus.LOCKED);
        assertThat(result.getLockedBy()).isEqualTo("admin");
        assertThat(result.getLockedAt()).isNotNull();
    }

    // ── Property 15b: LOCKED → AVAILABLE is a valid transition ───────────────

    /**
     * <b>Property 15b: LOCKED → AVAILABLE transition is always valid</b>
     *
     * <p>For any ruleset in LOCKED state, publishing must succeed
     * and the resulting status must be AVAILABLE.</p>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void lockedToAvailableIsValid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.LOCKED);

        var result = service.publishRuleset(name, version, "admin");

        assertThat(result.getStatus())
                .as("LOCKED → AVAILABLE must produce AVAILABLE status")
                .isEqualTo(RulesetStatus.AVAILABLE);
        assertThat(result.getPublishedBy()).isEqualTo("admin");
        assertThat(result.getPublishedAt()).isNotNull();
    }

    // ── Property 15c: Backward transitions are always invalid ────────────────

    /**
     * <b>Property 15c: LOCKED → OPEN is always invalid</b>
     *
     * <p>No backward transition from LOCKED to OPEN is allowed.</p>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void lockedToOpenIsInvalid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.LOCKED);

        // lockRuleset on LOCKED → should throw (trying to go LOCKED → LOCKED is also invalid)
        assertThatThrownBy(() -> service.lockRuleset(name, version, "admin"))
                .isInstanceOf(InvalidRulesetTransitionException.class);
    }

    /**
     * <b>Property 15d: AVAILABLE → LOCKED is always invalid</b>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void availableToLockedIsInvalid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.AVAILABLE);

        assertThatThrownBy(() -> service.lockRuleset(name, version, "admin"))
                .isInstanceOf(InvalidRulesetTransitionException.class);
    }

    /**
     * <b>Property 15e: AVAILABLE → OPEN is always invalid</b>
     *
     * <p>There is no direct transition from AVAILABLE back to OPEN.
     * The publish operation on AVAILABLE must also fail.</p>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void availableToOpenIsInvalid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.AVAILABLE);

        // publishRuleset on AVAILABLE → should throw (AVAILABLE → AVAILABLE is invalid)
        assertThatThrownBy(() -> service.publishRuleset(name, version, "admin"))
                .isInstanceOf(InvalidRulesetTransitionException.class);
    }

    /**
     * <b>Property 15f: OPEN → AVAILABLE (skipping LOCKED) is always invalid</b>
     *
     * <p>Must go through LOCKED first before reaching AVAILABLE.</p>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void openToAvailableSkippingLockedIsInvalid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.OPEN);

        assertThatThrownBy(() -> service.publishRuleset(name, version, "admin"))
                .isInstanceOf(InvalidRulesetTransitionException.class);
    }

    // ── Property 15g: Write operations on LOCKED/AVAILABLE are rejected ──────

    /**
     * <b>Property 15g: Write operations on non-OPEN rulesets are always rejected</b>
     *
     * <p>For any ruleset in LOCKED or AVAILABLE state, ensureWritable must throw
     * RulesetLockedException. This guarantees B5.2 and B5.3.</p>
     *
     * <p><b>Validates: Requirements B5.2, B5.3</b></p>
     */
    @Property(tries = 100)
    void writeOnNonOpenRulesetIsRejected(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version,
            @ForAll("nonOpenStatus") RulesetStatus status) {

        var service = buildService(name, version, status);

        assertThatThrownBy(() -> service.ensureWritable(name, version))
                .isInstanceOf(RulesetLockedException.class)
                .hasMessageContaining(status.name());
    }

    // ── Property 15h: Write operations on OPEN rulesets are always allowed ───

    /**
     * <b>Property 15h: Write operations on OPEN rulesets are always allowed</b>
     *
     * <p>For any ruleset in OPEN state, ensureWritable must not throw.</p>
     *
     * <p><b>Validates: Requirements B5.2</b></p>
     */
    @Property(tries = 100)
    void writeOnOpenRulesetIsAllowed(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        var service = buildService(name, version, RulesetStatus.OPEN);

        // Should not throw
        service.ensureWritable(name, version);
    }

    // ── Property 15i: Full lifecycle OPEN → LOCKED → AVAILABLE is valid ──────

    /**
     * <b>Property 15i: The complete lifecycle OPEN → LOCKED → AVAILABLE always succeeds</b>
     *
     * <p>For any ruleset name and version, the full forward lifecycle must work.</p>
     *
     * <p><b>Validates: Requirements B5.1</b></p>
     */
    @Property(tries = 100)
    void fullLifecycleIsValid(
            @ForAll("rulesetName") String name,
            @ForAll("rulesetVersion") String version) {

        // Build a service where the repository returns the same mutable object
        var ruleset = buildRuleset(name, version, RulesetStatus.OPEN);
        var rulesetRepo = Mockito.mock(RulesetRepository.class);
        var ruleRepo = Mockito.mock(RuleRepository.class);
        var validator = new RuleContentValidator();

        when(rulesetRepo.findByNameAndVersion(name, version)).thenReturn(Optional.of(ruleset));
        when(rulesetRepo.save(any(Ruleset.class))).thenAnswer(inv -> inv.getArgument(0));
        when(ruleRepo.findByRulesetNameAndRulesetVersion(name, version)).thenReturn(List.of());

        var service = new RulesetService(rulesetRepo, ruleRepo, validator);

        // Step 1: OPEN → LOCKED
        var locked = service.lockRuleset(name, version, "admin");
        assertThat(locked.getStatus()).isEqualTo(RulesetStatus.LOCKED);

        // Step 2: LOCKED → AVAILABLE
        var available = service.publishRuleset(name, version, "admin");
        assertThat(available.getStatus()).isEqualTo(RulesetStatus.AVAILABLE);

        // Step 3: No further transitions allowed
        assertThatThrownBy(() -> service.lockRuleset(name, version, "admin"))
                .isInstanceOf(InvalidRulesetTransitionException.class);
        assertThatThrownBy(() -> service.publishRuleset(name, version, "admin"))
                .isInstanceOf(InvalidRulesetTransitionException.class);
    }

    // ── Helper: build a RulesetService with mocked dependencies ──────────────

    private RulesetService buildService(String name, String version, RulesetStatus status) {
        var ruleset = buildRuleset(name, version, status);
        var rulesetRepo = Mockito.mock(RulesetRepository.class);
        var ruleRepo = Mockito.mock(RuleRepository.class);
        var validator = new RuleContentValidator();

        when(rulesetRepo.findByNameAndVersion(name, version)).thenReturn(Optional.of(ruleset));
        when(rulesetRepo.save(any(Ruleset.class))).thenAnswer(inv -> inv.getArgument(0));
        when(ruleRepo.findByRulesetNameAndRulesetVersion(name, version)).thenReturn(List.of());

        return new RulesetService(rulesetRepo, ruleRepo, validator);
    }

    private Ruleset buildRuleset(String name, String version, RulesetStatus status) {
        return Ruleset.builder()
                .id(UUID.randomUUID())
                .name(name)
                .version(version)
                .status(status)
                .createdBy("system")
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }
}

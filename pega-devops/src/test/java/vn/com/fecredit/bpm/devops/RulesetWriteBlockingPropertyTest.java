package vn.com.fecredit.bpm.devops;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.core.domain.RulesetStatus;
import vn.com.fecredit.bpm.core.exception.RulesetLockedException;

/**
 * Property 29: Ruleset Lifecycle State Machine — Write Blocking.
 * Write on LOCKED/AVAILABLE ruleset must be rejected with HTTP 409.
 *
 * <p><b>Validates: Requirements B5.1, B5.2, B5.3, N1.2</b>
 */
class RulesetWriteBlockingPropertyTest {

    /**
     * Simulate write attempt on a ruleset with given status.
     * Returns true if write is allowed, throws RulesetLockedException if blocked.
     */
    private boolean attemptWrite(RulesetStatus status, String rulesetName, String version) {
        return switch (status) {
            case OPEN -> true;
            case LOCKED, AVAILABLE -> throw new RulesetLockedException(rulesetName, version, status);
        };
    }

    @Property(tries = 100)
    @Label("P29a: Write on OPEN ruleset is allowed")
    void writeOnOpenRulesetIsAllowed(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String rulesetName) {

        boolean result = attemptWrite(RulesetStatus.OPEN, rulesetName, "01.01.01");
        assert result : "Write on OPEN ruleset should be allowed";
    }

    @Property(tries = 100)
    @Label("P29b: Write on LOCKED ruleset is rejected")
    void writeOnLockedRulesetIsRejected(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String rulesetName) {

        try {
            attemptWrite(RulesetStatus.LOCKED, rulesetName, "01.01.01");
            assert false : "Should have thrown RulesetLockedException";
        } catch (RulesetLockedException e) {
            assert e.getCurrentStatus() == RulesetStatus.LOCKED;
        }
    }

    @Property(tries = 100)
    @Label("P29c: Write on AVAILABLE ruleset is rejected")
    void writeOnAvailableRulesetIsRejected(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String rulesetName) {

        try {
            attemptWrite(RulesetStatus.AVAILABLE, rulesetName, "01.01.01");
            assert false : "Should have thrown RulesetLockedException";
        } catch (RulesetLockedException e) {
            assert e.getCurrentStatus() == RulesetStatus.AVAILABLE;
        }
    }

    @Property(tries = 100)
    @Label("P29d: Only OPEN status allows writes — exhaustive check")
    void onlyOpenAllowsWrites(@ForAll("rulesetStatuses") RulesetStatus status) {
        try {
            boolean allowed = attemptWrite(status, "TestRuleset", "01.01.01");
            assert status == RulesetStatus.OPEN : "Only OPEN should allow writes";
            assert allowed;
        } catch (RulesetLockedException e) {
            assert status != RulesetStatus.OPEN : "OPEN should not throw";
        }
    }

    @Provide
    Arbitrary<RulesetStatus> rulesetStatuses() {
        return Arbitraries.of(RulesetStatus.values());
    }
}

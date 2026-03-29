package vn.com.fecredit.bpm.core.exception;

import vn.com.fecredit.bpm.core.domain.RulesetStatus;

/**
 * Thrown when an invalid state transition is attempted on a Ruleset.
 * E.g., AVAILABLE → OPEN, LOCKED → OPEN, OPEN → AVAILABLE (skipping LOCKED).
 */
public class InvalidRulesetTransitionException extends RuntimeException {

    private final RulesetStatus from;
    private final RulesetStatus to;

    public InvalidRulesetTransitionException(RulesetStatus from, RulesetStatus to) {
        super("Invalid ruleset transition: %s → %s".formatted(from, to));
        this.from = from;
        this.to = to;
    }

    public RulesetStatus getFrom() { return from; }
    public RulesetStatus getTo() { return to; }
}

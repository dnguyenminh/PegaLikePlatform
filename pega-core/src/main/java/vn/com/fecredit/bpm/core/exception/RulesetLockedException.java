package vn.com.fecredit.bpm.core.exception;

import vn.com.fecredit.bpm.core.domain.RulesetStatus;

/**
 * Thrown when a write operation is attempted on a Ruleset that is not OPEN.
 * Maps to HTTP 409 Conflict.
 */
public class RulesetLockedException extends RuntimeException {

    private final String rulesetName;
    private final String rulesetVersion;
    private final RulesetStatus currentStatus;

    public RulesetLockedException(String rulesetName, String rulesetVersion, RulesetStatus currentStatus) {
        super("Ruleset '%s' version '%s' is %s — write operations are not allowed"
                .formatted(rulesetName, rulesetVersion, currentStatus));
        this.rulesetName = rulesetName;
        this.rulesetVersion = rulesetVersion;
        this.currentStatus = currentStatus;
    }

    public String getRulesetName() { return rulesetName; }
    public String getRulesetVersion() { return rulesetVersion; }
    public RulesetStatus getCurrentStatus() { return currentStatus; }
}

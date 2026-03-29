package vn.com.fecredit.bpm.core.domain;

/**
 * Ruleset Type — determines priority in Rule Resolution.
 * APPLICATION > FRAMEWORK > SYSTEM (B4.2)
 */
public enum RulesetType {
    APPLICATION(0),  // Highest priority
    FRAMEWORK(1),
    SYSTEM(2);       // Lowest priority

    private final int priority;

    RulesetType(int priority) {
        this.priority = priority;
    }

    public int getPriority() {
        return priority;
    }
}

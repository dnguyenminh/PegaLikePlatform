package vn.com.fecredit.bpm.devops.domain;

/**
 * Strategy for resolving conflicts when importing a rule that already exists.
 */
public enum ConflictResolution {
    /** Skip the incoming rule, keep existing. */
    SKIP,
    /** Overwrite the existing rule with the incoming one. */
    OVERWRITE,
    /** Create a new version of the rule (bump patch version). */
    VERSION_UP
}

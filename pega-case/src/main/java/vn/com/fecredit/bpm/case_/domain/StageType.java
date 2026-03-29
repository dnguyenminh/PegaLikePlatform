package vn.com.fecredit.bpm.case_.domain;

/**
 * Stage Type enum (§9, GAP-003, GAP-004).
 * Defines the behavior category of a Stage in the Case lifecycle.
 */
public enum StageType {
    /** Initial stage — runs once when case is created. */
    CREATE,
    /** Main processing stage — standard workflow path. */
    PRIMARY,
    /** Alternate path — has re-entry back to Primary path. */
    ALTERNATE,
    /** Final resolution stage — no transition out (except reopen). */
    RESOLUTION
}

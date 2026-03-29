package vn.com.fecredit.bpm.data.service;

/**
 * Timing for Declare Trigger execution — before or after data is persisted to DB.
 * Aligned with Pega Rule-Declare-Trigger (A13.1).
 */
public enum TriggerTiming {
    /** Execute trigger before the entity is saved to database */
    BEFORE_SAVE,
    /** Execute trigger after the entity is saved to database */
    AFTER_SAVE
}

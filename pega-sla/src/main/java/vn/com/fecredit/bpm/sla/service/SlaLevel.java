package vn.com.fecredit.bpm.sla.service;

/**
 * Multi-Level SLA support (GAP-005).
 * SLAs can be attached at Case, Stage, Process, or Step level.
 */
public enum SlaLevel {
    CASE,
    STAGE,
    PROCESS,
    STEP
}

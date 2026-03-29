package vn.com.fecredit.bpm.case_.domain;

/**
 * Step Type enum (GAP-029).
 * Defines the type of action a Step performs within a Process.
 */
public enum StepType {
    /** Collect information from user via form. */
    COLLECT_INFO,
    /** Approval step requiring approve/reject decision. */
    APPROVAL,
    /** Automated step (no user interaction). */
    AUTOMATION,
    /** Send notification (email, SMS, push). */
    SEND_NOTIFICATION,
    /** Launch a sub-process (child flow). */
    SUB_PROCESS,
    /** Custom step with user-defined behavior. */
    CUSTOM
}

package vn.com.fecredit.bpm.agentic.domain;

/**
 * A possible outcome for an Adaptive Model prediction.
 *
 * @param label    the outcome label (e.g. "APPROVE", "REJECT")
 * @param positive whether this is a positive outcome
 */
public record Outcome(
    String label,
    boolean positive
) {}

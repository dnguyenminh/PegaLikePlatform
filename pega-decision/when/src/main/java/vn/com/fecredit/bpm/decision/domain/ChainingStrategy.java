package vn.com.fecredit.bpm.decision.domain;

/**
 * Strategy for evaluating Declare Expressions.
 * <ul>
 *   <li>FORWARD_CHAINING — evaluate dependencies first, then compute target</li>
 *   <li>BACKWARD_CHAINING — start from target, resolve dependencies on demand</li>
 * </ul>
 */
public enum ChainingStrategy {
    FORWARD_CHAINING,
    BACKWARD_CHAINING
}

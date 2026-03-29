package vn.com.fecredit.bpm.core.exception;

/** Flow shape has no outgoing connector. */
public class FlowDeadEndException extends RuntimeException {
    public FlowDeadEndException(String shapeId) {
        super("Flow dead end: shape '%s' has no outgoing connector".formatted(shapeId));
    }
}

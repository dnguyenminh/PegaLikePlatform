package vn.com.fecredit.bpm.core.exception;

/** Assignment already completed. */
public class AssignmentAlreadyCompletedException extends RuntimeException {
    public AssignmentAlreadyCompletedException(String assignmentId) {
        super("Assignment already completed: " + assignmentId);
    }
}

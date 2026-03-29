package vn.com.fecredit.bpm.core.exception;

/** Invalid case status transition. */
public class InvalidStatusTransitionException extends RuntimeException {
    public InvalidStatusTransitionException(String from, String to) {
        super("Invalid status transition from '%s' to '%s'".formatted(from, to));
    }
}

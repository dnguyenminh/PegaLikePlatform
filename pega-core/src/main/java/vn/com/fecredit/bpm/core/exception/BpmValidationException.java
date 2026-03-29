package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 400 Bad Request — validation failures. */
public final class BpmValidationException extends BpmException {
    public BpmValidationException(String message) { this(message, Map.of()); }
    public BpmValidationException(String message, Map<String, Object> details) {
        super("BPM-0400", message, details, null);
    }
    @Override public int httpStatus() { return 400; }
}

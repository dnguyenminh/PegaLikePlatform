package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 409 Conflict. */
public final class BpmConflictException extends BpmException {
    public BpmConflictException(String message) {
        super("BPM-0409", message, Map.of(), null);
    }
    public BpmConflictException(String errorCode, String message) {
        super(errorCode, message, Map.of(), null);
    }
    @Override public int httpStatus() { return 409; }
}

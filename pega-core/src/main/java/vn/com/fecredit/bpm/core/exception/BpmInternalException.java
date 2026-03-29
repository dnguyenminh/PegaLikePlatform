package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 500 Internal Server Error — generic. */
public final class BpmInternalException extends BpmException {
    public BpmInternalException(String message) { this(message, null); }
    public BpmInternalException(String message, Throwable cause) {
        super("BPM-0500", message, Map.of(), null, cause);
    }
    @Override public int httpStatus() { return 500; }
}

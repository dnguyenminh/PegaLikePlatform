package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 403 Forbidden. */
public final class BpmAuthorizationException extends BpmException {
    public BpmAuthorizationException(String message) {
        super("BPM-0403", message, Map.of(), null);
    }
    @Override public int httpStatus() { return 403; }
}

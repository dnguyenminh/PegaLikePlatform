package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 401 Unauthorized. */
public final class BpmAuthenticationException extends BpmException {
    public BpmAuthenticationException(String message) {
        super("BPM-0401", message, Map.of(), null);
    }
    @Override public int httpStatus() { return 401; }
}

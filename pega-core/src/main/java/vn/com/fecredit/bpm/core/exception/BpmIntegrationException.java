package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 502 Bad Gateway — external integration failure. */
public final class BpmIntegrationException extends BpmException {
    public BpmIntegrationException(String message) { this(message, null); }
    public BpmIntegrationException(String message, Throwable cause) {
        super("BPM-0502", message, Map.of(), null, cause);
    }
    @Override public int httpStatus() { return 502; }
}

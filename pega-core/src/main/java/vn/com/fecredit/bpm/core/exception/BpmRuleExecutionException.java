package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 500 Internal — rule execution failure. */
public final class BpmRuleExecutionException extends BpmException {
    public BpmRuleExecutionException(String message) { this(message, null); }
    public BpmRuleExecutionException(String message, Throwable cause) {
        super("BPM-0500", message, Map.of(), null, cause);
    }
    @Override public int httpStatus() { return 500; }
}

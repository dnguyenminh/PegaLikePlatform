package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 504 Gateway Timeout. */
public final class BpmTimeoutException extends BpmException {
    public BpmTimeoutException(String message) {
        super("BPM-0504", message, Map.of(), null);
    }
    @Override public int httpStatus() { return 504; }
}

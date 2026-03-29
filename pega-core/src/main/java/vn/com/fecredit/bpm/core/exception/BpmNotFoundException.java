package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/** 404 Not Found. */
public final class BpmNotFoundException extends BpmException {
    public BpmNotFoundException(String message) {
        super("BPM-0404", message, Map.of(), null);
    }
    @Override public int httpStatus() { return 404; }
}

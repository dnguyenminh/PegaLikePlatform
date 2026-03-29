package vn.com.fecredit.bpm.core.exception;

import java.util.Map;

/**
 * Sealed abstract base for all BPM platform exceptions.
 * Each subclass maps to a specific HTTP status code.
 */
public sealed abstract class BpmException extends RuntimeException permits
        BpmValidationException,
        BpmNotFoundException,
        BpmAuthenticationException,
        BpmAuthorizationException,
        BpmConflictException,
        BpmRuleExecutionException,
        BpmIntegrationException,
        BpmTimeoutException,
        BpmInternalException {

    private final String errorCode;
    private final Map<String, Object> details;
    private final String traceId;

    protected BpmException(String errorCode, String message, Map<String, Object> details, String traceId) {
        super(message);
        this.errorCode = errorCode;
        this.details = details != null ? details : Map.of();
        this.traceId = traceId;
    }

    protected BpmException(String errorCode, String message, Map<String, Object> details, String traceId, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
        this.details = details != null ? details : Map.of();
        this.traceId = traceId;
    }

    public String errorCode() { return errorCode; }
    public Map<String, Object> details() { return details; }
    public String traceId() { return traceId; }
    public abstract int httpStatus();
}

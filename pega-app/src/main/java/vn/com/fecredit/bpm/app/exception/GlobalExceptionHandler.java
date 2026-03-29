package vn.com.fecredit.bpm.app.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;
import vn.com.fecredit.bpm.core.exception.*;
import vn.com.fecredit.bpm.core.tenant.TenantIsolationViolationException;

import java.net.URI;
import java.time.Instant;
import java.util.UUID;

/**
 * Global exception handler mapping BpmException hierarchy to RFC 7807 ProblemDetail.
 * WARN for 4xx, ERROR for 5xx. No stack traces in production.
 */
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(BpmException.class)
    public ProblemDetail handleBpmException(BpmException ex) {
        var status = HttpStatus.valueOf(ex.httpStatus());
        var pd = ProblemDetail.forStatusAndDetail(status, ex.getMessage());
        pd.setTitle(status.getReasonPhrase());
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/" + ex.errorCode()));
        pd.setProperty("errorCode", ex.errorCode());
        pd.setProperty("traceId", ex.traceId() != null ? ex.traceId() : UUID.randomUUID().toString());
        pd.setProperty("timestamp", Instant.now());
        if (!ex.details().isEmpty()) {
            pd.setProperty("details", ex.details());
        }
        if (ex.httpStatus() >= 500) {
            log.error("BPM Error [{}]: {}", ex.errorCode(), ex.getMessage(), ex);
        } else {
            log.warn("BPM Error [{}]: {}", ex.errorCode(), ex.getMessage());
        }
        return pd;
    }

    @ExceptionHandler(TenantIsolationViolationException.class)
    public ProblemDetail handleTenantIsolation(TenantIsolationViolationException ex) {
        var pd = ProblemDetail.forStatusAndDetail(HttpStatus.FORBIDDEN, ex.getMessage());
        pd.setTitle("Tenant Isolation Violation");
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/BPM-TENANT"));
        pd.setProperty("timestamp", Instant.now());
        log.error("Tenant isolation violation: {}", ex.getMessage());
        return pd;
    }

    @ExceptionHandler(RuleNotFoundException.class)
    public ProblemDetail handleRuleNotFound(RuleNotFoundException ex) {
        var pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Rule Not Found");
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/BPM-0404"));
        pd.setProperty("timestamp", Instant.now());
        log.warn("Rule not found: {}", ex.getMessage());
        return pd;
    }

    @ExceptionHandler(RulesetLockedException.class)
    public ProblemDetail handleRulesetLocked(RulesetLockedException ex) {
        var pd = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
        pd.setTitle("Ruleset Locked");
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/BPM-0409"));
        pd.setProperty("timestamp", Instant.now());
        log.warn("Ruleset locked: {}", ex.getMessage());
        return pd;
    }

    @ExceptionHandler(RuleValidationException.class)
    public ProblemDetail handleRuleValidation(RuleValidationException ex) {
        var pd = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, ex.getMessage());
        pd.setTitle("Validation Error");
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/BPM-0400"));
        pd.setProperty("errors", ex.getErrors());
        pd.setProperty("timestamp", Instant.now());
        log.warn("Validation error: {}", ex.getMessage());
        return pd;
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ProblemDetail handleIllegalArgument(IllegalArgumentException ex) {
        var pd = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, ex.getMessage());
        pd.setTitle("Bad Request");
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/BPM-0400"));
        pd.setProperty("timestamp", Instant.now());
        log.warn("Bad request: {}", ex.getMessage());
        return pd;
    }

    @ExceptionHandler(RuntimeException.class)
    public ProblemDetail handleRuntimeException(RuntimeException ex) {
        var pd = ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR, ex.getMessage());
        pd.setTitle("Internal Server Error");
        pd.setType(URI.create("https://bpm.fecredit.com.vn/errors/BPM-0500"));
        pd.setProperty("timestamp", Instant.now());
        log.error("Unhandled exception: {}", ex.getMessage(), ex);
        return pd;
    }
}

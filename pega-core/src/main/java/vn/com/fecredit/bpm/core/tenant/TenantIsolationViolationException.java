package vn.com.fecredit.bpm.core.tenant;

/**
 * Thrown when cross-tenant data access is detected.
 */
public class TenantIsolationViolationException extends RuntimeException {
    public TenantIsolationViolationException(String message) {
        super(message);
    }
}

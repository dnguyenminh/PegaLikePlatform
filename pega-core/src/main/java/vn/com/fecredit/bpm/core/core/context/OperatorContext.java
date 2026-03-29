package vn.com.fecredit.bpm.core.core.context;

import java.util.List;

/**
 * Immutable operator (user) context propagated via ScopedValue across Virtual Threads.
 * Populated from JWT claims after authentication.
 *
 * Usage:
 * <pre>
 *   ScopedValue.where(OperatorContext.CURRENT, operatorCtx).run(() -> {
 *       OperatorContext op = OperatorContext.CURRENT.get();
 *       if (op.hasRole("CaseWorker")) { .. }
 *   });
 * </pre>
 */
public record OperatorContext(
        String operatorId,
        String username,
        String tenantId,
        String accessGroupId,
        List<String> roles,
        String organization,
        String division
) {
    /** ScopedValue carrier — safe for Virtual Thread propagation. */
    public static final ScopedValue<OperatorContext> CURRENT = ScopedValue.newInstance();

    /**
     * Check whether this operator has a specific role.
     */
    public boolean hasRole(String role) {
        return roles != null && roles.contains(role);
    }
}

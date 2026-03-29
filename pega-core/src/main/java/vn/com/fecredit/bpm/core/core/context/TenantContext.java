package vn.com.fecredit.bpm.core.core.context;

/**
 * Immutable tenant context propagated via ScopedValue across Virtual Threads.
 *
 * Usage:
 * <pre>
 *   ScopedValue.where(TenantContext.CURRENT, TenantContext.of("acme")).run(() -> {
 *       TenantContext ctx = TenantContext.CURRENT.get();
 *   });
 * </pre>
 */
public record TenantContext(String tenantId, String schemaName) {

    /** ScopedValue carrier — safe for Virtual Thread propagation. */
    public static final ScopedValue<TenantContext> CURRENT = ScopedValue.newInstance();

    /**
     * Create a TenantContext, deriving the PostgreSQL schema name from the tenant ID.
     * Schema name is lowercased and non-alphanumeric characters replaced with underscores.
     */
    public static TenantContext of(String tenantId) {
        String schema = "tenant_" + tenantId.toLowerCase().replaceAll("[^a-z0-9]", "_");
        return new TenantContext(tenantId, schema);
    }
}

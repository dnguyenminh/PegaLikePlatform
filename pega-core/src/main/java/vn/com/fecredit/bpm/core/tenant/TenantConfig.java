package vn.com.fecredit.bpm.core.tenant;

/**
 * Tenant configuration with resolution order: Tenant → App → System.
 */
public record TenantConfig(
        String tenantId,
        String schemaName,
        boolean active,
        String displayName,
        String defaultLocale
) {
    public static TenantConfig of(String tenantId) {
        String schema = "tenant_" + tenantId.toLowerCase().replaceAll("[^a-z0-9]", "_");
        return new TenantConfig(tenantId, schema, true, tenantId, "en");
    }
}

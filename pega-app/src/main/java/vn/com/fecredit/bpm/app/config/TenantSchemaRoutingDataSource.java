package vn.com.fecredit.bpm.app.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.datasource.lookup.AbstractRoutingDataSource;

/**
 * TenantSchemaRoutingDataSource — route connection đến đúng PostgreSQL schema theo tenantId.
 * Dùng AbstractRoutingDataSource của Spring để chọn DataSource dựa trên ThreadLocal context.
 *
 * <p>Trong môi trường production, mỗi tenant có schema riêng trong cùng PostgreSQL database.
 * Ví dụ: tenant "acme" → schema "tenant_acme", tenant "default" → schema "public".
 */
public class TenantSchemaRoutingDataSource extends AbstractRoutingDataSource {

    private static final Logger log = LoggerFactory.getLogger(TenantSchemaRoutingDataSource.class);

    /** ThreadLocal lưu tenantId hiện tại cho mỗi request */
    private static final ThreadLocal<String> currentTenant = new ThreadLocal<>();

    public static void setCurrentTenant(String tenantId) {
        log.debug("Switching to tenant schema: {}", tenantId);
        currentTenant.set(tenantId);
    }

    public static String getCurrentTenant() {
        return currentTenant.get();
    }

    public static void clearCurrentTenant() {
        currentTenant.remove();
    }

    @Override
    protected Object determineCurrentLookupKey() {
        String tenant = currentTenant.get();
        if (tenant == null || tenant.isBlank()) {
            return "default";
        }
        return tenant;
    }
}

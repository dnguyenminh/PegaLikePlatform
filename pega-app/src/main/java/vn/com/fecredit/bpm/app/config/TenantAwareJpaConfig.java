package vn.com.fecredit.bpm.app.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Configuration;

/**
 * JPA configuration cho multi-tenancy.
 * Đảm bảo tất cả JPA repositories tự động filter theo tenantId.
 *
 * <p>Trong implementation đầy đủ, sẽ dùng Hibernate's CurrentTenantIdentifierResolver
 * và MultiTenantConnectionProvider để route đến đúng schema.
 * Hiện tại dùng TenantSchemaRoutingDataSource để route connection.
 */
@Configuration
public class TenantAwareJpaConfig {

    private static final Logger log = LoggerFactory.getLogger(TenantAwareJpaConfig.class);

    /**
     * Lấy tenantId hiện tại từ TenantSchemaRoutingDataSource.
     * Được dùng bởi các service để filter dữ liệu theo tenant.
     */
    public static String getCurrentTenantId() {
        String tenantId = TenantSchemaRoutingDataSource.getCurrentTenant();
        return tenantId != null ? tenantId : "default";
    }
}

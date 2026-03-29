package vn.com.fecredit.bpm.app.service;

import org.flywaydb.core.Flyway;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.Statement;
import java.util.Collections;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

/**
 * TenantOnboardingService — tạo schema mới và chạy Flyway migration khi onboard tenant.
 * Mỗi tenant có schema riêng trong PostgreSQL: tenant_{tenantId}.
 */
@Service
public class TenantOnboardingService {

    private static final Logger log = LoggerFactory.getLogger(TenantOnboardingService.class);

    private final DataSource dataSource;
    private final Map<String, Boolean> onboardedTenants = new ConcurrentHashMap<>();

    public TenantOnboardingService(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    /**
     * Onboard một tenant mới: tạo schema và chạy Flyway migration.
     *
     * @param tenantId ID của tenant (sẽ được dùng làm tên schema: tenant_{tenantId})
     */
    public void onboardTenant(String tenantId) {
        if (onboardedTenants.containsKey(tenantId)) {
            log.info("Tenant {} đã được onboard trước đó, bỏ qua.", tenantId);
            return;
        }

        String schemaName = "tenant_" + tenantId.toLowerCase().replaceAll("[^a-z0-9_]", "_");
        log.info("Onboarding tenant: {} (schema: {})", tenantId, schemaName);

        try {
            // 1. Tạo schema nếu chưa tồn tại
            createSchema(schemaName);

            // 2. Chạy Flyway migration cho schema mới
            runFlywayMigration(schemaName);

            onboardedTenants.put(tenantId, true);
            log.info("Tenant {} onboarded thành công với schema {}", tenantId, schemaName);

        } catch (Exception e) {
            log.error("Lỗi khi onboard tenant {}: {}", tenantId, e.getMessage(), e);
            throw new RuntimeException("Tenant onboarding failed for: " + tenantId, e);
        }
    }

    /**
     * Kiểm tra tenant đã được onboard chưa.
     */
    public boolean isTenantOnboarded(String tenantId) {
        return onboardedTenants.containsKey(tenantId);
    }

    /**
     * Lấy danh sách tất cả tenant đã onboard.
     */
    public Set<String> getOnboardedTenants() {
        return Collections.unmodifiableSet(onboardedTenants.keySet());
    }

    private void createSchema(String schemaName) throws Exception {
        try (Connection conn = dataSource.getConnection();
             Statement stmt = conn.createStatement()) {
            stmt.execute("CREATE SCHEMA IF NOT EXISTS " + schemaName);
            log.debug("Schema {} tạo thành công (hoặc đã tồn tại)", schemaName);
        }
    }

    private void runFlywayMigration(String schemaName) {
        Flyway flyway = Flyway.configure()
                .dataSource(dataSource)
                .schemas(schemaName)
                .locations("classpath:db/migration")
                .baselineOnMigrate(true)
                .load();

        flyway.migrate();
        log.info("Flyway migration hoàn thành cho schema {}", schemaName);
    }
}

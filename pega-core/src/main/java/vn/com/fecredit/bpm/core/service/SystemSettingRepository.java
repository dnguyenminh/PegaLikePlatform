package vn.com.fecredit.bpm.core.service;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Repository for SystemSetting entity.
 */
@Repository
public interface SystemSettingRepository extends JpaRepository<SystemSetting, UUID> {

    Optional<SystemSetting> findBySettingKeyAndTenantId(String settingKey, String tenantId);

    Optional<SystemSetting> findBySettingKeyAndTenantIdIsNull(String settingKey);

    List<SystemSetting> findByTenantId(String tenantId);
}

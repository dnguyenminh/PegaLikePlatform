package vn.com.fecredit.bpm.core.feature;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface FeatureToggleRepository extends JpaRepository<FeatureToggle, UUID> {
    Optional<FeatureToggle> findByFeatureKeyAndTenantId(String key, String tenantId);
    Optional<FeatureToggle> findByFeatureKeyAndTenantIdIsNull(String key);
    List<FeatureToggle> findByTenantId(String tenantId);
}

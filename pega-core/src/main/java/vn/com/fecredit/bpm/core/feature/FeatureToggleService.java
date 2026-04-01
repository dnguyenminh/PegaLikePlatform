package vn.com.fecredit.bpm.core.feature;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * Feature Toggle Service (GAP-114).
 * Cached feature flag checks with tenant-level override.
 */
@Service
public class FeatureToggleService {

    private final FeatureToggleRepository repository;
    private final Cache<String, Boolean> cache;

    public FeatureToggleService(FeatureToggleRepository repository) {
        this.repository = repository;
        this.cache = Caffeine.newBuilder()
                .maximumSize(500)
                .expireAfterWrite(5, TimeUnit.MINUTES)
                .build();
    }

    public boolean isEnabled(String featureKey, String tenantId) {
        String cacheKey = tenantId + ":" + featureKey;
        return cache.get(cacheKey, k -> {
            // Tenant-specific first, then system-level fallback
            return repository.findByFeatureKeyAndTenantId(featureKey, tenantId)
                    .or(() -> repository.findByFeatureKeyAndTenantIdIsNull(featureKey))
                    .map(FeatureToggle::isEnabled)
                    .orElse(false);
        });
    }

    public FeatureToggle save(FeatureToggle toggle) {
        FeatureToggle saved = repository.save(toggle);
        cache.invalidate(saved.getTenantId() + ":" + saved.getFeatureKey());
        return saved;
    }

    public java.util.Optional<FeatureToggle> findByKey(String featureKey, String tenantId) {
        return repository.findByFeatureKeyAndTenantId(featureKey, tenantId);
    }

    public List<FeatureToggle> findAll(String tenantId) {
        return repository.findByTenantId(tenantId);
    }
}

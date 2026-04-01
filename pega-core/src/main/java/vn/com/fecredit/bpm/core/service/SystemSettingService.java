package vn.com.fecredit.bpm.core.service;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.TimeUnit;

/**
 * Service for Dynamic System Settings with Caffeine cache + invalidation (§12).
 * Tenant-aware: each tenant has its own settings, with system-level fallback.
 */
@Service
public class SystemSettingService {

    private final SystemSettingRepository repository;
    private final Cache<String, Optional<String>> cache;

    public SystemSettingService(SystemSettingRepository repository) {
        this.repository = repository;
        this.cache = Caffeine.newBuilder()
                .maximumSize(1_000)
                .expireAfterWrite(10, TimeUnit.MINUTES)
                .build();
    }

    public Optional<String> getValue(String key, String tenantId) {
        String cacheKey = tenantId + ":" + key;
        return cache.get(cacheKey, k -> {
            // Tenant-specific first, then system-level fallback
            Optional<SystemSetting> setting = repository.findBySettingKeyAndTenantId(key, tenantId);
            if (setting.isEmpty()) {
                setting = repository.findBySettingKeyAndTenantIdIsNull(key);
            }
            return setting.map(SystemSetting::getSettingValue);
        });
    }

    public SystemSetting save(SystemSetting setting) {
        SystemSetting saved = repository.save(setting);
        invalidateCache(saved.getSettingKey(), saved.getTenantId());
        return saved;
    }

    public Optional<SystemSetting> findByKey(String key, String tenantId) {
        return repository.findBySettingKeyAndTenantId(key, tenantId);
    }

    public List<SystemSetting> findAll(String tenantId) {
        return repository.findByTenantId(tenantId);
    }

    public void invalidateCache(String key, String tenantId) {
        cache.invalidate(tenantId + ":" + key);
        cache.invalidate("null:" + key);
    }

    public void invalidateAll() {
        cache.invalidateAll();
    }
}

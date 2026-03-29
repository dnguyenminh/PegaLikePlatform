package vn.com.fecredit.bpm.core.tenant;

import org.hibernate.cfg.AvailableSettings;
import org.hibernate.context.spi.CurrentTenantIdentifierResolver;
import org.springframework.boot.autoconfigure.orm.jpa.HibernatePropertiesCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import vn.com.fecredit.bpm.core.core.context.TenantContext;

/**
 * Hibernate Multi-Tenancy configuration using SCHEMA strategy.
 * Resolves tenant from ScopedValue context, falls back to "public".
 */
@Configuration
public class MultiTenancyConfig {

    @Bean
    public CurrentTenantIdentifierResolver<String> tenantIdentifierResolver() {
        return new CurrentTenantIdentifierResolver<>() {
            @Override
            public String resolveCurrentTenantIdentifier() {
                if (TenantContext.CURRENT.isBound()) {
                    return TenantContext.CURRENT.get().schemaName();
                }
                return "public";
            }

            @Override
            public boolean validateExistingCurrentSessions() {
                return false;
            }
        };
    }

    @Bean
    public HibernatePropertiesCustomizer hibernatePropertiesCustomizer(
            CurrentTenantIdentifierResolver<String> resolver) {
        return properties -> {
            properties.put(AvailableSettings.MULTI_TENANT_IDENTIFIER_RESOLVER, resolver);
        };
    }
}

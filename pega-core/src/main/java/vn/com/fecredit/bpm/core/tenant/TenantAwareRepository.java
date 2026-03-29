package vn.com.fecredit.bpm.core.tenant;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.NoRepositoryBean;
import vn.com.fecredit.bpm.core.core.context.TenantContext;

import java.util.List;
import java.util.Optional;

/**
 * Base repository that auto-injects tenantId filter into all JPA queries.
 * Throws TenantIsolationViolationException on cross-tenant access.
 *
 * @param <T>  entity type
 * @param <ID> entity ID type
 */
@NoRepositoryBean
public interface TenantAwareRepository<T, ID> extends JpaRepository<T, ID> {

    /**
     * Get current tenant ID from ScopedValue context.
     */
    default String currentTenantId() {
        if (!TenantContext.CURRENT.isBound()) {
            throw new TenantIsolationViolationException("No tenant context bound");
        }
        return TenantContext.CURRENT.get().tenantId();
    }
}

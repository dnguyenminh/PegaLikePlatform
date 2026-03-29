package vn.com.fecredit.bpm.core.monitoring;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.UUID;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLogEntry, UUID> {

    Page<AuditLogEntry> findByTenantIdOrderByTimestampDesc(String tenantId, Pageable pageable);

    Page<AuditLogEntry> findByResourceTypeAndResourceIdOrderByTimestampDesc(
            String resourceType, String resourceId, Pageable pageable);

    Page<AuditLogEntry> findByTimestampBetweenOrderByTimestampDesc(
            Instant from, Instant to, Pageable pageable);
}

package vn.com.fecredit.bpm.core.monitoring;

import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.Instant;

/**
 * Immutable audit log service. Records are append-only.
 */
@Service
public class AuditLogService {

    private static final Logger log = LoggerFactory.getLogger(AuditLogService.class);
    private final AuditLogRepository repository;

    public AuditLogService(AuditLogRepository repository) {
        this.repository = repository;
    }

    public AuditLogEntry record(String tenantId, String operatorId, String action,
                                String resourceType, String resourceId,
                                JsonNode oldValue, JsonNode newValue,
                                String ipAddress, String traceId) {
        var entry = new AuditLogEntry(tenantId, operatorId, action,
                resourceType, resourceId, oldValue, newValue, ipAddress, traceId);
        var saved = repository.save(entry);
        log.info("Audit: {} {} {} by {} [{}]", action, resourceType, resourceId, operatorId, traceId);
        return saved;
    }

    public Page<AuditLogEntry> search(String tenantId, Pageable pageable) {
        return repository.findByTenantIdOrderByTimestampDesc(tenantId, pageable);
    }

    public Page<AuditLogEntry> searchByResource(String resourceType, String resourceId, Pageable pageable) {
        return repository.findByResourceTypeAndResourceIdOrderByTimestampDesc(resourceType, resourceId, pageable);
    }

    public Page<AuditLogEntry> searchByTimeRange(Instant from, Instant to, Pageable pageable) {
        return repository.findByTimestampBetweenOrderByTimestampDesc(from, to, pageable);
    }
}

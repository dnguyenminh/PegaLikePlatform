package vn.com.fecredit.bpm.core.monitoring;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST API for audit log search and export.
 */
@RestController
@RequestMapping("/api/v1/audit")
public class AuditLogController {

    private final AuditLogService auditLogService;

    public AuditLogController(AuditLogService auditLogService) {
        this.auditLogService = auditLogService;
    }

    @GetMapping
    public ResponseEntity<Page<AuditLogEntry>> search(
            @RequestParam(required = false) String tenantId,
            @RequestParam(required = false) String resourceType,
            @RequestParam(required = false) String resourceId,
            Pageable pageable) {
        if (resourceType != null && resourceId != null) {
            return ResponseEntity.ok(auditLogService.searchByResource(resourceType, resourceId, pageable));
        }
        if (tenantId != null) {
            return ResponseEntity.ok(auditLogService.search(tenantId, pageable));
        }
        return ResponseEntity.ok(auditLogService.search("default", pageable));
    }
}

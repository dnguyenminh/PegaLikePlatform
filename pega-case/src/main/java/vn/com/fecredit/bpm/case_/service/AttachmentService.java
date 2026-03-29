package vn.com.fecredit.bpm.case_.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.case_.domain.CaseAttachment;
import vn.com.fecredit.bpm.case_.repository.CaseAttachmentRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Attachment service (GAP-016 + GAP-L2 virus scanning).
 */
@Service
public class AttachmentService {

    private static final Logger log = LoggerFactory.getLogger(AttachmentService.class);

    private final CaseAttachmentRepository repository;
    private final VirusScanService virusScanService;

    public AttachmentService(CaseAttachmentRepository repository, VirusScanService virusScanService) {
        this.repository = repository;
        this.virusScanService = virusScanService;
    }

    public CaseAttachment upload(CaseAttachment attachment) {
        attachment.setScanStatus("SCANNING");
        CaseAttachment saved = repository.save(attachment);

        // Async-style scan (runs inline for simplicity; wrap in @Async for production)
        try {
            var outcome = virusScanService.scan(saved.getStoragePath(), saved.getFileName());
            saved.setScanStatus(switch (outcome.result()) {
                case CLEAN -> "CLEAN";
                case INFECTED -> "INFECTED";
                case ERROR -> "SCAN_ERROR";
            });
            if (outcome.result() == VirusScanService.ScanResult.INFECTED) {
                log.warn("Virus detected in attachment {}: {}", saved.getId(), outcome.detail());
            }
        } catch (Exception e) {
            log.error("Virus scan failed for attachment {}: {}", saved.getId(), e.getMessage());
            saved.setScanStatus("SCAN_ERROR");
        }

        return repository.save(saved);
    }

    public List<CaseAttachment> getAttachments(String caseId) {
        return repository.findByCaseIdOrderByCreatedAtDesc(caseId);
    }

    public Optional<CaseAttachment> getAttachment(UUID id) {
        return repository.findById(id);
    }

    public void delete(UUID id) {
        repository.deleteById(id);
    }
}

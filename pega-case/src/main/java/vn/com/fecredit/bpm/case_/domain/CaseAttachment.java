package vn.com.fecredit.bpm.case_.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * Case Attachment entity (GAP-016).
 * Supports file upload, categories, and virus scan status.
 */
@Entity
@Table(name = "case_attachments")
public class CaseAttachment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "case_id", nullable = false, length = 20)
    private String caseId;

    @Column(name = "file_name", nullable = false, length = 500)
    private String fileName;

    @Column(name = "content_type", length = 100)
    private String contentType;

    @Column(name = "file_size")
    private Long fileSize;

    @Column(name = "storage_path", length = 1000)
    private String storagePath;

    @Column(name = "category", length = 50)
    private String category;

    @Column(name = "uploaded_by", nullable = false, length = 100)
    private String uploadedBy;

    @Column(name = "scan_status", length = 20)
    private String scanStatus;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() { createdAt = Instant.now(); }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getCaseId() { return caseId; }
    public void setCaseId(String caseId) { this.caseId = caseId; }
    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    public String getContentType() { return contentType; }
    public void setContentType(String ct) { this.contentType = ct; }
    public Long getFileSize() { return fileSize; }
    public void setFileSize(Long fileSize) { this.fileSize = fileSize; }
    public String getStoragePath() { return storagePath; }
    public void setStoragePath(String p) { this.storagePath = p; }
    public String getCategory() { return category; }
    public void setCategory(String c) { this.category = c; }
    public String getUploadedBy() { return uploadedBy; }
    public void setUploadedBy(String u) { this.uploadedBy = u; }
    public String getScanStatus() { return scanStatus; }
    public void setScanStatus(String s) { this.scanStatus = s; }
    public Instant getCreatedAt() { return createdAt; }
}

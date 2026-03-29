package vn.com.fecredit.bpm.case_.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * Case Comment entity for Pulse/Comments feature (GAP-015).
 * Supports threaded replies and private comments.
 */
@Entity
@Table(name = "case_comments")
public class CaseComment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "case_id", nullable = false, length = 20)
    private String caseId;

    @Column(name = "parent_id")
    private UUID parentId;

    @Column(name = "author_id", nullable = false, length = 100)
    private String authorId;

    @Column(name = "content", nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "post_type", length = 20)
    private String postType;

    @Column(name = "is_private", nullable = false)
    private boolean isPrivate;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() { createdAt = Instant.now(); }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getCaseId() { return caseId; }
    public void setCaseId(String caseId) { this.caseId = caseId; }
    public UUID getParentId() { return parentId; }
    public void setParentId(UUID parentId) { this.parentId = parentId; }
    public String getAuthorId() { return authorId; }
    public void setAuthorId(String authorId) { this.authorId = authorId; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getPostType() { return postType; }
    public void setPostType(String postType) { this.postType = postType; }
    public boolean isPrivate() { return isPrivate; }
    public void setPrivate(boolean p) { this.isPrivate = p; }
    public Instant getCreatedAt() { return createdAt; }
}

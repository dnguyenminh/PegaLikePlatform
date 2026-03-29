package vn.com.fecredit.bpm.core.feature;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

/**
 * Feature Toggle entity (GAP-114).
 * Controls feature availability at system or tenant level.
 */
@Entity
@Table(name = "feature_toggles", uniqueConstraints =
    @UniqueConstraint(columnNames = {"feature_key", "tenant_id"}))
public class FeatureToggle {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "feature_key", nullable = false, length = 100)
    private String featureKey;

    @Column(name = "enabled", nullable = false)
    private boolean enabled;

    @Column(name = "description")
    private String description;

    @Column(name = "tenant_id", length = 100)
    private String tenantId;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() { createdAt = updatedAt = Instant.now(); }

    @PreUpdate
    void onUpdate() { updatedAt = Instant.now(); }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getFeatureKey() { return featureKey; }
    public void setFeatureKey(String k) { this.featureKey = k; }
    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean e) { this.enabled = e; }
    public String getDescription() { return description; }
    public void setDescription(String d) { this.description = d; }
    public String getTenantId() { return tenantId; }
    public void setTenantId(String t) { this.tenantId = t; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}

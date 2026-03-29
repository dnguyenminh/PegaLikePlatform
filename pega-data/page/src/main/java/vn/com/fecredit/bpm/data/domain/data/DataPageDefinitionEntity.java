package vn.com.fecredit.bpm.data.domain.data;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * JPA entity for data_page_definitions table.
 * Represents a Pega Data Page definition.
 */
@Entity
@Table(name = "data_page_definitions")
public class DataPageDefinitionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(length = 1000)
    private String description;

    /** SINGLE_OBJECT or LIST */
    @Column(nullable = false)
    private String structure = "SINGLE_OBJECT";

    /** THREAD, REQUESTOR, NODE */
    @Column(nullable = false)
    private String scope = "REQUESTOR";

    /** Source type: Connector, Activity, Report, Lookup */
    @Column(nullable = false)
    private String sourceType = "Connector";

    /** Reference to source (connector name, activity name, etc.) */
    private String sourceReference;

    /** JSON parameters for the source */
    @Column(columnDefinition = "TEXT")
    private String sourceParamsJson;

    /** Object class this data page returns */
    private String objectClass;

    /** Cache TTL in seconds */
    private int cacheTtlSeconds = 300;

    /** Refresh strategy: None, Periodic, WhenExpired */
    private String refreshStrategy = "WhenExpired";

    private String tenantId;
    private Instant createdAt;
    private Instant updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = Instant.now();
        updatedAt = Instant.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getStructure() { return structure; }
    public void setStructure(String structure) { this.structure = structure; }
    public String getScope() { return scope; }
    public void setScope(String scope) { this.scope = scope; }
    public String getSourceType() { return sourceType; }
    public void setSourceType(String sourceType) { this.sourceType = sourceType; }
    public String getSourceReference() { return sourceReference; }
    public void setSourceReference(String sourceReference) { this.sourceReference = sourceReference; }
    public String getSourceParamsJson() { return sourceParamsJson; }
    public void setSourceParamsJson(String sourceParamsJson) { this.sourceParamsJson = sourceParamsJson; }
    public String getObjectClass() { return objectClass; }
    public void setObjectClass(String objectClass) { this.objectClass = objectClass; }
    public int getCacheTtlSeconds() { return cacheTtlSeconds; }
    public void setCacheTtlSeconds(int cacheTtlSeconds) { this.cacheTtlSeconds = cacheTtlSeconds; }
    public String getRefreshStrategy() { return refreshStrategy; }
    public void setRefreshStrategy(String refreshStrategy) { this.refreshStrategy = refreshStrategy; }
    public String getTenantId() { return tenantId; }
    public void setTenantId(String tenantId) { this.tenantId = tenantId; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}

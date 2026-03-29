package vn.com.fecredit.bpm.data.domain.data;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Data Page definition - equivalent to Pega's Rule-Obj-DataPage.
 * Cached data access layer that loads data from connectors, activities, or reports.
 */
@Entity
@Table(name = "data_page_definition")
public class DataPageDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Data page name (e.g. D_CustomerList, D_AccountDetails) */
    @Column(nullable = false, unique = true)
    private String name;

    @Column(length = 500)
    private String description;

    /** Scope: Thread, Requestor, Node */
    @Column(nullable = false)
    private String scope = "Requestor";

    /** Structure: List or Page */
    @Column(nullable = false)
    private String structure = "Page";

    /** Object class that this data page represents */
    @Column(nullable = false)
    private String objectClass;

    /** Source type: Connector, Activity, Report, DataTransform */
    @Column(nullable = false)
    private String sourceType = "Connector";

    /** Source reference (connector name, activity name, etc.) */
    private String sourceReference;

    /** Refresh strategy: None, ReloadOnce, ReloadIfOlder */
    @Column(nullable = false)
    private String refreshStrategy = "ReloadIfOlder";

    /** Cache TTL in seconds */
    private int cacheTtlSeconds = 300;

    /** JSON parameters definition: [{name, type, required, defaultValue}] */
    @Column(columnDefinition = "TEXT")
    private String parametersJson;

    /** JSON edit data transform reference for writable data pages */
    private String editDataTransform;

    /** JSON save data transform reference */
    private String saveDataTransform;

    /** Whether this data page is editable (writable) */
    private boolean editable = false;

    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;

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
    public String getScope() { return scope; }
    public void setScope(String scope) { this.scope = scope; }
    public String getStructure() { return structure; }
    public void setStructure(String structure) { this.structure = structure; }
    public String getObjectClass() { return objectClass; }
    public void setObjectClass(String objectClass) { this.objectClass = objectClass; }
    public String getSourceType() { return sourceType; }
    public void setSourceType(String sourceType) { this.sourceType = sourceType; }
    public String getSourceReference() { return sourceReference; }
    public void setSourceReference(String sourceReference) { this.sourceReference = sourceReference; }
    public String getRefreshStrategy() { return refreshStrategy; }
    public void setRefreshStrategy(String refreshStrategy) { this.refreshStrategy = refreshStrategy; }
    public int getCacheTtlSeconds() { return cacheTtlSeconds; }
    public void setCacheTtlSeconds(int cacheTtlSeconds) { this.cacheTtlSeconds = cacheTtlSeconds; }
    public String getParametersJson() { return parametersJson; }
    public void setParametersJson(String parametersJson) { this.parametersJson = parametersJson; }
    public String getEditDataTransform() { return editDataTransform; }
    public void setEditDataTransform(String editDataTransform) { this.editDataTransform = editDataTransform; }
    public String getSaveDataTransform() { return saveDataTransform; }
    public void setSaveDataTransform(String saveDataTransform) { this.saveDataTransform = saveDataTransform; }
    public boolean isEditable() { return editable; }
    public void setEditable(boolean editable) { this.editable = editable; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}
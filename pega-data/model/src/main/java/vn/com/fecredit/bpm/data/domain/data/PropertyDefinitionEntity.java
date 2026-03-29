package vn.com.fecredit.bpm.data.domain.data;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * JPA entity for property_definitions table.
 */
@Entity
@Table(name = "property_definitions")
public class PropertyDefinitionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String className;

    @Column(nullable = false)
    private String propertyName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PropertyType propertyType = PropertyType.TEXT;

    /** For PAGE/PAGE_LIST/PAGE_GROUP: the referenced class name */
    private String pageClass;

    /** Whether this property is required */
    private boolean required = false;

    /** Whether this property is read-only */
    private boolean readOnly = false;

    /** Whether this is a system property (pxCreate*, pxUpdate*) */
    private boolean systemProperty = false;

    /** Default value as string */
    private String defaultValue;

    /** Validation rule name */
    private String validationRule;

    /** JSON schema constraints */
    @Column(columnDefinition = "TEXT")
    private String constraintsJson;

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
    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }
    public String getPropertyName() { return propertyName; }
    public void setPropertyName(String propertyName) { this.propertyName = propertyName; }
    public PropertyType getPropertyType() { return propertyType; }
    public void setPropertyType(PropertyType propertyType) { this.propertyType = propertyType; }
    public String getPageClass() { return pageClass; }
    public void setPageClass(String pageClass) { this.pageClass = pageClass; }
    public boolean isRequired() { return required; }
    public void setRequired(boolean required) { this.required = required; }
    public boolean isReadOnly() { return readOnly; }
    public void setReadOnly(boolean readOnly) { this.readOnly = readOnly; }
    public boolean isSystemProperty() { return systemProperty; }
    public void setSystemProperty(boolean systemProperty) { this.systemProperty = systemProperty; }
    public String getDefaultValue() { return defaultValue; }
    public void setDefaultValue(String defaultValue) { this.defaultValue = defaultValue; }
    public String getValidationRule() { return validationRule; }
    public void setValidationRule(String validationRule) { this.validationRule = validationRule; }
    public String getConstraintsJson() { return constraintsJson; }
    public void setConstraintsJson(String constraintsJson) { this.constraintsJson = constraintsJson; }
    public String getTenantId() { return tenantId; }
    public void setTenantId(String tenantId) { this.tenantId = tenantId; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}

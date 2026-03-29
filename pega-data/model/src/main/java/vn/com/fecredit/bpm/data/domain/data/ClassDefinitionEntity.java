package vn.com.fecredit.bpm.data.domain.data;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * JPA entity for class_definitions table.
 * Represents a Pega Class (Data Model class).
 */
@Entity
@Table(name = "class_definitions")
public class ClassDefinitionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String className;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ClassType classType = ClassType.CONCRETE_CLASS;

    /** Parent class for inheritance */
    private String parentClassName;

    /** JSON array of abstract method signatures */
    @Column(columnDefinition = "TEXT")
    private String abstractMethodsJson;

    /** Whether this class is abstract */
    private boolean abstractClass = false;

    /** Tenant isolation */
    private String tenantId;

    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;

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
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public ClassType getClassType() { return classType; }
    public void setClassType(ClassType classType) { this.classType = classType; }
    public String getParentClassName() { return parentClassName; }
    public void setParentClassName(String parentClassName) { this.parentClassName = parentClassName; }
    public String getAbstractMethodsJson() { return abstractMethodsJson; }
    public void setAbstractMethodsJson(String abstractMethodsJson) { this.abstractMethodsJson = abstractMethodsJson; }
    public boolean isAbstractClass() { return abstractClass; }
    public void setAbstractClass(boolean abstractClass) { this.abstractClass = abstractClass; }
    public String getTenantId() { return tenantId; }
    public void setTenantId(String tenantId) { this.tenantId = tenantId; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
    public String getUpdatedBy() { return updatedBy; }
    public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }
}

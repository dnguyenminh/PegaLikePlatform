package vn.com.fecredit.bpm.decision.domain.rules;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Data Transform definition - equivalent to Pega's pyDataTransform.
 * Maps and transforms data between pages/classes.
 */
@Entity
@Table(name = "data_transform_definition")
public class DataTransformDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String className;

    @Column(length = 500)
    private String description;

    /**
     * JSON array of transform actions:
     * [
     *   { "action": "Set", "target": ".Amount", "source": ".RequestedAmount", "relation": "equal" },
     *   { "action": "Append", "target": ".History()", "source": ".CurrentEntry" },
     *   { "action": "Apply-DataTransform", "target": "", "dataTransformName": "pyDefault" },
     *   { "action": "Remove", "target": ".TempData" },
     *   { "action": "When", "condition": ".Amount > 10000", "thenActions": [..], "elseActions": [..] },
     *   { "action": "ForEachPage", "target": ".Items()", "actions": [..] }
     * ]
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String actionsJson;

    /** Source class for the transform */
    private String sourceClassName;

    /** Target class for the transform */
    private String targetClassName;

    /** Whether this is a pyDefault data transform */
    private boolean isDefault = false;

    @Column(nullable = false)
    private String rulesetName = "default";

    @Column(nullable = false)
    private String rulesetVersion = "01-01-01";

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
    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getActionsJson() { return actionsJson; }
    public void setActionsJson(String actionsJson) { this.actionsJson = actionsJson; }
    public String getSourceClassName() { return sourceClassName; }
    public void setSourceClassName(String sourceClassName) { this.sourceClassName = sourceClassName; }
    public String getTargetClassName() { return targetClassName; }
    public void setTargetClassName(String targetClassName) { this.targetClassName = targetClassName; }
    public boolean isDefault() { return isDefault; }
    public void setDefault(boolean aDefault) { isDefault = aDefault; }
    public String getRulesetName() { return rulesetName; }
    public void setRulesetName(String rulesetName) { this.rulesetName = rulesetName; }
    public String getRulesetVersion() { return rulesetVersion; }
    public void setRulesetVersion(String rulesetVersion) { this.rulesetVersion = rulesetVersion; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}
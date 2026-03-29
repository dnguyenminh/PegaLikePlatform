package vn.com.fecredit.bpm.ui.domain.ui;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Section/View definition - equivalent to Pega's Rule-HTML-Section (Constellation DX).
 * JSON-driven UI layout definition for dynamic form rendering.
 */
@Entity
@Table(name = "section_definition")
public class SectionDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String className;

    @Column(length = 500)
    private String description;

    /** Section type: Form, Summary, Details, List, Dashboard */
    @Column(nullable = false)
    private String sectionType = "Form";

    /**
     * JSON layout definition (Constellation DX Component format):
     * {
     *   "type": "Region",
     *   "children": [
     *     {
     *       "type": "TextInput",
     *       "config": { "label": "Name", "property": ".Name", "required": true }
     *     },
     *     {
     *       "type": "Dropdown",
     *       "config": { "label": "Status", "property": ".Status", "dataPage": "D_StatusList" }
     *     },
     *     {
     *       "type": "Region",
     *       "layout": "Inline",
     *       "children": [..]
     *     }
     *   ]
     * }
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String layoutJson;

    /**
     * JSON visibility/enable conditions:
     * [{ "target": ".Amount", "visibility": "whenRule:isHighValue", "enabled": true }]
     */
    @Column(columnDefinition = "TEXT")
    private String conditionsJson;

    /**
     * JSON action definitions (flow actions, local actions):
     * [{ "name": "Submit", "type": "FlowAction", "flowActionRef": "pyDefault" }]
     */
    @Column(columnDefinition = "TEXT")
    private String actionsJson;

    /** Harness type if this is a harness: Perform, Review, Confirm, New */
    private String harnessType;

    /** Template reference for reusable templates */
    private String templateRef;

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
    public String getSectionType() { return sectionType; }
    public void setSectionType(String sectionType) { this.sectionType = sectionType; }
    public String getLayoutJson() { return layoutJson; }
    public void setLayoutJson(String layoutJson) { this.layoutJson = layoutJson; }
    public String getConditionsJson() { return conditionsJson; }
    public void setConditionsJson(String conditionsJson) { this.conditionsJson = conditionsJson; }
    public String getActionsJson() { return actionsJson; }
    public void setActionsJson(String actionsJson) { this.actionsJson = actionsJson; }
    public String getHarnessType() { return harnessType; }
    public void setHarnessType(String harnessType) { this.harnessType = harnessType; }
    public String getTemplateRef() { return templateRef; }
    public void setTemplateRef(String templateRef) { this.templateRef = templateRef; }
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
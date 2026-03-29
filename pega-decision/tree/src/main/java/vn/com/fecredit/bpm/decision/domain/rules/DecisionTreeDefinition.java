package vn.com.fecredit.bpm.decision.domain.rules;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Decision Tree definition - equivalent to Pega's pyDecisionTree.
 * Stores hierarchical branching rules as a tree structure.
 */
@Entity
@Table(name = "decision_tree_definition")
public class DecisionTreeDefinition {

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
     * JSON tree structure:
     * {
     *   "property": ".Status",
     *   "branches": [
     *     { "operator": "equals", "value": "Approved", "result": {..}, "children": [..] },
     *     { "operator": "equals", "value": "Rejected", "result": {..} }
     *   ],
     *   "otherwise": { "result": {..} }
     * }
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String treeJson;

    /** Return type: String, Boolean, Integer, Decimal, DateTime */
    @Column(nullable = false)
    private String returnType = "String";

    @Column(nullable = false)
    private String rulesetName = "default";

    @Column(nullable = false)
    private String rulesetVersion = "01-01-01";

    private String circumstanceValue;
    private String circumstanceProperty;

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
    public String getTreeJson() { return treeJson; }
    public void setTreeJson(String treeJson) { this.treeJson = treeJson; }
    public String getReturnType() { return returnType; }
    public void setReturnType(String returnType) { this.returnType = returnType; }
    public String getRulesetName() { return rulesetName; }
    public void setRulesetName(String rulesetName) { this.rulesetName = rulesetName; }
    public String getRulesetVersion() { return rulesetVersion; }
    public void setRulesetVersion(String rulesetVersion) { this.rulesetVersion = rulesetVersion; }
    public String getCircumstanceValue() { return circumstanceValue; }
    public void setCircumstanceValue(String circumstanceValue) { this.circumstanceValue = circumstanceValue; }
    public String getCircumstanceProperty() { return circumstanceProperty; }
    public void setCircumstanceProperty(String circumstanceProperty) { this.circumstanceProperty = circumstanceProperty; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}
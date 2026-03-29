package vn.com.fecredit.bpm.decision.domain.rules;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * When Rule definition - equivalent to Pega's pyWhenRule.
 * Boolean condition evaluator that can be used in flows, UI visibility, validations.
 */
@Entity
@Table(name = "when_rule_definition")
public class WhenRuleDefinition {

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
     * JSON condition expression:
     * {
     *   "logic": "AND",
     *   "conditions": [
     *     { "property": ".Amount", "operator": "greaterThan", "value": "10000" },
     *     { "property": ".Status", "operator": "notEquals", "value": "Closed" }
     *   ],
     *   "nestedGroups": [
     *     { "logic": "OR", "conditions": [..] }
     *   ]
     * }
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String conditionJson;

    /** Usage context: Flow, UI, Validation, Declare */
    @Column(nullable = false)
    private String usageContext = "Flow";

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
    public String getConditionJson() { return conditionJson; }
    public void setConditionJson(String conditionJson) { this.conditionJson = conditionJson; }
    public String getUsageContext() { return usageContext; }
    public void setUsageContext(String usageContext) { this.usageContext = usageContext; }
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
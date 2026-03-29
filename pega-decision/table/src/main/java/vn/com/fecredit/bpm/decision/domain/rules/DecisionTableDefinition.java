package vn.com.fecredit.bpm.decision.domain.rules;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Decision Table definition - equivalent to Pega's pyDecisionTable.
 * Stores tabular business rules with conditions and actions.
 */
@Entity
@Table(name = "decision_table_definition")
public class DecisionTableDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String className; // owning class (e.g. "Work-FinancialConsolidation")

    @Column(length = 500)
    private String description;

    /** Evaluation mode: FIRST_HIT or ALL_HITS */
    @Column(nullable = false)
    private String evaluationMode = "FIRST_HIT";

    /** JSON array of column definitions: [{name, type, operator, property}] */
    @Column(columnDefinition = "TEXT")
    private String columnsJson;

    /** JSON array of rows: [[{value, operator}..], ..] */
    @Column(columnDefinition = "TEXT")
    private String rowsJson;

    /** JSON array of result columns: [{name, property, type}] */
    @Column(columnDefinition = "TEXT")
    private String resultColumnsJson;

    /** Otherwise/default result as JSON */
    @Column(columnDefinition = "TEXT")
    private String otherwiseResultJson;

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
    public String getEvaluationMode() { return evaluationMode; }
    public void setEvaluationMode(String evaluationMode) { this.evaluationMode = evaluationMode; }
    public String getColumnsJson() { return columnsJson; }
    public void setColumnsJson(String columnsJson) { this.columnsJson = columnsJson; }
    public String getRowsJson() { return rowsJson; }
    public void setRowsJson(String rowsJson) { this.rowsJson = rowsJson; }
    public String getResultColumnsJson() { return resultColumnsJson; }
    public void setResultColumnsJson(String resultColumnsJson) { this.resultColumnsJson = resultColumnsJson; }
    public String getOtherwiseResultJson() { return otherwiseResultJson; }
    public void setOtherwiseResultJson(String otherwiseResultJson) { this.otherwiseResultJson = otherwiseResultJson; }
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
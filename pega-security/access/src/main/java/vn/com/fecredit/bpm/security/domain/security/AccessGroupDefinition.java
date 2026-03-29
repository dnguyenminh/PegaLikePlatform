package vn.com.fecredit.bpm.security.domain.security;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.List;

/**
 * Access Group definition - equivalent to Pega's Data-Admin-Access-Group.
 * Container for roles, ruleset stack, portal, and application context.
 */
@Entity
@Table(name = "access_group_definition")
public class AccessGroupDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 500)
    private String description;

    /** Application name this access group belongs to */
    @Column(nullable = false)
    private String applicationName;

    /** Application version */
    private String applicationVersion;

    /**
     * JSON ruleset stack (ordered from top to bottom):
     * [{"name": "FinConsolidation", "version": "01-01-01"},
     *  {"name": "PegaRULES", "version": "08-09-01"}]
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String rulesetStackJson;

    /**
     * JSON array of access role names:
     * ["PegaRULES:SysAdm4", "FinConsolidation:User", "FinConsolidation:Manager"]
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String rolesJson;

    // For compatibility with test payloads that send a 'roles' array.
    @com.fasterxml.jackson.annotation.JsonProperty("roles")
    public void setRoles(List<String> roles) {
        if (roles == null) {
            this.rolesJson = "[]";
        } else {
            try {
                this.rolesJson = new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(roles);
            } catch (Exception e) {
                this.rolesJson = "[]";
            }
        }
    }

    @com.fasterxml.jackson.annotation.JsonProperty("roles")
    public List<String> getRoles() {
        if (this.rolesJson == null || this.rolesJson.isEmpty()) return java.util.Collections.emptyList();
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper().readValue(this.rolesJson, new com.fasterxml.jackson.core.type.TypeReference<List<String>>() {});
        } catch (Exception e) {
            return java.util.Collections.emptyList();
        }
    }

    @com.fasterxml.jackson.annotation.JsonProperty("rulesetStack")
    public List<java.util.Map<String, String>> getRulesetStack() {
        if (this.rulesetStackJson == null || this.rulesetStackJson.isEmpty()) return java.util.Collections.emptyList();
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper().readValue(this.rulesetStackJson, new com.fasterxml.jackson.core.type.TypeReference<List<java.util.Map<String, String>>>() {});
        } catch (Exception e) {
            return java.util.Collections.emptyList();
        }
    }

    @com.fasterxml.jackson.annotation.JsonProperty("rulesetStack")
    public void setRulesetStack(List<java.util.Map<String, String>> stack) {
        if (stack == null) {
            this.rulesetStackJson = "[]";
        } else {
            try {
                this.rulesetStackJson = new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(stack);
            } catch (Exception e) {
                this.rulesetStackJson = "[]";
            }
        }
    }

    /** Default portal/workspace for this access group */
    private String defaultPortal;

    /** Default case type for creating new work */
    private String defaultCaseType;

    /**
     * JSON ABAC attribute-based policies:
     * [{"attribute": "Department", "operator": "equals", "value": "Finance", "effect": "Allow"}]
     */
    @Column(columnDefinition = "TEXT")
    private String abacPoliciesJson;

    /** Work pool for case assignment */
    private String workPool;

    /** Class-level access restrictions as JSON */
    @Column(columnDefinition = "TEXT")
    private String classAccessJson;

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
    public String getApplicationName() { return applicationName; }
    public void setApplicationName(String applicationName) { this.applicationName = applicationName; }
    public String getApplicationVersion() { return applicationVersion; }
    public void setApplicationVersion(String applicationVersion) { this.applicationVersion = applicationVersion; }
    @com.fasterxml.jackson.annotation.JsonIgnore
    public String getRulesetStackJson() { return rulesetStackJson; }
    public void setRulesetStackJson(String rulesetStackJson) { this.rulesetStackJson = rulesetStackJson; }
    @com.fasterxml.jackson.annotation.JsonIgnore
    public String getRolesJson() { return rolesJson; }
    public void setRolesJson(String rolesJson) { this.rolesJson = rolesJson; }
    public String getDefaultPortal() { return defaultPortal; }
    public void setDefaultPortal(String defaultPortal) { this.defaultPortal = defaultPortal; }
    public String getDefaultCaseType() { return defaultCaseType; }
    public void setDefaultCaseType(String defaultCaseType) { this.defaultCaseType = defaultCaseType; }
    public String getAbacPoliciesJson() { return abacPoliciesJson; }
    public void setAbacPoliciesJson(String abacPoliciesJson) { this.abacPoliciesJson = abacPoliciesJson; }
    public String getWorkPool() { return workPool; }
    public void setWorkPool(String workPool) { this.workPool = workPool; }
    public String getClassAccessJson() { return classAccessJson; }
    public void setClassAccessJson(String classAccessJson) { this.classAccessJson = classAccessJson; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}
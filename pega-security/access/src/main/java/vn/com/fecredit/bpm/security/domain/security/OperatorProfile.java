package vn.com.fecredit.bpm.security.domain.security;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Operator Profile - equivalent to Pega's Data-Admin-Operator-ID.
 * Represents a system user with authentication and access configuration.
 */
@Entity
@Table(name = "operator_profile")
public class OperatorProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String operatorId;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String email;

    private String department;
    private String title;
    private String organization;

    /** Reference to default Access Group */
    private String defaultAccessGroup;

    /**
     * JSON array of available access groups:
     * ["PegaRULES:SysAdm4", "FinConsolidation:Users", "FinConsolidation:Managers"]
     */
    @Column(columnDefinition = "TEXT")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String availableAccessGroupsJson;

    /** Authentication type: Internal, LDAP, OIDC, SAML */
    @Column(nullable = false)
    private String authType = "Internal";

    /** Hashed password for Internal auth */
    private String passwordHash;

    /** External identity provider ID */
    private String externalIdpId;

    /** Whether the account is locked */
    private boolean locked = false;

    /** Whether the account is disabled */
    private boolean disabled = false;

    /** Number of failed login attempts */
    private int failedLoginAttempts = 0;

    /** Last successful login timestamp */
    private Instant lastLoginAt;

    /** JSON skills: [{"name": "Java", "level": 5}, {"name": "Review", "level": 3}] */
    @Column(columnDefinition = "TEXT")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String skillsJson;

    /** Work calendar reference */
    private String workCalendar;

    /** Locale/language preference */
    private String locale = "en_US";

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
    public String getOperatorId() { return operatorId; }
    public void setOperatorId(String operatorId) { this.operatorId = operatorId; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getOrganization() { return organization; }
    public void setOrganization(String organization) { this.organization = organization; }
    public String getDefaultAccessGroup() { return defaultAccessGroup; }
    public void setDefaultAccessGroup(String defaultAccessGroup) { this.defaultAccessGroup = defaultAccessGroup; }
    @com.fasterxml.jackson.annotation.JsonProperty("availableAccessGroups")
    public void setAvailableAccessGroups(java.util.List<String> groups) {
        if (groups == null) {
            this.availableAccessGroupsJson = "[]";
        } else {
            try {
                this.availableAccessGroupsJson = new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(groups);
            } catch (Exception e) {
                this.availableAccessGroupsJson = "[]";
            }
        }
    }

    @com.fasterxml.jackson.annotation.JsonProperty("availableAccessGroups")
    public java.util.List<String> getAvailableAccessGroups() {
        if (this.availableAccessGroupsJson == null || this.availableAccessGroupsJson.isEmpty()) return java.util.Collections.emptyList();
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper().readValue(this.availableAccessGroupsJson, new com.fasterxml.jackson.core.type.TypeReference<java.util.List<String>>() {});
        } catch (Exception e) {
            return java.util.Collections.emptyList();
        }
    }

    @com.fasterxml.jackson.annotation.JsonIgnore
    public String getAvailableAccessGroupsJson() { return availableAccessGroupsJson; }
    public void setAvailableAccessGroupsJson(String availableAccessGroupsJson) { this.availableAccessGroupsJson = availableAccessGroupsJson; }
    public String getAuthType() { return authType; }
    public void setAuthType(String authType) { this.authType = authType; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getExternalIdpId() { return externalIdpId; }
    public void setExternalIdpId(String externalIdpId) { this.externalIdpId = externalIdpId; }
    public boolean isLocked() { return locked; }
    public void setLocked(boolean locked) { this.locked = locked; }
    public boolean isDisabled() { return disabled; }
    public void setDisabled(boolean disabled) { this.disabled = disabled; }
    public int getFailedLoginAttempts() { return failedLoginAttempts; }
    public void setFailedLoginAttempts(int failedLoginAttempts) { this.failedLoginAttempts = failedLoginAttempts; }
    public Instant getLastLoginAt() { return lastLoginAt; }
    public void setLastLoginAt(Instant lastLoginAt) { this.lastLoginAt = lastLoginAt; }
    @com.fasterxml.jackson.annotation.JsonIgnore
    public String getSkillsJson() { return skillsJson; }
    public void setSkillsJson(String skillsJson) { this.skillsJson = skillsJson; }
    public String getWorkCalendar() { return workCalendar; }
    public void setWorkCalendar(String workCalendar) { this.workCalendar = workCalendar; }
    public String getLocale() { return locale; }
    public void setLocale(String locale) { this.locale = locale; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}
---
name: security-rbac-abac
description: Expert skill for building Security, RBAC, ABAC, Access Groups, Access Roles, Operators, and Authentication mirroring Pega Infinity 25 security model.
version: "1.0"
tags: [security, rbac, abac, access-control, pega-clone]
---

# Security & Access Control Skill

This skill enables the AI agent to build a **Security Layer** replicating **Pega Infinity '25** access control including Operators, Access Groups, Access Roles, Privileges, RBAC, ABAC, and Row-Level Security.

## 1. Core Concepts (Pega Mapping)

| Pega Concept | Our Implementation | Description |
|---|---|---|
| Operator ID | `Operator` entity | A user/service account |
| Access Group | `AccessGroup` entity | Role container binding operator to application |
| Access Role | `AccessRole` entity | Defines permissions for a persona |
| Privilege | `Privilege` entity | Fine-grained permission token |
| Access When | `AccessWhenRule` | Condition-based access control |
| Access Deny | `AccessDenyRule` | Explicit denial rule |
| Access of Role to Object | `RoleObjectAccess` | CRUD permissions per class |
| When Condition (ABAC) | `AttributePolicy` | Attribute-based access condition |
| Application | `Application` entity | Container for rulesets and access groups |
| Ruleset Stack | `RulesetStack` | Ordered set of rulesets for resolution |

## 2. Security Architecture

```
┌─────────────────────────────────────────────────────┐
│                    OPERATOR                          │
│  (User: john.doe@company.com)                       │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │            ACCESS GROUP                       │   │
│  │  (FinancialApp:Underwriter)                   │   │
│  │                                               │   │
│  │  Application: FinancialConsolidation          │   │
│  │  Default Portal: WorkerPortal                 │   │
│  │  Ruleset Stack: [FinApp:01-01, Shared:01-01]  │   │
│  │                                               │   │
│  │  ┌──────────────────────────────────────┐    │   │
│  │  │         ACCESS ROLES                  │    │   │
│  │  │  - PegaRULES:User                     │    │   │
│  │  │  - FinApp:Underwriter                 │    │   │
│  │  │  - FinApp:CaseWorker                  │    │   │
│  │  │                                       │    │   │
│  │  │  Each role defines:                   │    │   │
│  │  │  ┌──────────────────────────────┐    │    │   │
│  │  │  │ PRIVILEGES                    │    │    │   │
│  │  │  │ - CanApproveLoan             │    │    │   │
│  │  │  │ - CanViewSensitiveData       │    │    │   │
│  │  │  │ - CanEscalateCase            │    │    │   │
│  │  │  └──────────────────────────────┘    │    │   │
│  │  │  ┌──────────────────────────────┐    │    │   │
│  │  │  │ ROLE-TO-OBJECT ACCESS        │    │    │   │
│  │  │  │ Work-Cover-Loan: CRUD        │    │    │   │
│  │  │  │ Data-Party: R only           │    │    │   │
│  │  │  └──────────────────────────────┘    │    │   │
│  │  └──────────────────────────────────────┘    │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

## 3. Entity Schemas

### 3.1 Operator
```java
public record OperatorDefinition(
    String id,
    String username,
    String fullName,
    String email,
    String organizationUnit,
    String division,
    String title,
    String defaultAccessGroup,
    List<String> accessGroupIds,
    Map<String, String> skills,        // Skill name -> proficiency level
    String managerId,
    String workGroup,
    String timeZone,
    String locale,
    boolean isActive,
    LocalDateTime lastLogin,
    PasswordPolicy passwordPolicy
) {}
```

### 3.2 Access Group
```java
public record AccessGroupDefinition(
    String id,
    String name,
    String applicationName,
    String applicationVersion,
    String defaultPortal,
    List<String> roleNames,
    RulesetStack rulesetStack,
    String organization,
    String division,
    Map<String, Object> clientSettings,
    List<String> dataPageAccess          // Allowed data pages
) {}

public record RulesetStack(
    String name,
    List<RulesetEntry> entries
) {}

public record RulesetEntry(
    String rulesetName,
    String majorVersion,               // e.g., "01"
    String minorVersion,               // e.g., "01"
    boolean isProduction
) {}
```

### 3.3 Access Role
```java
public record AccessRoleDefinition(
    String id,
    String name,
    String shortDescription,
    List<String> privileges,
    List<RoleObjectAccess> objectAccess,
    String rulesetName,
    String rulesetVersion,
    boolean isProductionLevel
) {}

public record RoleObjectAccess(
    String className,                  // e.g., "Work-Cover-LoanApp"
    boolean canCreate,
    boolean canRead,
    boolean canUpdate,
    boolean canDelete,
    String accessCondition,            // Optional ABAC when rule
    List<String> propertyExclusions    // Properties hidden from this role
) {}
```

### 3.4 Privilege
```java
public record Privilege(
    String name,
    String description,
    String rulesetName,
    String rulesetVersion
) {}
```

## 4. ABAC (Attribute-Based Access Control)

Beyond RBAC, implement attribute-based conditions:

```java
public record AttributePolicy(
    String id,
    String name,
    String resourceClass,              // Class being protected
    String action,                     // "READ" | "UPDATE" | "DELETE"
    ABACExpression condition,
    String effect                      // "ALLOW" | "DENY"
) {}

public sealed interface ABACExpression permits
    SubjectAttribute, ResourceAttribute, EnvironmentAttribute, CompoundABAC {
    
    // Check against the current user's attributes
    record SubjectAttribute(
        String attribute,              // e.g., "division", "organization"
        String operator,
        String value
    ) implements ABACExpression {}
    
    // Check against the resource's data
    record ResourceAttribute(
        String propertyRef,            // e.g., ".AssignedDivision"
        String operator,
        String subjectAttribute        // Compare resource data with user attribute
    ) implements ABACExpression {}
    
    // Check environment conditions
    record EnvironmentAttribute(
        String attribute,              // e.g., "currentTime", "ipAddress"
        String operator,
        String value
    ) implements ABACExpression {}
    
    // Combine multiple conditions
    record CompoundABAC(
        LogicOperator operator,        // AND, OR, NOT
        List<ABACExpression> children
    ) implements ABACExpression {}
}

// Example: Only division managers can see cases in their division
// SubjectAttribute("role", "HAS", "Manager")
// AND ResourceAttribute(".Division", "=", "operator.division")
```

## 5. Authentication & SSO

```java
public record AuthenticationConfig(
    String provider,                   // "LOCAL" | "OIDC" | "SAML" | "LDAP"
    OIDCConfig oidc,
    LDAPConfig ldap,
    PasswordPolicy passwordPolicy,
    MFAConfig mfa,
    SessionConfig session
) {}

public record OIDCConfig(
    String issuerUrl,
    String clientId,
    String clientSecretRef,
    String[] scopes,
    String claimMappingOperatorId,
    String claimMappingEmail,
    String claimMappingRoles
) {}

public record SessionConfig(
    int sessionTimeoutMinutes,
    int maxConcurrentSessions,
    boolean requireReauthForSensitive,
    String cookieName,
    boolean httpOnly,
    boolean secure
) {}
```

## 6. Security Interceptor Pipeline

```
Request → Authentication Filter
       → Session Validation
       → Access Group Resolution
       → RBAC Check (Role + Privilege)
       → ABAC Check (Attribute Policy)
       → Row-Level Security Filter
       → Property-Level Security Filter
       → ✅ Proceed / ❌ 403 Forbidden
```

## 7. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/login` | Authenticate operator |
| POST | `/api/v1/auth/logout` | End session |
| POST | `/api/v1/auth/refresh` | Refresh JWT token |
| GET | `/api/v1/operators/{id}` | Get operator details |
| POST | `/api/v1/operators` | Create operator |
| PUT | `/api/v1/operators/{id}` | Update operator |
| GET | `/api/v1/access-groups` | List access groups |
| POST | `/api/v1/access-groups` | Create access group |
| GET | `/api/v1/access-roles` | List access roles |
| POST | `/api/v1/access-roles` | Create access role |
| GET | `/api/v1/privileges` | List all privileges |
| POST | `/api/v1/security/check` | Check access for operation |

## 8. Database Schema

```sql
CREATE TABLE operators (
    id VARCHAR(100) PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name VARCHAR(255),
    email VARCHAR(255),
    organization VARCHAR(100),
    division VARCHAR(100),
    title VARCHAR(100),
    default_access_group_id VARCHAR(100),
    manager_id VARCHAR(100),
    work_group VARCHAR(100),
    skills JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE access_groups (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    application_name VARCHAR(255) NOT NULL,
    application_version VARCHAR(20),
    default_portal VARCHAR(100),
    role_names JSONB NOT NULL,
    ruleset_stack JSONB NOT NULL,
    organization VARCHAR(100),
    division VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE access_roles (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    short_description TEXT,
    privileges JSONB DEFAULT '[]',
    object_access JSONB DEFAULT '[]',
    ruleset_name VARCHAR(100),
    ruleset_version VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE operator_access_groups (
    operator_id VARCHAR(100) REFERENCES operators(id),
    access_group_id VARCHAR(100) REFERENCES access_groups(id),
    PRIMARY KEY (operator_id, access_group_id)
);

CREATE TABLE audit_log (
    id BIGSERIAL PRIMARY KEY,
    operator_id VARCHAR(100),
    action VARCHAR(100),
    resource_type VARCHAR(100),
    resource_id VARCHAR(255),
    result VARCHAR(20),
    details JSONB,
    ip_address VARCHAR(50),
    timestamp TIMESTAMP DEFAULT NOW()
);
```

## 9. Event Hooks

- `auth.login.success` → Log audit entry, update last login
- `auth.login.failed` → Increment failed attempts, check lockout
- `auth.session.expired` → Cleanup resources
- `security.access.denied` → Log denial, alert if suspicious
- `security.privilege.checked` → Audit sensitive privilege usage
- `operator.created` → Provision default access
- `operator.deactivated` → Revoke all sessions
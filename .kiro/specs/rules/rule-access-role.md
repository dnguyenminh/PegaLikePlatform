# Rule-Access-Role — RBAC & Security

## Requirements

### Yêu Cầu A8: Nhóm 7 — Security & System Policies (3 Rule Types)

**User Story:** Là một Security Administrator, tôi muốn định nghĩa chính sách bảo mật và cấu hình hệ thống bằng metadata, để quản lý quyền truy cập và tham số hệ thống tập trung.

> **Tham khảo Pega — Access Group Instance List & Designer:**
![Access Group Designer — Tab Definition hiển thị: Group Name, Application, Default Portal, Roles list, Ruleset Name](../../../screenshots/84-access-group-designer-definition-tab.png)

> **Tham khảo Pega — Access Role to Object & Privilege:**
![Access Role to Object Designer — Tab Security hiển thị permissions matrix (Read, Write, Delete, Execute) cho mỗi class](../../../screenshots/86-access-role-to-object-designer-security-tab.png)
![Privilege Designer — Tab Roles hiển thị danh sách Roles được gán Privilege](../../../screenshots/88-privilege-designer-roles-tab.png)

> **Tham khảo Pega — Validate Rule Instance List & Designer:**
![Validate Designer — Danh sách validations với property, required flag, format (REGEX, WHEN_RULE), pattern, và errorMessage](../../../screenshots/80-validate-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Role-Obj` — Bảo mật mức đối tượng (RBAC) với accessRole, appliesToClass, và permissions map (read, write, delete, executeActivities, executeReports) với giá trị từ 0-5.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-System-Settings` — Dynamic System Settings (DSS) với rulesetName, settingPurpose, valueType (STRING, INTEGER, DECIMAL, BOOLEAN), và value.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Validate` — Quy tắc kiểm tra hợp lệ với danh sách validations, mỗi validation có property, required flag, format (REGEX, WHEN_RULE), pattern, và errorMessage reference.

---

### Yêu Cầu A21: Nhóm 20 — Security & Auth Policies (2 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa chính sách từ chối quyền và ABAC bằng metadata, để kiểm soát truy cập chi tiết đến mức property.

> **Tham khảo Pega — Access Deny & Access Control Policy:**
![Access Control Policy Instance List — Danh sách các Access Control Policy (ABAC) rules](../../../screenshots/262-access-control-policy-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Deny-Obj` — Luật từ chối cấp quyền tuyệt đối với accessRole, appliesToClass, và permissions map (chỉ chứa các quyền bị từ chối = 0).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Policy` — Attribute Based Access Control (ABAC) với appliesToClass, action (Read, Write, Delete), condition (PropertyLevel với targetProperty, when rule, maskingStrategy: ALL_ASTERISKS, PARTIAL_MASK, HIDE).

---

### Yêu Cầu A27: Nhóm 27 — Security Profiles & SSO (9 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa đầy đủ các chính sách bảo mật, SSO, và access control bằng metadata, để quản lý bảo mật toàn diện.

> **Tham khảo Pega — Security Rules:**
![Dev Studio Records — Nhóm Security Survey và SysAdmin mở rộng](../../../screenshots/122-records-security-survey-sysadmin.png)
![Access Control Policy Condition Instance List — Danh sách các Access Control Policy Condition rules](../../../screenshots/263-access-control-policy-condition-instance-list.png)
![Access Role Name Instance List — Danh sách các Access Role Name rules](../../../screenshots/265-access-role-name-instance-list.png)
![OAuth 2.0 Client Registration Instance List — Danh sách các OAuth 2.0 Client Registration rules](../../../screenshots/274-oauth-20-client-registration-instance-list.png)
![Keystore Instance List — Danh sách các Keystore rules](../../../screenshots/273-keystore-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Security-KEK` — Master Key Encryption với keyStoreName và alias.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Security-OIDCProfile` — OpenID Connect SSO với discoveryUrl.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Security-OAuthProvider` — OAuth2 Provider với clientId, clientSecret, và scopes.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Security-SAMLAuthProfile` — SAML SSO với idpMetadataUrl và nameIdFormat.
5. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Setting` — Cấu hình bảo mật (session timeout, password policy) với name, value, và description.
6. THE BPM_Platform SHALL hỗ trợ `Rule-Access-When` — Điều kiện truy cập với conditions logic (property, operator, value).
7. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Attribute` — ABAC Attribute với attributeSource và dataType.
8. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Role-Name` — Định nghĩa Role với name, description, và parentRole (kế thừa).
9. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Privilege` — Token quyền hạn chi tiết với name và description.

---

### Yêu Cầu C9: Security Designer (RBAC/ABAC Configuration)

**User Story:** Là một Security Administrator, tôi muốn có màn hình thiết kế bảo mật tập trung, để cấu hình Access Roles, Privileges, ABAC Policies, và SSO profiles.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Security Rules trong Dev Studio:**
![Access Group Designer — Tab Definition hiển thị: Group Name, Application, Default Portal, Roles list](../../../screenshots/84-access-group-designer-definition-tab.png)
![Privilege Designer — Tab Roles hiển thị danh sách Roles được gán Privilege](../../../screenshots/88-privilege-designer-roles-tab.png)

1. THE Security_Designer SHALL có 5 tab: Roles, Privileges, Access Policies (ABAC), SSO Profiles, và Access Settings.
2. WHEN tab Roles được chọn, THE Security_Designer SHALL hiển thị danh sách Access Roles với permissions matrix (Read, Write, Delete, Execute Activities, Execute Reports) cho mỗi class.
3. WHEN tab Privileges được chọn, THE Security_Designer SHALL hiển thị danh sách Privileges với name, description, và danh sách Roles được gán.
4. WHEN tab Access Policies được chọn, THE Security_Designer SHALL hiển thị danh sách ABAC Policies với condition editor (property-level masking, when rule).
5. WHEN tab SSO Profiles được chọn, THE Security_Designer SHALL hiển thị cấu hình OIDC, OAuth2, SAML profiles.
6. THE Security_Designer SHALL lưu thành JSON payload tương thích với các schema: Rule-Access-Role-Obj, Rule-Access-Privilege, Rule-Access-Policy, Rule-Security-OIDCProfile...

---

### Yêu Cầu D10: Bước 10 — Cấu Hình Security

**User Story:** Là một Security Administrator, tôi muốn cấu hình Access Groups, Roles, và Privileges cho ứng dụng, để kiểm soát ai được làm gì.

#### Tiêu Chí Chấp Nhận

1. THE Security_Designer SHALL hỗ trợ tạo Access Role với permissions matrix cho mỗi class (Read 0-5, Write 0-5, Delete 0-5, Execute Activities 0-5, Execute Reports 0-5).
2. THE Security_Designer SHALL hỗ trợ tạo Privilege tokens cho các hành động đặc biệt (ví dụ: ApproveHighValueLoan).
3. THE Security_Designer SHALL hỗ trợ tạo Access Group với: groupName, applicationName, defaultPortal, roles list, rulesetName.
4. THE Security_Designer SHALL hỗ trợ tạo ABAC Policy cho property-level access control (masking sensitive data).
5. THE BPM_Platform SHALL enforce RBAC tại API level: mỗi REST endpoint kiểm tra Access Role permissions trước khi thực thi.

---

## Design

# Rule-Access-Role — Access Role, RBAC

> Extracted from design.md §6, §27 (G55-G62). Module: `pega-security`

## Rule Types
- `Rule-Access-Role` — Role definition with privileges
- `Rule-Access-Group` — Access Group (central security entity)
- `Rule-Access-Privilege` — Individual privilege tokens

## JSONB Content Schemas

```java
// G59-G62: SSO Profiles
public record OidcProfileContent(
    String issuerUrl, String clientId, String clientSecret,
    String redirectUri, List<String> scopes, String claimMapping
) {}
public record SamlProfileContent(
    String entityId, String ssoUrl, String certificate,
    String nameIdFormat, Map<String,String> attributeMapping
) {}

// G63: Password Policy
public record PasswordPolicyContent(
    int minLength, int maxLength, boolean requireUppercase, boolean requireLowercase,
    boolean requireDigit, boolean requireSpecial, int historyCount, int expiryDays
) {}

// G64: Session Policy
public record SessionPolicyContent(
    int sessionTimeoutMinutes, int maxConcurrentSessions,
    boolean forceLogoutOnDuplicate, int idleTimeoutMinutes
) {}

// G66: Audit Policy
public record AuditPolicyContent(
    List<String> auditedActions, int retentionDays, boolean logPayload,
    List<String> excludedProperties
) {}
```

## Service Interface

```java
public interface AccessControlService {
    boolean hasPermission(String operatorId, String className, Permission permission);
    PropertyAccessResult checkPropertyAccess(String operatorId, String className, String propertyName, String action);
    AccessGroup getAccessGroup(String operatorId);
    boolean hasPrivilege(String operatorId, String privilegeName);
}
public enum Permission { READ, WRITE, DELETE, EXECUTE_ACTIVITIES, EXECUTE_REPORTS }
public record PropertyAccessResult(boolean allowed, MaskingStrategy masking) {}
public enum MaskingStrategy { NONE, ALL_ASTERISKS, PARTIAL_MASK, HIDE }
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/login` | Login → JWT + redirectTo |
| POST | `/api/v1/auth/refresh` | Refresh token |

## 7-Step Security Pipeline
1. JWT Authentication Filter
2. Tenant Resolution (ScopedValue)
3. AccessGroup Resolution
4. RBAC Check (deny → 403, skip ABAC)
5. ABAC Check (only if RBAC allows)
6. Row-Level Security
7. Property-Level Security (masking)

## Designer Screen
- Role editor: privilege checkbox matrix
- Access Group editor: roles, rulesets, work pools, default portal
- Operator management: CRUD, role assignment, skills
- Organization tree: drag-drop units
- Audit log viewer

## Related Properties
- Property 7: RBAC Permission Consistency
- Property 21: JWT Token Required Claims
- Property 25: Tenant Data Isolation
- Property 26: RBAC Before ABAC — Short-Circuit


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Privilege** | Permission grants — READ/WRITE/DELETE/EXECUTE per class |

### Inbound
| Caller | When |
|--------|------|
| **Security Pipeline** (Step 4) | RBAC permission check |
| **Access Group** | Role list — operator's roles determined by Access Group |

### Permission Levels
- 0: denied
- 1-5: allowed (higher = more access)

### E2E Coverage
- `features/security/rbac.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-access-role-cross-rule.feature`

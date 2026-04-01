# Rule-Access-Policy — ABAC Policy

## Requirements

### Yêu Cầu A21: Nhóm 20 — Security & Auth Policies (2 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa chính sách từ chối quyền và ABAC bằng metadata, để kiểm soát truy cập chi tiết đến mức property.

> **Tham khảo Pega — Access Deny & Access Control Policy:**
![Access Control Policy Instance List — Danh sách các Access Control Policy (ABAC) rules](../../../screenshots/262-access-control-policy-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Deny-Obj` — Luật từ chối cấp quyền tuyệt đối với accessRole, appliesToClass, và permissions map (chỉ chứa các quyền bị từ chối = 0).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Policy` — Attribute Based Access Control (ABAC) với appliesToClass, action (Read, Write, Delete), condition (PropertyLevel với targetProperty, when rule, maskingStrategy: ALL_ASTERISKS, PARTIAL_MASK, HIDE).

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

## Design

# Rule-Access-Policy — ABAC Policy (Attribute-Based Access Control)

> Extracted from design.md §6, Security Pipeline. Module: `pega-security`

## Rule Type
- `rule_type`: `Rule-Access-Policy`
- `applies_to`: any class

## ABAC Conditions — Sealed Interface

```java
public sealed interface ABACCondition permits
    SubjectAttributeCondition, ResourceAttributeCondition, EnvironmentAttributeCondition {
    boolean evaluate(ABACContext context);

    record SubjectAttributeCondition(String attributeName, String operator, Object value) implements ABACCondition {}
    record ResourceAttributeCondition(String attributeName, String operator, Object value) implements ABACCondition {}
    record EnvironmentAttributeCondition(String attributeName, String operator, Object value) implements ABACCondition {}
}

public record ABACContext(
    Map<String, Object> subjectAttributes,
    Map<String, Object> resourceAttributes,
    Map<String, Object> environmentAttributes
) {}
```

## Access When Rules

```java
public record AccessWhenRule(
    UUID id, String ruleName, AccessTarget target, String targetId,
    AccessType accessType, String roleFilter, WhenLogic condition
) {}
public enum AccessTarget { CASE_TYPE, PROPERTY, VIEW, ACTION, FLOW }
public enum AccessType { READ, WRITE, EXECUTE, DELETE }
```

## Evaluation Order
- RBAC checked first (deny → 403 immediately, no ABAC)
- ABAC only evaluated when RBAC allows
- Subject → Resource → Environment conditions

## Designer Screen
- Policy builder: condition rows with attribute/operator/value
- Subject attributes: operator.department, operator.level
- Resource attributes: case.priority, case.amount
- Environment attributes: time.hour, ip range
- Test panel: evaluate policy with sample context


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **When Rule** | ABAC condition evaluation — SubjectAttribute, ResourceAttribute, EnvironmentAttribute |

### Inbound
| Caller | When |
|--------|------|
| **Security Pipeline** (Step 5) | ABAC check after RBAC allows |
| **Property access** | Masking strategy (ALL_ASTERISKS, PARTIAL_MASK, HIDE) |

### ABAC Condition Types
- SubjectAttributeCondition: operator.department == "IT"
- ResourceAttributeCondition: case.priority == "HIGH"
- EnvironmentAttributeCondition: time.hour >= 8 && time.hour <= 17

### Error Handling
- RBAC denies → ABAC NOT evaluated (short-circuit, Property 26)
- ABAC condition error → deny (safe default)

### E2E Coverage
- `features/security/abac-accessgroup.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-access-policy-cross-rule.feature`

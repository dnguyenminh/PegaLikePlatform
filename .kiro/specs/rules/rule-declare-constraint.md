# Rule-Declare-Constraint — Validation Constraint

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

### Yêu Cầu A13: Nhóm 12 — Advanced Logic & Declarative (3 Rule Types)

**User Story:** Là một Platform Developer, tôi muốn định nghĩa các trigger tự động và index bằng metadata, để hệ thống phản ứng tự động khi dữ liệu thay đổi.

> **Tham khảo Pega — Declare Expression Instance List & Designer:**
![Declare Expression Designer — Hiển thị targetProperty, calculationContext (Forward/Backward Chaining), và expression](../../../screenshots/90-declare-expression-designer-detail.png)

> **Tham khảo Pega — Declare OnChange Instance List & Designer:**
![Declare OnChange Designer — Hiển thị propertiesToWatch list và action (activity reference)](../../../screenshots/92-declare-onchange-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Trigger` — Kích hoạt khi dữ liệu thay đổi trên DB với appliesTo, triggerWhen (SAVED, DELETED), condition (property, hasChanged), và action (activity reference).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Onchange` — Kích hoạt khi Property thay đổi trên Clipboard với propertiesToWatch list và action (activity reference).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Index` — Tự động đánh chỉ mục sang bảng con với appliesTo, sourcePageOrList, indexClass, và propertyMappings (source → target).

---

## Design

# Rule-Declare-Constraint — Declare Constraint (Validation)

> Extracted from decision-conventions.md §2.6. Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Declare-Constraint`
- `applies_to`: any class

## JSONB Content Schema

```java
public record DeclareConstraintDefinition(
    UUID id, String constraintName, String rulesetName, int rulesetVersion,
    String targetPropertyPath, WhenLogic condition,
    String errorMessage, ConstraintSeverity severity, List<String> dependsOn
) {}

public enum ConstraintSeverity { ERROR, WARNING, INFO }
```

## Behavior
- `ERROR` → block form submission, property marked INVALID
- `WARNING` → show warning, allow submit
- `INFO` → informational only
- Reactive: re-evaluates when any `dependsOn` property changes
- Reuses `WhenLogic` from When Rules

## Designer Screen
- Target property picker
- Condition builder (reuse When Rule editor)
- Severity selector
- Error message input
- Dependency list


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **When Rule** | Condition evaluation — constraint passes if When Rule returns true |

### Inbound
| Caller | When |
|--------|------|
| **Property change** | Auto-validates when target property or dependsOn properties change |

### Severity Levels
- ERROR: blocks form submission, property marked INVALID
- WARNING: shows warning but allows submit
- INFO: informational only

### Error Handling
- When Rule not found → constraint skipped, warning logged
- When Rule evaluation error → constraint treated as violated (safe default)

### E2E Coverage
- `features/cross-rule/declarative-triggers.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-constraint-cross-rule.feature`

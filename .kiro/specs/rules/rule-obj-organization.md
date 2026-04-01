# Rule-Obj-Organization — Organization & Application

## Requirements

### Yêu Cầu A11: Nhóm 10 — Organization & Application (4 Rule Types)

**User Story:** Là một Application Architect, tôi muốn định nghĩa cấu trúc ứng dụng, ruleset, và phiên bản bằng metadata, để quản lý vòng đời phát triển và triển khai ứng dụng.

> **Tham khảo Pega — Records Panel Organization Category:**
![Dev Studio Records — Nhóm Application Definition mở rộng](../../../screenshots/120-records-app-definition-expanded.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Application` — Định nghĩa ứng dụng với name, version (MM.mm.pp), builtOn (danh sách application dependencies), applicationRulesets (name + version), và associatedClasses.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Name` — Tập luật với name, type (APPLICATION, FRAMEWORK, SYSTEM), và description.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Version` — Phiên bản tập luật với rulesetName, version, isLocked flag, và prerequisiteRulesets.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Product` — Đóng gói triển khai (RAP - Rule Application Package) với name, version, applications list, includeDataTypes, includeOperators, và includeAccessGroups flags.

---

### Yêu Cầu D1: Bước 1 — Định Nghĩa Application và Rulesets

**User Story:** Là một Application Architect, tôi muốn tạo Application và Ruleset trước tiên, để thiết lập nền tảng tổ chức cho toàn bộ quy trình nghiệp vụ.

#### Tiêu Chí Chấp Nhận

1. WHEN bắt đầu dự án mới, THE BPM_Platform SHALL yêu cầu tạo `Rule-Application` với name, version, và builtOn (dependency lên PegaLikePlatform).
2. THE BPM_Platform SHALL yêu cầu tạo ít nhất 2 Rulesets cho mỗi Application: một Ruleset chính (ví dụ: `LoanApp`) và một Ruleset integration (ví dụ: `LoanAppInt`).
3. WHEN Application được tạo, THE BPM_Platform SHALL tự động tạo Ruleset Version `01.01` ở trạng thái `OPEN`.
4. THE BPM_Platform SHALL hiển thị Application Overview dashboard với danh sách Rulesets, Classes, và Case Types thuộc Application.

---

### Yêu Cầu G68: Rule-Ruleset-Name — Tập Luật (Ruleset)

**Rule Type:** `Rule-Ruleset-Name`
**Nhóm:** Organization — Rulesets
**Mục đích:** Định nghĩa một Ruleset — container logic chứa các rules. Rulesets có version và được stack trong Application.
#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Ruleset |
| `type` | ENUM(`APPLICATION`, `FRAMEWORK`, `COMPONENT`) | Có | Loại |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Type (Dropdown), Description (TextArea).

---

## Design

# Rule-Obj-Organization — Organization, Application, Operator, Workbasket

> Extracted from design.md §28 (G75-G90). Module: `pega-security`

## Rule Types
- `Rule-Obj-Application` — Application definition
- `Rule-Obj-Operator` — Operator profile
- `Rule-Obj-Workbasket` — Work queue definition
- `Rule-Obj-Organization` — Organization structure

## JSONB Content Schemas

```java
public record ApplicationContent(String appName, String appVersion, List<String> builtOn,
    List<RulesetRef> applicationRulesets, List<String> associatedClasses) {}
public record RulesetRef(String name, String version) {}

public record OperatorContent(
    String operatorId, String fullName, String email,
    String accessGroupRef, String defaultPortal, boolean enabled,
    Map<String,String> preferences
) {}

public record WorkbasketContent(
    String queueName, String description, List<String> memberRoles,
    String routingStrategy, int maxItems
) {}

public record LocalizationContent(
    String locale, Map<String,String> translations, String dateFormat,
    String numberFormat, String currencySymbol
) {}
```

## Application Stack (Built-On Hierarchy)
```
MyApp (01.01.01)
  ├── MyApp rulesets: [MyApp:01-01, MyApp-Int:01-01]
  └── Built-on: PegaFW (01.01.01)
        └── Built-on: Pega-ProcessCommander (08.01.01)
```

## Designer Screen
- Organization tree: hierarchical unit management
- Application editor: rulesets, built-on chain, associated classes
- Operator management: CRUD, role assignment, skills
- Workbasket editor: members, routing strategy


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Access Group** | Portal assignment (STUDIO/OPERATOR) |
| **Operator** | User management, skill assignment |
| **Application** | Ruleset stack definition |

### Inbound
| Caller | When |
|--------|------|
| **Security Pipeline** (Step 2-3) | Tenant/org resolution, AccessGroup loading |
| **Rule Resolution** | Ruleset priority from Application stack |

### Application Stack
```
Application rulesets (highest priority)
  → Built-on Framework rulesets
    → System rulesets (lowest priority)
```

### E2E Coverage
- `features/rules/15-organization/`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-organization-cross-rule.feature`

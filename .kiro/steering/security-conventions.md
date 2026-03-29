# Security & Access Control Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-security`, dựa trên mô hình RBAC/ABAC của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega Security dựa trên 3 trụ cột:
- **Operator** (Người dùng): Tài khoản đăng nhập, thuộc về Organization.
- **Role** (Vai trò): Nhóm quyền gán cho Operator trong context của một Application.
- **Privilege** (Quyền hạn): Hành động cụ thể được phép thực hiện (VD: "CanApprove", "CanViewSalary").

## 2. Operator Profile

```java
record OperatorProfile(
    String operatorId,          // unique login ID
    String fullName,
    String email,
    String organizationId,      // FK → Organization
    String unitId,              // FK → OrganizationUnit (phòng ban)
    List<String> roleNames,     // danh sách roles
    Map<String, String> skills, // skill → level (cho SkillBasedRouting)
    String managerId,           // FK → OperatorProfile (cấp trên)
    String defaultWorkQueue,    // work queue mặc định
    boolean active,
    Instant lastLogin
) {}
```

## 3. Role & Privilege

```java
record RoleDefinition(
    UUID id,
    String roleName,            // VD: "Manager", "CaseWorker", "Auditor"
    String applicationName,
    List<PrivilegeGrant> privileges,
    String description
) {}

record PrivilegeGrant(
    String privilegeName,       // VD: "CanApprove", "CanViewCase"
    PrivilegeScope scope        // ALL, OWN, TEAM, NONE
) {}

enum PrivilegeScope {
    ALL,    // toàn bộ dữ liệu
    OWN,    // chỉ dữ liệu mình tạo/được gán
    TEAM,   // dữ liệu của team/unit
    NONE    // không có quyền
}
```

## 3a. Access Group (Trung tâm Security)

Access Group là thực thể trung tâm của mô hình bảo mật Pega. Mỗi Operator thuộc về một hoặc nhiều Access Groups. Access Group xác định: portal mặc định, danh sách roles, rulesets khả dụng, và work pools.

### 3a.1. Entity `AccessGroupDefinition`

```java
record AccessGroupDefinition(
    UUID id,
    String accessGroupName,         // VD: "MyApp:CaseWorkers", "MyApp:Managers"
    String applicationName,         // FK → Application
    String applicationVersion,      // VD: "01.01.01"
    PortalType defaultPortal,       // STUDIO hoặc OPERATOR
    List<String> accessRoleNames,   // danh sách Access Roles gán cho group
    List<RulesetReference> rulesetList, // rulesets khả dụng (theo thứ tự ưu tiên)
    List<WorkPool> workPools,       // work queues/baskets group có quyền truy cập
    String defaultActionName,       // flow action mặc định khi mở assignment (nullable)
    String threadClassName,         // class cho thread page (nullable)
    String description,
    String status                   // ACTIVE, INACTIVE
) {}

enum PortalType { STUDIO, OPERATOR }

record RulesetReference(
    String rulesetName,
    String rulesetVersion           // nullable — null = latest available
) {}

record WorkPool(
    String workQueueName,
    WorkPoolAccess access           // READ_ONLY, READ_WRITE
) {}

enum WorkPoolAccess { READ_ONLY, READ_WRITE }
```

### 3a.2. Quy tắc
- Mỗi Operator phải thuộc ít nhất 1 Access Group. Operator có thể thuộc nhiều Access Groups và chuyển đổi giữa chúng.
- **PortalType** quyết định giao diện mặc định: `STUDIO` → Dev Studio (cho Architect/Developer), `OPERATOR` → Operator Portal (cho Case Worker).
- **Ruleset List** xác định thứ tự ưu tiên rulesets khi Rule Resolution. Rulesets không có trong list → rules không khả dụng cho user.
- **Work Pools** xác định work queues mà operators trong group có thể xem/claim assignments.
- JWT token phải chứa `accessGroupName` ngoài `operatorId` và `roles`.

### 3a.3. Authorization Pipeline (cập nhật)

```
1. User gọi API hoặc thực hiện action
2. Extract operatorId + accessGroupName từ JWT
3. Load AccessGroupDefinition → lấy accessRoleNames + rulesetList
4. Với mỗi role → load privileges
5. Check privilege cho action yêu cầu (scope: ALL/OWN/TEAM/NONE)
6. Nếu có AccessWhenRule → evaluate condition với EvaluationContext
7. Check rulesetList — rule phải thuộc ruleset khả dụng
8. ALLOW hoặc DENY
```

### 3a.4. Events

| Event | Khi nào |
|-------|---------|
| `security.accessgroup.switched` | Operator chuyển Access Group |
| `security.accessgroup.updated` | Access Group được cập nhật |

## 4. Access When Rules

Kiểm soát quyền truy cập dựa trên điều kiện runtime (ABAC — Attribute-Based Access Control):

```java
record AccessWhenRule(
    UUID id,
    String ruleName,
    AccessTarget target,        // CASE_TYPE, PROPERTY, VIEW, ACTION, FLOW
    String targetId,            // FK → entity tương ứng
    AccessType accessType,      // READ, WRITE, EXECUTE, DELETE
    String roleFilter,          // nullable — chỉ áp dụng cho role cụ thể
    WhenLogic condition         // reuse WhenLogic từ pega-decision
) {}

enum AccessTarget { CASE_TYPE, PROPERTY, VIEW, ACTION, FLOW }
enum AccessType { READ, WRITE, EXECUTE, DELETE }
```

## 5. Organization Structure

```java
record Organization(
    UUID id,
    String orgName,
    List<OrganizationUnit> units
) {}

record OrganizationUnit(
    UUID id,
    String unitName,            // VD: "HR Department", "Finance Team"
    UUID parentUnitId,          // nullable — cho cây phân cấp
    String managerId,           // FK → OperatorProfile
    List<String> workQueues     // work queues thuộc unit này
) {}
```

## 5a. Application Definition

Application là thực thể trung tâm quản lý rulesets, class hierarchy, và built-on stack. Mỗi Access Group thuộc về một Application.

### 5a.1. Entity `ApplicationDefinition`

```java
record ApplicationDefinition(
    UUID id,
    String applicationName,         // VD: "MyApp", "FeCredit-Loan"
    String applicationVersion,      // VD: "01.01.01"
    String description,
    String builtOnApplicationId,    // FK → ApplicationDefinition cha (nullable — null = top-level)
    List<RulesetReference> applicationRulesets, // rulesets thuộc application (theo thứ tự ưu tiên)
    List<RulesetReference> componentRulesets,   // shared/component rulesets
    List<String> caseTypeIds,       // FK → CaseTypeDefinition — case types thuộc application
    String defaultAccessGroupId,    // FK → AccessGroupDefinition
    String organizationId,          // FK → Organization
    String status                   // ACTIVE, INACTIVE, DEPRECATED
) {}
```

### 5a.2. Application Stack (Built-On Hierarchy)
Pega applications xây dựng theo mô hình **layered stack**:
- Application con kế thừa tất cả rules từ application cha (built-on).
- Ruleset stack được tổng hợp: Application rulesets → Built-on rulesets → Framework rulesets.
- Rule Resolution tìm kiếm theo thứ tự stack từ trên xuống.

```
MyApp (01.01.01)
  ├── MyApp rulesets: [MyApp:01-01, MyApp-Int:01-01]
  └── Built-on: PegaFW (01.01.01)
        ├── PegaFW rulesets: [PegaFW:01-01]
        └── Built-on: Pega-ProcessCommander (08.01.01)
              └── System rulesets: [Pega-RULES, Pega-ProcessCommander]
```

### 5a.3. Quy tắc
- Mỗi Application phải có ít nhất 1 Application Ruleset.
- `builtOnApplicationId` tạo cây kế thừa — application con có thể override rules từ cha.
- Access Group tham chiếu Application → xác định ruleset stack cho user.
- Khi tạo Application mới, wizard tự động tạo: Application Ruleset, default Access Group, default Case Type.

### 5a.4. Events

| Event | Khi nào |
|-------|---------|
| `application.created` | Application mới được tạo |
| `application.updated` | Application được cập nhật |
| `application.ruleset.added` | Ruleset mới được thêm vào application |

## 6. Authentication

- Hỗ trợ **SSO** qua OAuth2/OIDC (Spring Security).
- Hỗ trợ **local authentication** (username/password) cho development.
- JWT token chứa: `operatorId`, `roles`, `organizationId`, `unitId`, `accessGroupName`.

## 7. Authorization Check Pipeline

```
1. User gọi API hoặc thực hiện action
2. Extract operatorId + accessGroupName từ JWT
3. Load AccessGroupDefinition → lấy accessRoleNames + rulesetList
4. Với mỗi role → load privileges
5. Check privilege cho action yêu cầu (scope: ALL/OWN/TEAM/NONE)
6. Nếu có AccessWhenRule → evaluate condition với EvaluationContext
7. Check rulesetList — rule phải thuộc ruleset khả dụng
8. ALLOW hoặc DENY
```

## 8. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `OperatorProfile` | Table + JSONB | Metadata columns + `skills` as JSONB |
| `RoleDefinition` | Table + JSONB | Metadata + `privileges` as JSONB |
| `AccessGroupDefinition` | Table + JSONB | Metadata + `rulesetList`, `workPools` as JSONB |
| `AccessWhenRule` | Table + JSONB | Metadata + `condition` as JSONB |
| `ApplicationDefinition` | Table + JSONB | Metadata + `applicationRulesets`, `componentRulesets`, `caseTypeIds` as JSONB |
| `Organization` | Table | Relational |
| `OrganizationUnit` | Table | Relational (self-referencing tree) |

## 9. Events phát ra

| Event | Khi nào |
|-------|---------|
| `security.login` | Operator đăng nhập |
| `security.logout` | Operator đăng xuất |
| `security.access.denied` | Truy cập bị từ chối |
| `security.role.changed` | Role của operator thay đổi |

## 10. Security Admin UI

- **Operator Management:** CRUD operators, gán roles, quản lý skills.
- **Access Group Editor:** CRUD access groups, gán roles, cấu hình rulesets, work pools, default portal.
- **Role Editor:** Tạo/sửa roles, gán privileges (checkbox matrix).
- **Access When Editor:** Cấu hình điều kiện truy cập (reuse When Rule editor).
- **Organization Tree:** Hiển thị cây tổ chức, drag-drop di chuyển units.
- **Audit Log Viewer:** Xem log đăng nhập, truy cập bị từ chối.

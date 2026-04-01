# Rule-Obj-Class — Class Definition & Hierarchy

## Requirements

### Yêu Cầu A1: Kiến Trúc Rule Meta-Model Tổng Quát

**User Story:** Là một Platform Architect, tôi muốn hệ thống lưu trữ tất cả Rule dưới dạng JSONB schema-less trong một bảng duy nhất, để có thể mở rộng loại Rule mới mà không cần thay đổi schema database.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL lưu trữ tất cả 158 loại Rule trong một bảng `rules` với cấu trúc: `id` (UUID), `rule_type` (VARCHAR), `name` (VARCHAR), `applies_to` (VARCHAR), `version` (VARCHAR), `status` (VARCHAR), `content` (JSONB), `tenant_id` (UUID), `created_by` (VARCHAR), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).
2. THE BPM_Platform SHALL phân loại 158 loại Rule thành 28 nhóm chủ đề kỹ thuật theo cấu trúc được định nghĩa trong tài liệu Rule Meta-Models.
3. WHEN một Rule mới được tạo, THE BPM_Platform SHALL validate JSON payload của trường `content` theo schema tương ứng với `rule_type` trước khi lưu.
4. THE BPM_Platform SHALL hỗ trợ versioning cho mỗi Rule với format `MM.mm.pp` (Major.Minor.Patch).
5. WHEN một Rule được cập nhật, THE BPM_Platform SHALL tạo version mới thay vì ghi đè version cũ.
6. THE BPM_Platform SHALL hỗ trợ 4 trạng thái Rule: `DRAFT`, `CHECKED_IN`, `LOCKED`, `AVAILABLE`.

---

### Yêu Cầu A4: Nhóm 3 — Core Data Model (3 Rule Types)

**User Story:** Là một Data Architect, tôi muốn định nghĩa mô hình dữ liệu bằng metadata, để quản lý class hierarchy và property definitions một cách linh hoạt.

> **Tham khảo Pega — Class Instance List & Definition:**
![Class Definition — Tab General hiển thị: Class Name, Description, Class Type, Directed Inheritance, Pattern Inheritance](../../../screenshots/22-class-definition-general.png)

> **Tham khảo Pega — Property Instance List & Editor:**
![Property Editor — Rule "ReportingDeadline" hiển thị: Property Name, Applies To, Data Type, UI Control, Max Length, Default Value](../../../screenshots/24-property-editor.png)

> **Tham khảo Pega — Data Page Instance List & Designer:**
![Data Page Designer — Rule "D_ReportingPeriodList" hiển thị: Structure (Page/Page List), Object Class, Scope (Thread/Requestor/Node), Refresh Strategy, và Data Source configuration](../../../screenshots/26-data-page-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Class` — Khai báo thực thể với className, classType (ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE), inheritsFrom, directedInheritance, keys, và description.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Property` — Trường dữ liệu với propertyName, appliesTo, dataType (TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE, PAGE_LIST, PAGE_GROUP, IDENTIFIER, PASSWORD, BINARY), uiControl, tableType, maxLength, và defaultValue.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Pages` — Data Virtualization (Data Pages) với structure (PAGE, PAGE_LIST), objectClass, scope (THREAD, REQUESTOR, NODE), refreshStrategy, và dataSource (REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION).

---

### Yêu Cầu B1: Class Hierarchy — Cây Kế Thừa Cốt Lõi

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai cây kế thừa class theo mô hình Pega, để tất cả Rule đều có thể được phân giải theo ngữ cảnh class.

> **Tham khảo Pega — Class Definition trong Dev Studio:**
![Class Definition — Tab External Mapping hiển thị database table mapping configuration](../../../screenshots/51-class-definition-external-mapping.png)
![Class Definition — Tab History hiển thị audit log của class definition](../../../screenshots/53-class-definition-history.png)

> **Tham khảo Pega — Records Panel Data Model Category:**
![Dev Studio Records Panel — Tổng quan 16 nhóm Rule Categories](../../../screenshots/45-records-panel-categories.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL triển khai cây kế thừa class gốc với `@baseclass` là class tổ tiên (root) của toàn bộ hệ thống.
2. THE BPM_Platform SHALL hỗ trợ 6 loại class cốt lõi kế thừa từ `@baseclass`:
   - `Work-` — Class cha cho tất cả Case Types (đại diện cho đơn vị công việc)
   - `Data-` — Class cha cho tất cả Data Types (đại diện cho dữ liệu tham chiếu)
   - `Embed-` — Class cha cho các embedded objects (đối tượng nhúng trong Page)
   - `Code-` — Class cha cho các code tables (bảng mã hệ thống)
   - `Rule-` — Class cha cho tất cả Rule definitions
   - `Assign-` — Class cha cho Assignment objects
3. THE BPM_Platform SHALL hỗ trợ cây kế thừa đa cấp, ví dụ: `@baseclass` → `Work-` → `FeCredit-LoanApp-Work` → `FeCredit-LoanApp-Work-PersonalLoan`.
4. WHEN một class mới được tạo, THE BPM_Platform SHALL validate rằng `inheritsFrom` trỏ đến một class đã tồn tại trong hệ thống.
5. THE BPM_Platform SHALL lưu trữ class hierarchy trong bảng `rules` với `rule_type = 'Rule-Obj-Class'` và content JSONB chứa className, classType, inheritsFrom, directedInheritance.

#### Sơ Đồ Cây Kế Thừa

```
@baseclass
├── Work-                              (Abstract — Case Types)
│   ├── FeCredit-LoanApp-Work          (Abstract — Application-level)
│   │   ├── FeCredit-LoanApp-Work-PersonalLoan    (Concrete)
│   │   └── FeCredit-LoanApp-Work-CorporateLoan   (Concrete)
│   └── FeCredit-HR-Work               (Abstract)
│       └── FeCredit-HR-Work-Onboarding           (Concrete)
├── Data-                              (Abstract — Data Types)
│   ├── Data-Customer                  (Concrete)
│   ├── Data-Branch                    (Concrete)
│   └── Data-Product                   (Concrete)
├── Embed-                             (Abstract — Embedded Objects)
│   ├── Embed-Address                  (Concrete)
│   └── Embed-PhoneNumber              (Concrete)
├── Code-                              (Abstract — Code Tables)
│   ├── Code-Country                   (Concrete)
│   └── Code-Currency                  (Concrete)
├── Rule-                              (Abstract — Rule Definitions)
│   ├── Rule-Obj-Flow                  (System)
│   ├── Rule-Obj-Activity              (System)
│   └── ...                            (158 rule types)
└── Assign-                            (Abstract — Assignments)
    └── Assign-Worklist                (Concrete)
```

---

### Yêu Cầu B2: Pattern Inheritance (Kế Thừa Theo Mẫu Tên)

**User Story:** Là một Platform Developer, tôi muốn hệ thống tự động tìm Rule theo Pattern Inheritance bằng cách strip name segments, để Rule được định nghĩa ở class cha có thể áp dụng cho class con mà không cần copy.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai Pattern Inheritance bằng cách strip name segments từ phải sang trái, sử dụng dấu `-` làm separator.
2. WHEN tìm Rule cho class `FeCredit-LoanApp-Work-PersonalLoan`, THE Rule_Resolution SHALL tìm theo thứ tự: `FeCredit-LoanApp-Work-PersonalLoan` → `FeCredit-LoanApp-Work` → `FeCredit-LoanApp` → `FeCredit` → `@baseclass`.
3. THE Rule_Resolution SHALL dừng tìm kiếm (Shadowing) tại class đầu tiên chứa Rule có cùng ruleKey (name + ruleType).
4. WHEN nhiều version của cùng một Rule tồn tại trong cùng một class, THE Rule_Resolution SHALL chọn version cao nhất có status = AVAILABLE hoặc CHECKED_IN.

---

### Yêu Cầu B3: Directed Inheritance (Kế Thừa Chỉ Định)

**User Story:** Là một Application Architect, tôi muốn chỉ định class cha trực tiếp cho một class, để tái sử dụng Rule từ class không nằm trên cùng nhánh Pattern Inheritance.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ trường `directedInheritance` trong `Rule-Obj-Class` để chỉ định class cha trực tiếp.
2. WHEN Pattern Inheritance không tìm thấy Rule, THE Rule_Resolution SHALL tiếp tục tìm theo Directed Inheritance chain: class hiện tại → directedInheritance → directedInheritance của class cha → ... → `@baseclass`.
3. THE Rule_Resolution SHALL ưu tiên Pattern Inheritance trước Directed Inheritance.
4. IF cả Pattern Inheritance và Directed Inheritance đều không tìm thấy Rule, THEN THE Rule_Resolution SHALL trả về `Optional.empty()` và ghi log cảnh báo.

---

### Yêu Cầu B4: Thuật Toán Rule Resolution (Situational Layer Cake)

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai thuật toán Rule Resolution hoàn chỉnh theo mô hình Situational Layer Cake, để đảm bảo Rule đúng được áp dụng trong đúng ngữ cảnh.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai thuật toán tìm kiếm theo thứ tự ưu tiên:
   - Bước 1: Tìm trong className hiện tại (exact match, version cao nhất, status AVAILABLE/CHECKED_IN)
   - Bước 1b: **Circumstance Evaluation** — Nếu tìm thấy base rule, kiểm tra xem có circumstanced version nào match ngữ cảnh hiện tại (property value, date range, template conditions). Nếu có → trả về circumstanced version, nếu không → trả về base rule.
   - Bước 2: Pattern Inheritance — strip name segments từ phải sang trái
   - Bước 3: Directed Inheritance — theo chain directedInheritance
   - Bước 4: Trả về Optional.empty() nếu không tìm thấy
2. THE Rule_Resolution SHALL áp dụng **Ruleset List Layers** với 8 lớp ưu tiên (theo Pega '25):
   - Layer 1: **Personal** — Ruleset cá nhân (rules checked out bởi operator)
   - Layer 2: **Localized** — Rulesets có suffix locale (VD: `_vi_VN`, `_en_US`)
   - Layer 3: **Mobilized** — Rulesets có suffix `_mobile`
   - Layer 4: **Production** — Ruleset versions trong Production Rulesets array của Access Group
   - Layer 5: **Application (current)** — Ruleset versions của application hiện tại + Branch Rulesets
   - Layer 6: **Application (built-on)** — Ruleset versions của built-on applications (đệ quy)
   - Layer 7: **PegaRULES** — Rulesets của platform framework
   - Layer 8: **Pega-RULES** — Foundation rulesets
3. WITHIN mỗi Ruleset, THE Rule_Resolution SHALL ưu tiên version cao nhất có status AVAILABLE hoặc CHECKED_IN.
4. THE Rule_Resolution SHALL cache kết quả phân giải với key `{className}:{ruleName}:{ruleType}:{circumstanceKey}` sử dụng Caffeine cache với TTL 10 phút.
5. WHEN class hierarchy thay đổi (thêm/sửa/xóa class), THE Rule_Resolution SHALL invalidate toàn bộ cache liên quan thông qua EventBus event `class.hierarchy.changed`.
6. WHEN một Rule được cập nhật, THE Rule_Resolution SHALL invalidate cache entry tương ứng thông qua EventBus event `rule.updated`.

#### Sơ Đồ Thuật Toán

```
resolve(className, ruleName, ruleType, context):
  ┌─────────────────────────────────────────────┐
  │ 1. Tìm trong className (exact match)        │
  │    → Duyệt qua 8 Ruleset List Layers        │
  │    → version cao nhất, status AVAILABLE      │
  │    → Nếu tìm thấy → Bước 1b                 │
  └─────────────┬───────────────────────────────┘
                │
  ┌─────────────▼───────────────────────────────┐
  │ 1b. Circumstance Evaluation                  │
  │    → Kiểm tra circumstanced versions:        │
  │      a) Property circumstance (match value)  │
  │      b) Date circumstance (trong khoảng)     │
  │      c) Template circumstance (multi-prop)   │
  │    → Nếu có match → RETURN circumstanced     │
  │    → Nếu không → RETURN base rule            │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy ở class hiện tại
  ┌─────────────▼───────────────────────────────┐
  │ 2. Pattern Inheritance                       │
  │    "A-B-C" → "A-B" → "A" → "@baseclass"    │
  │    → Tìm trong mỗi class (Shadowing)        │
  │    → Nếu tìm thấy → Bước 1b (circumstance) │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 3. Directed Inheritance                      │
  │    → Theo chain directedInheritance          │
  │    → Tìm trong mỗi class (Shadowing)        │
  │    → Nếu tìm thấy → Bước 1b (circumstance) │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 4. RETURN Optional.empty()                   │
  │    + log WARN "Rule not found"               │
  └─────────────────────────────────────────────┘
```

---

### Yêu Cầu B5: Ruleset Versioning & Lifecycle

**User Story:** Là một Release Manager, tôi muốn quản lý vòng đời Ruleset với các trạng thái rõ ràng, để kiểm soát quá trình phát triển và triển khai Rule.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ Ruleset lifecycle với 3 trạng thái: `OPEN` (đang phát triển, cho phép sửa), `LOCKED` (đóng băng, không cho sửa), `AVAILABLE` (sẵn sàng sử dụng trong production).
2. WHEN một Ruleset Version ở trạng thái `OPEN`, THE BPM_Platform SHALL cho phép tạo, sửa, và xóa Rule trong Ruleset đó.
3. WHEN một Ruleset Version ở trạng thái `LOCKED`, THE BPM_Platform SHALL từ chối mọi thao tác sửa đổi Rule và trả về lỗi mô tả rõ ràng.
4. WHEN một Ruleset Version chuyển từ `OPEN` sang `LOCKED`, THE BPM_Platform SHALL validate tất cả Rule trong Ruleset đó đều hợp lệ (no broken references).
5. THE BPM_Platform SHALL hỗ trợ version format `MM.mm` cho Ruleset (Major.Minor), ví dụ: `01.01`, `01.02`, `02.01`.
6. WHEN một Ruleset Version mới được tạo, THE BPM_Platform SHALL kế thừa tất cả Rule từ version trước đó (copy-on-write).

---

### Yêu Cầu B6: Shadowing Policy

**User Story:** Là một Application Developer, tôi muốn override Rule của framework bằng cách tạo Rule cùng tên trong Application Ruleset, để tùy chỉnh hành vi mà không sửa framework.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL áp dụng Shadowing Policy: khi tìm thấy Rule tại một class, dừng tìm kiếm và trả về Rule đó, không tiếp tục tìm ở class cha.
2. WHEN Application Ruleset và Framework Ruleset đều chứa Rule cùng tên cho cùng class, THE Rule_Resolution SHALL ưu tiên Rule trong Application Ruleset.
3. THE BPM_Platform SHALL hiển thị cảnh báo trong Dev Studio khi một Rule đang shadow Rule khác, bao gồm thông tin Rule bị shadow (class, ruleset, version).
4. THE BPM_Platform SHALL cung cấp chức năng "View Shadowed Rule" để developer có thể xem Rule gốc bị shadow.

---

### Yêu Cầu B7: Circumstance-Based Rule Specialization

**User Story:** Là một Application Developer, tôi muốn tạo nhiều phiên bản của cùng một Rule theo ngữ cảnh (giá trị property, khoảng thời gian, hoặc tổ hợp điều kiện), để hệ thống tự động chọn phiên bản phù hợp tại runtime mà không cần viết logic rẽ nhánh trong Flow.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 3 loại Circumstance:
   - **Property Circumstance** — Rule được chọn khi giá trị property match (VD: `.CustomerType = "VIP"` → dùng flow VIP thay vì flow thường)
   - **Date Circumstance** — Rule được chọn trong khoảng thời gian (startDate, endDate). Nếu ngoài khoảng → dùng base rule
   - **Template Circumstance** — Rule được chọn khi tổ hợp nhiều property match theo Circumstance Template + Definition
2. THE BPM_Platform SHALL lưu circumstance metadata trong bảng `rules` với các trường bổ sung trong JSONB content: `circumstanceType` (PROPERTY, DATE, TEMPLATE), `circumstanceProperty`, `circumstanceValue`, `circumstanceStartDate`, `circumstanceEndDate`, `circumstanceTemplateId`, `circumstanceDefinitionId`.
3. WHEN nhiều circumstanced versions cùng match, THE Rule_Resolution SHALL ưu tiên: Template > Property > Date. Trong cùng loại Date, ưu tiên version có endDate gần nhất, rồi startDate gần nhất.
4. THE BPM_Platform SHALL hỗ trợ tạo Circumstance Template (`Rule-Circumstance-Template`) định nghĩa tập properties dùng để đánh giá.
5. THE BPM_Platform SHALL hỗ trợ tạo Circumstance Definition (`Rule-Circumstance-Definition`) gán giá trị cụ thể cho properties trong Template.
6. THE Dev_Studio SHALL hiển thị nút "Specialize by Circumstance" trên mọi Rule form header, cho phép tạo circumstanced version từ base rule.
7. THE Dev_Studio SHALL hiển thị badge "Circumstanced" trên Rule form khi rule là circumstanced version, với link "View Base Rule".

---

### Yêu Cầu C12: Class Inventory (Data Model Browser)

**User Story:** Là một Data Architect, tôi muốn có màn hình duyệt toàn bộ class hierarchy và properties, để quản lý mô hình dữ liệu tập trung.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Class Inventory trong Dev Studio:**
![Property Editor — Tab General hiển thị: Property Name, Applies To, Data Type, UI Control, Max Length, Default Value](../../../screenshots/54-property-editor-general.png)
![Property Designer — Advanced Mode hiển thị cấu hình chi tiết property](../../../screenshots/49-property-designer-advanced-mode.png)
![Property Editor — Tab General với Advanced Configuration hiển thị chi tiết cấu hình property](../../../screenshots/55-property-editor-general-advanced-config.png)

![Data Page Designer — Tab Load Management hiển thị cấu hình cache và refresh strategy](../../../screenshots/58-data-page-load-management.png)

1. THE Class_Inventory SHALL hiển thị cây class hierarchy bên trái (tree view) với khả năng expand/collapse.
2. WHEN người dùng chọn một class, THE Class_Inventory SHALL hiển thị bên phải: Properties tab (danh sách properties), Rules tab (danh sách rules áp dụng cho class), Inheritance tab (chuỗi kế thừa).
3. THE Class_Inventory SHALL hỗ trợ tạo class mới với form: className, classType, inheritsFrom, directedInheritance, description.
4. THE Class_Inventory SHALL hỗ trợ tạo property mới với form: propertyName, dataType, uiControl, tableType, maxLength, defaultValue.
5. THE Class_Inventory SHALL hiển thị inherited properties (từ class cha) với icon khác biệt so với local properties.

---

### Yêu Cầu G1: Rule-Obj-Class — Khai Báo Thực Thể (Class Definition)

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một Class (thực thể) trong hệ thống — tương đương một bảng hoặc đối tượng nghiệp vụ. Mọi Rule đều gắn với một Class.

> **Tham khảo Pega — Class Definition Designer (tất cả tabs):**
![Class Definition — Tab External Mapping hiển thị database table mapping](../../../screenshots/51-class-definition-external-mapping.png)
![Class Definition — Tab History hiển thị audit log](../../../screenshots/53-class-definition-history.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Tên đầy đủ (VD: `FeCredit-LoanApp-Work-PersonalLoan`) |
| `classType` | ENUM(`ABSTRACT`, `CONCRETE`) | Có | Abstract = không tạo instance trực tiếp |
| `inheritsFrom` | String | Không | Class cha trực tiếp |
| `directedInheritance` | String | Không | Pattern inheritance (VD: `Work-`) |
| `keys` | Array\<String\> | Không | Primary key properties (VD: `[".pyID"]`) |
| `description` | String | Không | Mô tả nghiệp vụ |
| `isWork` | Boolean | Không | Có phải Work class (Case) không |
| `isData` | Boolean | Không | Có phải Data class không |
| `databaseTable` | String | Không | Bảng DB mapping |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên class, loại, kế thừa
- Tab 2: **Properties** — Danh sách properties thuộc class
- Tab 3: **History** — Lịch sử thay đổi

**Layout Chi Tiết:**

**Tab Definition:**
- `className` (Text — auto-generate từ Application prefix + tên nhập)
- `classType` (Radio: Abstract / Concrete)
- `inheritsFrom` (ClassPicker — dropdown tree)
- `directedInheritance` (Text — pattern class)
- `description` (TextArea)
- `isWork` / `isData` (Checkbox — tự động set dựa trên inheritance)

**Tab Properties:**
- Bảng read-only: Property Name | Type | Mode (Single/Page/PageList) | Description
- Link "Open" để mở Property designer
- Nút "+ Add Property"

**Validation Rules:**
- `className` phải unique trong hệ thống
- `className` phải theo pattern: `<Org>-<App>-<Type>-<Name>`
- Nếu `inheritsFrom` được chọn, class phải tồn tại
> **Quy ước chung:**
> - Mỗi Rule Type lưu trong bảng `rules` với cột `content` (JSONB) chứa payload theo schema bên dưới.
> - Các trường `id`, `rule_type`, `name`, `applies_to`, `version`, `status`, `tenant_id`, `created_by`, `created_at`, `updated_at` thuộc bảng `rules` (exposed columns) — KHÔNG lặp lại trong bảng properties.
> - Designer Screen mô tả layout cho React component trong Dev Studio (`/studio/rule/{ruleType}/{id}`).
> - Tất cả Designer Screen đều có 2 tab chung ở cuối: **History** (audit log) và **Usage** (where-used analysis) — không lặp lại trong từng mục.

---

### O1: Rule-Obj-Class — Định Nghĩa Class (Production-Ready)

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Pega Equivalent:** `Rule-Obj-Class` (Records > SysAdmin > Class)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Class/{id}`
**React Component:** `<ClassDesigner />`
**Route:** `/studio/rule/Rule-Obj-Class/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Class Designer — General Tab:**

> **Class Designer — External Mapping Tab:**

> **Class Designer — Advanced Tab:**

> **Class Designer — History Tab:**

#### O1-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Class",
  "classType": "CONCRETE",
  "category": "WORK",
  "parentClass": "Work-",
  "patternInheritanceEnabled": true,
  "directInheritance": null,
  "isAbstract": false,
  "description": "",
  "implementsInterfaces": [],
  "ruleAvailability": "YES",
  "properties": [
    {
      "name": ".pyID",
      "type": "TEXT",
      "mode": "VALUE",
      "pageClass": null,
      "maxLength": 32,
      "required": true,
      "readOnly": true,
      "private": false,
      "encrypted": false,
      "description": "Unique identifier",
      "displayAs": "TEXT_INPUT",
      "isKey": true,
      "isExposedColumn": true,
      "columnName": "py_id"
    }
  ],
  "keyProperties": [".pyID"],
  "tableMapping": {
    "enabled": false,
    "tableName": null,
    "schema": "tenant",
    "exposedColumns": [],
    "indexes": []
  },
  "accessControl": {
    "accessRoles": [],
    "readPrivilege": null,
    "writePrivilege": null,
    "deletePrivilege": null
  },
  "circumstancing": {
    "enabled": false,
    "circumstanceProperties": [],
    "circumstanceTemplate": null
  },
  "classGroupName": null,
  "pyPurpose": null,
  "pxObjClass": "Rule-Obj-Class"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `classType` | ENUM(`ABSTRACT`, `CONCRETE`) | Có | `CONCRETE` | `pyClassType` | Abstract = không tạo instance |
| 2 | `category` | ENUM(`WORK`, `DATA`, `EMBED`, `CODE`, `MIXIN`, `INT`) | Có | — | `pyCategory` | Nhóm class trong hierarchy |
| 3 | `parentClass` | String | Có | — | `pyInheritsFrom` | Class cha (Directed Inheritance) |
| 4 | `patternInheritanceEnabled` | Boolean | Có | `true` | `pyPatternInheritance` | Bật Pattern Inheritance |
| 5 | `directInheritance` | String | Không | `null` | `pyDirectInheritance` | Override pattern inheritance |
| 6 | `isAbstract` | Boolean | Có | `false` | `pyIsAbstract` | Không cho tạo instance |
| 7 | `description` | String | Không | `""` | `pyDescription` | Mô tả nghiệp vụ |
| 8 | `implementsInterfaces` | Array\<String\> | Không | `[]` | `pyImplements` | Danh sách interface classes |
| 9 | `ruleAvailability` | ENUM(`YES`, `FINAL`, `BLOCKED`, `WITHDRAWN`) | Có | `YES` | `pyAvailability` | Trạng thái khả dụng |
| 10 | `properties` | Array\<PropertyRef\> | Không | `[]` | — | Danh sách property definitions |
| 11 | `keyProperties` | Array\<String\> | Không | `[]` | `pyKeys` | Composite key properties |
| 12 | `tableMapping` | Object | Không | — | `pyTableMapping` | DB table mapping config |
| 13 | `tableMapping.enabled` | Boolean | Có | `false` | — | Bật/tắt table mapping |
| 14 | `tableMapping.tableName` | String | Không | `null` | `pyTableName` | Tên bảng PostgreSQL |
| 15 | `tableMapping.schema` | ENUM(`tenant`, `shared`) | Không | `tenant` | — | Schema chứa bảng |
| 16 | `tableMapping.exposedColumns` | Array\<ColumnDef\> | Không | `[]` | — | Cột exposed |
| 17 | `tableMapping.exposedColumns[].propertyPath` | String | Có | — | — | Property path (VD: `.Status`) |
| 18 | `tableMapping.exposedColumns[].columnName` | String | Có | — | — | Tên cột DB |
| 19 | `tableMapping.exposedColumns[].dbType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `JSONB`, `TEXT`) | Có | — | — | Kiểu cột DB |
| 20 | `tableMapping.exposedColumns[].indexed` | Boolean | Có | `false` | — | Đánh index |
| 21 | `tableMapping.indexes` | Array\<IndexDef\> | Không | `[]` | — | Custom indexes |
| 22 | `tableMapping.indexes[].name` | String | Có | — | — | Tên index |
| 23 | `tableMapping.indexes[].columns` | Array\<String\> | Có | — | — | Danh sách cột |
| 24 | `tableMapping.indexes[].unique` | Boolean | Có | `false` | — | Unique index |
| 25 | `tableMapping.indexes[].type` | ENUM(`BTREE`, `GIN`, `GIST`, `HASH`) | Có | `BTREE` | — | Loại index |
| 26 | `accessControl` | Object | Không | — | — | Cấu hình bảo mật |
| 27 | `accessControl.accessRoles` | Array\<String\> | Không | `[]` | — | Roles được phép |
| 28 | `accessControl.readPrivilege` | String | Không | `null` | — | Privilege đọc |
| 29 | `accessControl.writePrivilege` | String | Không | `null` | — | Privilege ghi |
| 30 | `accessControl.deletePrivilege` | String | Không | `null` | — | Privilege xóa |
| 31 | `circumstancing` | Object | Không | — | — | Circumstance config |
| 32 | `circumstancing.enabled` | Boolean | Có | `false` | — | Bật circumstancing |
| 33 | `circumstancing.circumstanceProperties` | Array\<String\> | Không | `[]` | — | Properties dùng làm circumstance |
| 34 | `classGroupName` | String | Không | `null` | `pyClassGroup` | Nhóm class (cho tổ chức) |
| 35 | `pyPurpose` | String | Không | `null` | `pyPurpose` | Mục đích (Work, Data, Embed...) |

#### O1-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs. Giao diện tham khảo screenshots 50-53.

**Tab 1: General**
- Section "Class Identity" (card):
  - `name` — Text input (read-only sau khi tạo), auto-prefix: `{Org}-{App}-{Category}-`
  - `category` — Radio group với icon: 💼 WORK, 📊 DATA, 📎 EMBED, ⚙️ CODE, 🔗 MIXIN, 🌐 INT
  - `classType` — Radio: Abstract / Concrete
  - `description` — TextArea (max 500 chars, char counter)
- Section "Inheritance" (card):
  - `parentClass` — ClassPicker (dropdown tree, filter theo category). Hiển thị inheritance chain preview bên dưới
  - `patternInheritanceEnabled` — Toggle switch. Tooltip: "Khi bật, hệ thống tìm rule bằng cách strip name segments"
  - `directInheritance` — ClassPicker (chỉ hiện khi patternInheritanceEnabled = false)
  - `isAbstract` — Checkbox. Warning icon nếu đã có instances
- Section "Interfaces" (card):
  - `implementsInterfaces` — Multi-select ClassPicker (filter: chỉ MIXIN/INT classes)
  - Chip display cho mỗi interface đã chọn, nút X để xóa

**Tab 2: Properties**
- Toolbar: Search bar, Filter dropdown (Type, Mode, Required), Nút "+ Add Property" (primary), Nút "Import from Class" (secondary)
- Bảng danh sách (DataGrid component):
  - Cột: ☐ (checkbox), Name (link → mở Property Designer), Type (badge color), Mode (icon), Page Class, Required (✓/✗), Indexed (✓/✗), Description (truncated)
  - Row actions: Edit (pencil icon), Delete (trash icon), Duplicate
  - Hỗ trợ multi-select → bulk delete, bulk change type
  - Pagination: 25/50/100 rows per page
  - Sort: click header để sort
- Empty state: "No properties defined. Click '+ Add Property' to create your first property."
- Inline add: Click "+ Add Property" → new row appears inline với editable fields

**Tab 3: Advanced**
- Section "Rule Availability":
  - `ruleAvailability` — Radio group: ✅ Yes (default), 🔒 Final, 🚫 Blocked, ⬇️ Withdrawn
  - Warning banner khi chọn Blocked/Withdrawn: "Rules in this class will not be resolved"
- Section "Key Properties":
  - `keyProperties` — Multi-select PropertyPicker (chỉ properties thuộc class này)
  - Preview: "Composite Key: .pyID + .CustomerID"
- Section "Circumstancing":
  - `circumstancing.enabled` — Toggle
  - `circumstancing.circumstanceProperties` — Multi-select PropertyPicker (chỉ hiện khi enabled)
  - Info box: "Circumstancing cho phép tạo nhiều phiên bản rule theo giá trị property"
- Section "Class Group":
  - `classGroupName` — Text input (optional)

**Tab 4: Security**
- Section "Access Roles":
  - `accessControl.accessRoles` — Multi-select dropdown (load từ Rule-Access-Role-Name)
  - Chip display, nút X xóa
- Section "Privileges":
  - Bảng 3 cột: Operation (Read/Write/Delete), Privilege (RuleReference picker), Status (✅/❌)
  - `readPrivilege`, `writePrivilege`, `deletePrivilege` — mỗi cái là RuleReference picker
- Info banner: "Access control áp dụng cho tất cả instances của class này"

**Tab 5: Database**
- Section "Table Mapping":
  - `tableMapping.enabled` — Toggle switch. Label: "Enable Database Table Mapping"
  - Khi enabled, hiển thị:
    - `tableMapping.tableName` — Text input (auto-suggest: `tbl_{class_name_snake_case}`)
    - `tableMapping.schema` — Radio: Tenant Schema / Shared Schema
- Section "Exposed Columns" (chỉ hiện khi tableMapping.enabled):
  - Bảng editable: Property Path (PropertyPicker), Column Name (Text), DB Type (Dropdown), Indexed (Toggle)
  - Nút "+ Add Column"
  - Auto-suggest: khi chọn property, tự động fill Column Name và DB Type
- Section "Indexes" (chỉ hiện khi tableMapping.enabled):
  - Bảng: Index Name (Text), Columns (Multi-select), Unique (Toggle), Type (Dropdown: BTREE/GIN/GIST/HASH)
  - Nút "+ Add Index"
  - Preview SQL: hiển thị `CREATE INDEX` statement

**Tab 6: History** (shared component)
- Bảng audit log: Timestamp, User, Action (Created/Updated/Checked In/Checked Out), Changes (diff viewer)

**Tab 7: Usage** (shared component)
- Bảng where-used: Rule Type, Rule Name, Applies To, Relationship (inherits/references/appliesTo)
- Filter: Rule Type dropdown

#### O1-C: Validation Rules

1. `name` phải unique trong tenant, format: `{Prefix}-{Org}-{App}-{SubName}` (regex: `^[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+(-[A-Z][a-zA-Z0-9]+)*$`)
2. `parentClass` phải tồn tại và không tạo circular inheritance
3. `category` = WORK → `parentClass` phải bắt đầu bằng `Work-`
4. `category` = DATA → `parentClass` phải bắt đầu bằng `Data-`
5. `tableMapping.tableName` phải unique trong schema
6. `tableMapping.exposedColumns[].columnName` phải unique trong bảng
7. Không cho phép xóa class nếu có rules appliesTo class này (Usage tab > 0)
8. `keyProperties` phải reference properties tồn tại trong class

#### O1-D: API Endpoints

| Method | Path | Mô Tả |
|--------|------|-------|
| `GET` | `/api/rules/Rule-Obj-Class` | Liệt kê classes (filter: category, parentClass, search) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}` | Chi tiết class |
| `POST` | `/api/rules/Rule-Obj-Class` | Tạo class mới |
| `PUT` | `/api/rules/Rule-Obj-Class/{id}` | Cập nhật class |
| `DELETE` | `/api/rules/Rule-Obj-Class/{id}` | Xóa class (soft delete) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/properties` | Liệt kê properties (bao gồm inherited) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/hierarchy` | Cây kế thừa (ancestors + descendants) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/usage` | Where-used analysis |
| `POST` | `/api/rules/Rule-Obj-Class/{id}/generate-table` | Tạo bảng DB từ table mapping |

---

## Design

# Rule-Obj-Class — Class Definition, Hierarchy, Inheritance

> Extracted from design.md §1, §8, §B1-B7. Module: `pega-core`

## Rule Type
- `rule_type`: `Rule-Obj-Class`
- `applies_to`: `@baseclass` (meta-level)

## JSONB Content Schema

```java
public record ClassDefinition(
    String className,
    ClassType classType,
    String inheritsFrom,          // Pattern Inheritance parent
    String directedInheritance,   // Directed Inheritance target
    List<String> keys,
    String description
) {}

public enum ClassType { ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE }
```

```json
{
  "className": "Work-Loan-PersonalLoan",
  "classType": "CASE",
  "inheritsFrom": "Work-Loan",
  "directedInheritance": null,
  "keys": ["caseId"],
  "description": "Personal Loan case class"
}
```

## Pattern Inheritance Algorithm

```
function patternInheritance(className): List<String>
    ancestors = []
    current = className
    while current contains "-"
        current = current.substringBeforeLast("-")
        ancestors.add(current)
    ancestors.add("@baseclass")
    return ancestors

// "FeCredit-LoanApp-Work-PersonalLoan"
// → ["FeCredit-LoanApp-Work", "FeCredit-LoanApp", "FeCredit", "@baseclass"]
```

## Class Hierarchy

```
@baseclass
  ├── Work-          (Case classes)
  ├── Data-          (Data classes)
  ├── Embed-         (Embedded classes)
  └── Code-          (Code/system classes)
```

## Java Records

```java
// vn.com.fecredit.bpm.core.domain
public record ClassDefinition(String className, ClassType classType,
    String inheritsFrom, String directedInheritance, List<String> keys, String description) {}
public enum ClassType { ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE }
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/classes` | List class hierarchy tree |
| GET | `/api/v1/classes/{className}` | Get class definition + properties |
| POST | `/api/v1/classes` | Create class definition |

## Validation Rules

- Class name pattern: `^[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+(-[A-Z][a-zA-Z0-9]+)*$`
- `inheritsFrom` must reference existing class
- 6 class types: ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE

## Circumstance Rules (§8)

```java
public sealed interface CircumstanceEvaluator permits
    PropertyCircumstance, DateCircumstance, TemplateCircumstance {
    boolean matches(ResolutionContext context);
    int priority(); // Template=3, Property=2, Date=1

    record PropertyCircumstance(String propertyName, String operator, Object value) implements CircumstanceEvaluator {}
    record DateCircumstance(LocalDate startDate, LocalDate endDate) implements CircumstanceEvaluator {}
    record TemplateCircumstance(String templateId, Map<String, Object> templateValues) implements CircumstanceEvaluator {}
}
```

## Rule Resolution Engine

```java
public interface RuleResolutionService {
    Optional<Rule> resolve(String className, String ruleName, String ruleType);
    Optional<Rule> resolve(ResolutionContext context, String className, String ruleName, String ruleType);
    List<Rule> resolveAll(String className, String ruleType);
    void invalidateCache(String className, String ruleName, String ruleType);
    void invalidateClassHierarchy(String className);
}
```

Resolution order: Exact match → Pattern Inheritance → Directed Inheritance → Optional.empty()
Ruleset priority: Application → Framework → System
Version: highest AVAILABLE/CHECKED_IN wins
Shadowing: stop at first class containing matching rule

## Designer Screen

- Class Explorer tree (left panel)
- Class properties editor (center)
- Inheritance chain visualization
- Property list with type/mode/validation

## Related Properties
- Property 9: Class Hierarchy Reachability
- Property 10: Pattern Inheritance Chain Correctness
- Property 11: Rule Resolution Shadowing
- Property 12: Rule Resolution Version Selection
- Property 13: Directed Inheritance Fallback
- Property 14: Ruleset Priority


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Property** | Field definitions — class owns its properties |
| **Class** | Inheritance chain — inheritsFrom, directedInheritance |

### Inbound
| Caller | When |
|--------|------|
| **Rule Resolution** | Class hierarchy traversal for Pattern/Directed Inheritance |
| **All rule types** | appliesTo field references a class name |

### Inheritance
- Pattern: strip name segments right-to-left (Work-Loan-Personal → Work-Loan → Work → @baseclass)
- Directed: explicit inheritsFrom pointer
- Shadowing: rule at child class overrides parent

### E2E Coverage
- `features/core/class-hierarchy.feature`
- `features/core/rule-resolution.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-class-cross-rule.feature`

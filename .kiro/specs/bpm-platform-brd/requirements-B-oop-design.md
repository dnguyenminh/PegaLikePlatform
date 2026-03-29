## PHẦN B: THIẾT KẾ OOP CỦA PEGA ENGINE (Class Hierarchy, Inheritance, Rule Resolution)

### Yêu Cầu B1: Class Hierarchy — Cây Kế Thừa Cốt Lõi

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai cây kế thừa class theo mô hình Pega, để tất cả Rule đều có thể được phân giải theo ngữ cảnh class.


> **Tham khảo Pega — Class Definition trong Dev Studio:**


![Class Definition — General tab chi tiết](../../../screenshots/50-class-definition-general-detail.png)


*Hình: Class Definition — Tab General chi tiết hiển thị: Class Name, Description, Class Type, Directed Inheritance, Pattern Inheritance settings*


![Class Definition — External Mapping tab](../../../screenshots/51-class-definition-external-mapping.png)


*Hình: Class Definition — Tab External Mapping hiển thị database table mapping configuration*


![Class Definition — Advanced tab](../../../screenshots/52-class-definition-advanced.png)


*Hình: Class Definition — Tab Advanced hiển thị: Pattern Inheritance toggle, Directed Inheritance chain, Rule Availability settings*


![Class Definition — History tab](../../../screenshots/53-class-definition-history.png)


*Hình: Class Definition — Tab History hiển thị audit log của class definition*


> **Tham khảo Pega — Records Panel Data Model Category:**


![Dev Studio — Records Panel Data Model (alternate view)](../../../screenshots/46-records-data-model-expanded.png)


*Hình: Dev Studio Records — Nhóm Data Model mở rộng (góc nhìn khác) hiển thị chi tiết các sub-types*


![Dev Studio — Records Panel Categories overview](../../../screenshots/45-records-panel-categories.png)


*Hình: Dev Studio Records Panel — Tổng quan 16 nhóm Rule Categories*

![Dev Studio — Records Panel Data Model category mở rộng](../../../screenshots/119-records-data-model-expanded.png)


*Hình: Dev Studio Records — Nhóm Data Model mở rộng hiển thị: Class, Property, Data Page, Data Transform, và các Rule Types liên quan*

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

### Yêu Cầu B2: Pattern Inheritance (Kế Thừa Theo Mẫu Tên)

**User Story:** Là một Platform Developer, tôi muốn hệ thống tự động tìm Rule theo Pattern Inheritance bằng cách strip name segments, để Rule được định nghĩa ở class cha có thể áp dụng cho class con mà không cần copy.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai Pattern Inheritance bằng cách strip name segments từ phải sang trái, sử dụng dấu `-` làm separator.
2. WHEN tìm Rule cho class `FeCredit-LoanApp-Work-PersonalLoan`, THE Rule_Resolution SHALL tìm theo thứ tự: `FeCredit-LoanApp-Work-PersonalLoan` → `FeCredit-LoanApp-Work` → `FeCredit-LoanApp` → `FeCredit` → `@baseclass`.
3. THE Rule_Resolution SHALL dừng tìm kiếm (Shadowing) tại class đầu tiên chứa Rule có cùng ruleKey (name + ruleType).
4. WHEN nhiều version của cùng một Rule tồn tại trong cùng một class, THE Rule_Resolution SHALL chọn version cao nhất có status = AVAILABLE hoặc CHECKED_IN.

### Yêu Cầu B3: Directed Inheritance (Kế Thừa Chỉ Định)

**User Story:** Là một Application Architect, tôi muốn chỉ định class cha trực tiếp cho một class, để tái sử dụng Rule từ class không nằm trên cùng nhánh Pattern Inheritance.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ trường `directedInheritance` trong `Rule-Obj-Class` để chỉ định class cha trực tiếp.
2. WHEN Pattern Inheritance không tìm thấy Rule, THE Rule_Resolution SHALL tiếp tục tìm theo Directed Inheritance chain: class hiện tại → directedInheritance → directedInheritance của class cha → ... → `@baseclass`.
3. THE Rule_Resolution SHALL ưu tiên Pattern Inheritance trước Directed Inheritance.
4. IF cả Pattern Inheritance và Directed Inheritance đều không tìm thấy Rule, THEN THE Rule_Resolution SHALL trả về `Optional.empty()` và ghi log cảnh báo.

### Yêu Cầu B4: Thuật Toán Rule Resolution (Situational Layer Cake)

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai thuật toán Rule Resolution hoàn chỉnh theo mô hình Situational Layer Cake, để đảm bảo Rule đúng được áp dụng trong đúng ngữ cảnh.

> **Tham khảo Pega '25 Knowledge Base:** Ruleset List Layers (doc #5512), Circumstance Rule Specialization (doc #5329), Circumstance Examples (doc #5274)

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

### Yêu Cầu B7: Circumstance-Based Rule Specialization

> **Tham khảo Pega '25 Knowledge Base:** Creating a Rule specialized by circumstance (doc #5329), Circumstance Rule examples (doc #5274), Circumstance definitions (doc #7635)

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

### Yêu Cầu B5: Ruleset Versioning & Lifecycle

**User Story:** Là một Release Manager, tôi muốn quản lý vòng đời Ruleset với các trạng thái rõ ràng, để kiểm soát quá trình phát triển và triển khai Rule.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ Ruleset lifecycle với 3 trạng thái: `OPEN` (đang phát triển, cho phép sửa), `LOCKED` (đóng băng, không cho sửa), `AVAILABLE` (sẵn sàng sử dụng trong production).
2. WHEN một Ruleset Version ở trạng thái `OPEN`, THE BPM_Platform SHALL cho phép tạo, sửa, và xóa Rule trong Ruleset đó.
3. WHEN một Ruleset Version ở trạng thái `LOCKED`, THE BPM_Platform SHALL từ chối mọi thao tác sửa đổi Rule và trả về lỗi mô tả rõ ràng.
4. WHEN một Ruleset Version chuyển từ `OPEN` sang `LOCKED`, THE BPM_Platform SHALL validate tất cả Rule trong Ruleset đó đều hợp lệ (no broken references).
5. THE BPM_Platform SHALL hỗ trợ version format `MM.mm` cho Ruleset (Major.Minor), ví dụ: `01.01`, `01.02`, `02.01`.
6. WHEN một Ruleset Version mới được tạo, THE BPM_Platform SHALL kế thừa tất cả Rule từ version trước đó (copy-on-write).

### Yêu Cầu B6: Shadowing Policy

**User Story:** Là một Application Developer, tôi muốn override Rule của framework bằng cách tạo Rule cùng tên trong Application Ruleset, để tùy chỉnh hành vi mà không sửa framework.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL áp dụng Shadowing Policy: khi tìm thấy Rule tại một class, dừng tìm kiếm và trả về Rule đó, không tiếp tục tìm ở class cha.
2. WHEN Application Ruleset và Framework Ruleset đều chứa Rule cùng tên cho cùng class, THE Rule_Resolution SHALL ưu tiên Rule trong Application Ruleset.
3. THE BPM_Platform SHALL hiển thị cảnh báo trong Dev Studio khi một Rule đang shadow Rule khác, bao gồm thông tin Rule bị shadow (class, ruleset, version).
4. THE BPM_Platform SHALL cung cấp chức năng "View Shadowed Rule" để developer có thể xem Rule gốc bị shadow.

---

# Rule-Declare-Triggers — Trigger, OnChange, Index, CaseMatch

## Requirements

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

### Yêu Cầu A24: Nhóm 23 — Data & Extension Patterns (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa quy tắc phát hiện Case trùng lặp bằng metadata, để ngăn chặn tạo Case duplicate.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-CaseMatch` — Quy tắc phát hiện Case trùng lặp với appliesTo, mustMatch (exact match conditions), weightedMatch (property, weight, operator), và threshold (0-100).

---

### Yêu Cầu G14: Rule-Declare-Trigger — Declare Trigger

**Rule Type:** `Rule-Declare-Trigger`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa trigger tự động khi một sự kiện xảy ra trên Case/Data object. Trigger gọi Activity hoặc Data Transform khi case được tạo, lưu, hoặc thay đổi trạng thái.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `triggerEvent` | ENUM(`ON_CREATE`, `ON_SAVE`, `ON_STATUS_CHANGE`, `ON_PROPERTY_CHANGE`, `ON_DELETE`) | Có | Sự kiện kích hoạt |
| `targetClass` | String | Có | Class áp dụng trigger |
| `actionType` | ENUM(`ACTIVITY`, `DATA_TRANSFORM`) | Có | Loại action thực thi |
| `actionRule` | String | Có | Tên rule thực thi |
| `condition` | String | Không | When rule điều kiện (chỉ trigger khi true) |
| `monitoredProperties` | Array\<String\> | Không | Properties theo dõi (cho ON_PROPERTY_CHANGE) |
| `statusFilter` | Object | Không | Filter trạng thái (cho ON_STATUS_CHANGE) |
| `statusFilter.fromStatus` | String | Không | Trạng thái trước |
| `statusFilter.toStatus` | String | Không | Trạng thái sau |
| `executionOrder` | Integer | Không | Thứ tự thực thi khi nhiều triggers cùng event |
| `enabled` | Boolean | Có | Bật/tắt trigger |
| `async` | Boolean | Có | Thực thi bất đồng bộ (Virtual Thread) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Trigger** — Cấu hình trigger (giao diện chính)
- Tab 2: **Test** — Test trigger

**Layout Chi Tiết:**

**Tab Trigger (giao diện chính):**
- Section "Event": `triggerEvent` (Dropdown với icon cho mỗi event), `targetClass` (RuleReference picker)
- Section "Condition" (conditional — hiện khi cần):
  - Cho ON_PROPERTY_CHANGE: `monitoredProperties` (Multi-select PropertyPicker)
  - Cho ON_STATUS_CHANGE: `statusFilter.fromStatus` (Dropdown), `statusFilter.toStatus` (Dropdown)
  - `condition` (RuleReference picker — When rule)
- Section "Action": `actionType` (Radio: Activity / Data Transform), `actionRule` (RuleReference picker — filter theo type)
- Section "Options": `executionOrder` (Number), `enabled` (Toggle), `async` (Toggle với warning: "Async triggers không đảm bảo thứ tự thực thi")

**Tab Test:**
- Simulate event: chọn event type, nhập mock data
- Nút "Fire Trigger"
- Log panel hiển thị execution result

**Validation Rules:**
- `targetClass` phải tồn tại
- `actionRule` phải tồn tại và match `actionType`
- ON_PROPERTY_CHANGE phải có ít nhất 1 `monitoredProperties`
- `condition` (nếu có) phải reference When rule tồn tại

---

### Yêu Cầu G15: Rule-Declare-Onchange — Declare OnChange

**Rule Type:** `Rule-Declare-Onchange`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa hành động tự động khi giá trị property thay đổi trên UI. Khác với Trigger (server-side), OnChange chạy client-side hoặc hybrid — dùng cho refresh section, recalculate, show/hide fields.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `monitoredProperty` | String | Có | Property theo dõi thay đổi |
| `actions` | Array\<OnChangeAction\> | Có | Danh sách actions khi thay đổi |
| `actions[].type` | ENUM(`REFRESH_SECTION`, `REFRESH_PAGE`, `RUN_DATA_TRANSFORM`, `RUN_ACTIVITY`, `SET_PROPERTY`, `SHOW_HIDE`, `ENABLE_DISABLE`, `RUN_WHEN`) | Có | Loại action |
| `actions[].target` | String | Không | Target (section ID, property name, rule name) |
| `actions[].value` | String | Không | Giá trị (cho SET_PROPERTY) |
| `actions[].condition` | String | Không | When rule điều kiện |
| `executionMode` | ENUM(`CLIENT`, `SERVER`, `HYBRID`) | Có | Chế độ thực thi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **OnChange** — Cấu hình (giao diện chính)

**Layout Chi Tiết:**

**Tab OnChange (giao diện chính):**
- Section "Monitor": `monitoredProperty` (PropertyPicker), `executionMode` (Radio: Client / Server / Hybrid)
- Section "Actions": Bảng ordered actions:
  - Cột 1: # (order)
  - Cột 2: Action Type (Dropdown)
  - Cột 3: Target (Dynamic: SectionPicker cho REFRESH_SECTION, PropertyPicker cho SET_PROPERTY/SHOW_HIDE/ENABLE_DISABLE, RuleReference cho RUN_DATA_TRANSFORM/RUN_ACTIVITY)
  - Cột 4: Value (Text — cho SET_PROPERTY)
  - Cột 5: Condition (RuleReference — When rule)
- Nút "+ Add Action"

**Validation Rules:**
- `monitoredProperty` phải tồn tại
- Phải có ít nhất 1 action
- REFRESH_SECTION target phải reference section ID tồn tại
- CLIENT mode không hỗ trợ RUN_ACTIVITY (server-side only)

---

### Yêu Cầu G16: Rule-Declare-Index — Declare Index

**Rule Type:** `Rule-Declare-Index`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa index trên properties của class để tối ưu tìm kiếm và reporting. Declare Index tạo exposed columns trong PostgreSQL và đánh index tương ứng.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetClass` | String | Có | Class áp dụng index |
| `indexedProperties` | Array\<IndexedProp\> | Có | Danh sách properties được index |
| `indexedProperties[].property` | String | Có | Property path |
| `indexedProperties[].columnName` | String | Có | Tên cột exposed trong DB |
| `indexedProperties[].dataType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `DATE`) | Có | Kiểu dữ liệu cột |
| `indexedProperties[].maxLength` | Integer | Không | Độ dài tối đa (cho VARCHAR) |
| `indexType` | ENUM(`BTREE`, `GIN`, `GIST`, `HASH`) | Có | Loại index PostgreSQL |
| `unique` | Boolean | Có | Index unique |
| `partial` | String | Không | Partial index condition (SQL WHERE clause) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Index** — Cấu hình index (giao diện chính)

**Layout Chi Tiết:**

**Tab Index (giao diện chính):**
- Section "Target": `targetClass` (RuleReference picker)
- Section "Index Configuration": `indexType` (Dropdown), `unique` (Toggle)
- Section "Indexed Properties": Bảng:
  - Property (PropertyPicker), Column Name (Text — auto-suggest từ property name), Data Type (Dropdown), Max Length (Number — chỉ hiện cho VARCHAR)
  - Nút "+ Add Property"
- Section "Partial Index": `partial` (CodeEditor — SQL WHERE clause, VD: `status = 'OPEN'`)
- Preview panel: Hiển thị SQL CREATE INDEX statement sẽ được generate

**Validation Rules:**
- Phải có ít nhất 1 indexed property
- `columnName` phải unique trong bảng
- `targetClass` phải tồn tại
- GIN index chỉ hỗ trợ cho JSONB columns
- Partial index SQL phải hợp lệ

---

### Yêu Cầu G17: Rule-Declare-CaseMatch — Case Match

**Rule Type:** `Rule-Declare-CaseMatch`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa quy tắc tìm kiếm và ghép nối (matching) giữa các Case instances. Dùng để phát hiện duplicate cases, liên kết cases liên quan, hoặc merge data từ nhiều cases.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `sourceCaseType` | String | Có | Case type nguồn |
| `targetCaseType` | String | Có | Case type đích (có thể cùng source) |
| `matchCriteria` | Array\<MatchCriterion\> | Có | Tiêu chí matching |
| `matchCriteria[].sourceProperty` | String | Có | Property nguồn |
| `matchCriteria[].targetProperty` | String | Có | Property đích |
| `matchCriteria[].matchType` | ENUM(`EXACT`, `FUZZY`, `PHONETIC`, `RANGE`, `CONTAINS`) | Có | Loại matching |
| `matchCriteria[].weight` | Decimal | Không | Trọng số (cho weighted matching) |
| `matchCriteria[].threshold` | Decimal | Không | Ngưỡng similarity (cho FUZZY, 0.0-1.0) |
| `overallThreshold` | Decimal | Có | Ngưỡng tổng để coi là match (0.0-1.0) |
| `matchAction` | ENUM(`FLAG_DUPLICATE`, `LINK_CASES`, `MERGE_DATA`, `NOTIFY`) | Có | Hành động khi match |
| `autoExecute` | Boolean | Có | Tự động chạy khi case được tạo |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Match Rules** — Cấu hình matching (giao diện chính)
- Tab 2: **Test** — Test matching

**Layout Chi Tiết:**

**Tab Match Rules (giao diện chính):**
- Section "Case Types": `sourceCaseType` (RuleReference), `targetCaseType` (RuleReference)
- Section "Match Criteria": Bảng:
  - Source Property (PropertyPicker), Target Property (PropertyPicker), Match Type (Dropdown), Weight (Number), Threshold (Slider 0-1)
  - Nút "+ Add Criterion"
- Section "Match Settings": `overallThreshold` (Slider 0-1 với label), `matchAction` (Dropdown), `autoExecute` (Toggle)

**Tab Test:**
- Form nhập source case data
- Nút "Find Matches"
- Bảng kết quả: Target Case ID, Match Score, Matched Criteria

**Validation Rules:**
- Phải có ít nhất 1 match criterion
- `overallThreshold` phải trong khoảng 0.0-1.0
- FUZZY `threshold` phải trong khoảng 0.0-1.0
- `sourceCaseType` và `targetCaseType` phải tồn tại

---

## Design

# Rule-Declare-Trigger, OnChange, Index — Reactive Data Rules

> Extracted from design.md §24 (G14-G16), GAP-014. Module: `pega-data`

## Rule Types
- `Rule-Declare-Trigger` — Fire on data save/delete
- `Rule-Declare-OnChange` — Fire on property value change
- `Rule-Declare-Index` — Auto-maintain search indexes

## Declare Trigger (G14)

```java
public record DeclareTriggerContent(
    String triggerEvent, String targetClass, String actionType, String actionRule,
    String condition, List<String> monitoredProperties,
    StatusFilter statusFilter, int executionOrder, boolean enabled, boolean async
) {}
// triggerEvent: ON_CREATE, ON_SAVE, ON_STATUS_CHANGE, ON_PROPERTY_CHANGE, ON_DELETE
```

## Declare OnChange (G15)

```java
public record DeclareOnChangeContent(
    String monitoredProperty, List<OnChangeAction> actions, String executionMode
) {}
public record OnChangeAction(String type, String target, String value, String condition) {}
// type: REFRESH_SECTION, REFRESH_PAGE, RUN_DATA_TRANSFORM, RUN_ACTIVITY,
//       SET_PROPERTY, SHOW_HIDE, ENABLE_DISABLE, RUN_WHEN
```

## Declare Index (G16)

```java
public record DeclareIndexContent(
    String targetClass, List<IndexedProp> indexedProperties,
    String indexType, boolean unique, String partial
) {}
// indexType: BTREE, GIN, GIST, HASH
```

## CaseMatch (G17)

```java
public record CaseMatchContent(
    String sourceCaseType, String targetCaseType,
    List<MatchCriterion> matchCriteria, BigDecimal overallThreshold,
    String matchAction, boolean autoExecute
) {}
public record MatchCriterion(String sourceProperty, String targetProperty,
    String matchType, BigDecimal weight, BigDecimal threshold) {}
// matchType: EXACT, FUZZY, PHONETIC, RANGE, CONTAINS
```


---

## Cross-Rule Interactions

### Declare Trigger
#### Outbound
| Target | Mechanism |
|--------|-----------|
| **Activity** | RunActivityAction — execute on save/delete |
| **DataTransform** | RunDataTransformAction — transform data on event |

#### Inbound
- Fired automatically by case save (BEFORE/AFTER) or delete events
- BEFORE triggers run in same transaction — can cancel operation
- AFTER triggers run in separate transaction — for side effects

### Declare OnChange
#### Outbound
| Target | Mechanism |
|--------|-----------|
| **DataTransform** | RUN_DATA_TRANSFORM action |
| **Activity** | RUN_ACTIVITY action |
| **Section** | REFRESH_SECTION action |

#### Inbound
- Fired when watched property value changes (old ≠ new)
- Multiple property changes in same transaction → fires once

### Declare Index
#### Outbound
- Creates/updates index entries in `declare_index_entries` table

#### Inbound
- Fired on case save — maintains searchable index for JSONB properties
- Enables efficient search without exposed columns

### Error Handling
- Trigger Activity fails → BEFORE: operation cancelled. AFTER: error logged, case saved.
- OnChange handler fails → error logged, property change committed
- Index update fails → warning logged, search may return stale results

### E2E Coverage
- `features/cross-rule/declarative-triggers.feature` — 5 scenarios

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-triggers-cross-rule.feature`

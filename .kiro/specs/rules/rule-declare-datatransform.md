# Rule-Declare-DataTransform — Data Transform

## Requirements

### Yêu Cầu C6: Data Transform Designer

**User Story:** Là một Developer, tôi muốn có màn hình thiết kế Data Transform để mapping dữ liệu giữa các Page, để biến đổi dữ liệu mà không cần viết Activity phức tạp.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Data Transform Designer:**
![Data Transform Designer — Tab Parameters hiển thị input parameters configuration](../../../screenshots/61-data-transform-parameters-tab.png)

1. THE Data_Transform_Designer SHALL hiển thị danh sách Actions dạng bảng với các cột: Action Type (Set, Append, Remove, Apply-DataTransform), Target, Source/Expression, When Condition.
2. THE Data_Transform_Designer SHALL hỗ trợ auto-complete cho property references dựa trên class hierarchy.
3. THE Data_Transform_Designer SHALL hỗ trợ nested Data Transform (Apply-DataTransform action gọi Data Transform khác).
4. THE Data_Transform_Designer SHALL hiển thị Source và Target class ở header để xác định context.

---

### Yêu Cầu G13: Rule-Obj-DataTransform — Data Transform

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa quy tắc biến đổi dữ liệu giữa các Page trên Clipboard. Data Transform là cách chính để set/copy/map dữ liệu — thay thế Activity cho các thao tác data đơn giản. Hỗ trợ set values, copy properties, iterate page lists, call other data transforms.

> **Tham khảo Pega — Data Transform Instance List & Designer (tất cả tabs):**
![Data Transform Designer — Tab Definition hiển thị: Actions table (Set, Append, Remove, Apply-DataTransform), Target property, Source/Expression](../../../screenshots/G-EXT-016-data-transform-definition-tab.png)
![Data Transform — Tab Pages & Classes hiển thị: Data context (Source/Target pages)](../../../screenshots/G-EXT-018-data-transform-pages-classes-tab.png)
![Data Transform — Tab Test Cases hiển thị: Unit test configuration](../../../screenshots/data-transform-test-cases-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetPage` | String | Không | Page đích (mặc định = primary page) |
| `sourcePage` | String | Không | Page nguồn |
| `actions` | Array\<TransformAction\> | Có | Danh sách actions |
| `actions[].order` | Integer | Có | Thứ tự thực thi |
| `actions[].type` | ENUM(`SET`, `APPEND`, `REMOVE`, `UPDATE_PAGE`, `APPEND_AND_MAP`, `FOR_EACH`, `APPLY_DATA_TRANSFORM`, `WHEN`, `SET_DEFAULT`, `REMOVE_ALL`) | Có | Loại action |
| `actions[].target` | String | Có | Property đích |
| `actions[].sourceType` | ENUM(`LITERAL`, `PROPERTY`, `EXPRESSION`, `DATA_PAGE`, `PARAM`) | Không | Loại nguồn giá trị |
| `actions[].sourceValue` | String | Không | Giá trị nguồn |
| `actions[].whenCondition` | String | Không | Điều kiện thực thi (When rule reference) |
| `actions[].relation` | ENUM(`SET_TO`, `EQUAL_TO`, `COPY_FROM`, `DEFAULT_TO`) | Không | Quan hệ set |
| `actions[].nestedActions` | Array\<TransformAction\> | Không | Actions lồng (cho FOR_EACH, WHEN) |
| `actions[].iterateOver` | String | Không | PageList để iterate (cho FOR_EACH) |
| `actions[].dataTransformRef` | String | Không | Reference đến Data Transform khác (cho APPLY_DATA_TRANSFORM) |
| `parameters` | Array\<DTParam\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `pagesAndClasses` | Array\<PageClassDef\> | Không | Pages và Classes context |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Actions** — Bảng actions (giao diện chính)
- Tab 2: **Parameters** — Tham số
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test** — Test data transform

**Layout Chi Tiết:**

**Tab Actions (giao diện chính):**
- **Toolbar**: Target Page (PropertyPicker), Source Page (PropertyPicker)
- **Bảng actions** dạng tree-table (hỗ trợ nesting cho FOR_EACH, WHEN):
  - Cột 1: # (order, auto)
  - Cột 2: Action Type (Dropdown với icon: ✏️ Set, ➕ Append, ❌ Remove, 🔄 For Each, 📋 Apply DT, ❓ When)
  - Cột 3: Target (PropertyPicker — autocomplete từ target page class)
  - Cột 4: Relation (Dropdown: Set To / Equal To / Copy From / Default To)
  - Cột 5: Source (Dynamic: Text input cho LITERAL, PropertyPicker cho PROPERTY, CodeEditor cho EXPRESSION, RuleReference cho DATA_PAGE)
  - Cột 6: When (RuleReference picker — optional condition)
- Nested actions (FOR_EACH, WHEN) hiển thị indented dưới parent row
- Nút "+ Add Action" ở cuối
- Nút "Add For Each", "Add When Block" cho nested structures
- Drag-drop reorder (kể cả drag vào/ra nested blocks)
- Toolbar: Insert Above, Insert Below, Indent (nest), Outdent (un-nest)

**Tab Parameters:**
- Bảng: Name, Data Type, Required, Default Value

**Tab Pages & Classes:**
- Bảng: Page Name, Class (RuleReference), Mode

**Tab Test:**
- JSON editor cho input clipboard state
- Nút "Execute"
- JSON diff viewer: Before vs After clipboard state
- Highlight changed properties

**Validation Rules:**
- Phải có ít nhất 1 action
- `target` property phải tồn tại trong target page class
- FOR_EACH `iterateOver` phải reference PageList property
- APPLY_DATA_TRANSFORM `dataTransformRef` phải tồn tại
- Không cho phép circular references giữa Data Transforms

---

### O8: Rule-Obj-DataTransform — Data Transform (Production-Ready)

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Model
**Pega Equivalent:** `Rule-Obj-DataTransform` (Records > Data Model > Data Transform)
**React Component:** `<DataTransformDesigner />`
**Route:** `/studio/rule/Rule-Obj-DataTransform/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Data Transform Designer — Definition Tab:**

> **Data Transform Designer — Parameters Tab:**

> **Data Transform Designer — Pages & Classes Tab:**

> **Data Transform Designer — Test Cases Tab:**

> **Data Transform Designer — Specifications Tab:**

> **Data Transform Designer — History Tab:**

#### O8-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-DataTransform",
  "description": "",
  "purpose": "TRANSFORM",
  "targetPage": "",
  "sourcePage": "",
  "actions": [
    {
      "id": "act-1",
      "order": 1,
      "actionType": "SET",
      "target": ".FirstName",
      "source": ".SourcePage.FirstName",
      "relation": "EQUAL",
      "whenCondition": null,
      "isDisabled": false,
      "comment": "",
      "nestedActions": []
    },
    {
      "id": "act-2",
      "order": 2,
      "actionType": "APPEND_TO",
      "target": ".Addresses",
      "source": null,
      "relation": null,
      "whenCondition": null,
      "isDisabled": false,
      "comment": "",
      "nestedActions": [
        {
          "id": "act-2-1",
          "order": 1,
          "actionType": "SET",
          "target": ".Street",
          "source": "\"123 Main St\"",
          "relation": "EQUAL",
          "whenCondition": null,
          "isDisabled": false,
          "comment": ""
        }
      ]
    }
  ],
  "actionTypes": [
    "SET", "APPEND_TO", "APPEND_AND_MAP", "UPDATE_ALL",
    "REMOVE_FROM", "REMOVE_ALL_FROM", "APPLY_DATA_TRANSFORM",
    "FOR_EACH_PAGE_IN", "FOR_EACH_PAGE_IN_GROUP",
    "IF", "ELSE_IF", "ELSE", "END_IF",
    "WHILE", "END_WHILE",
    "EXIT", "COMMENT"
  ],
  "parameters": [
    {
      "name": "Purpose",
      "direction": "IN",
      "dataType": "TEXT",
      "required": false,
      "defaultValue": null
    }
  ],
  "pagesAndClasses": [
    {
      "pageName": "SourcePage",
      "className": "Data-Customer",
      "mode": "READ_ONLY"
    }
  ],
  "callSuperclass": false,
  "isTestable": true,
  "pxObjClass": "Rule-Obj-DataTransform"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `purpose` | ENUM(`TRANSFORM`, `INITIALIZE`, `COPY`, `MAP`) | Có | `TRANSFORM` | `pyPurpose` | Mục đích sử dụng |
| 2 | `targetPage` | String | Không | `""` | `pyTargetPage` | Page đích (mặc định = primary page) |
| 3 | `sourcePage` | String | Không | `""` | `pySourcePage` | Page nguồn |
| 4 | `actions` | Array\<Action\> | Có | `[]` | — | Danh sách hành động |
| 5 | `actions[].actionType` | ENUM (16 loại) | Có | — | `pyActionType` | Loại hành động |
| 6 | `actions[].target` | String | Có* | — | `pyTarget` | Property/Page đích |
| 7 | `actions[].source` | String | Không | — | `pySource` | Giá trị/biểu thức nguồn |
| 8 | `actions[].relation` | ENUM(`EQUAL`, `ADD`, `SUBTRACT`, `MULTIPLY`) | Không | `EQUAL` | `pyRelation` | Phép toán |
| 9 | `actions[].whenCondition` | String | Không | `null` | `pyWhenCondition` | Điều kiện thực thi |
| 10 | `actions[].isDisabled` | Boolean | Có | `false` | `pyIsDisabled` | Tắt hành động |
| 11 | `actions[].nestedActions` | Array\<Action\> | Không | `[]` | — | Hành động con (cho APPEND_TO, IF, FOR_EACH) |
| 12 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |
| 13 | `pagesAndClasses` | Array\<PageDef\> | Không | `[]` | — | Khai báo pages |
| 14 | `callSuperclass` | Boolean | Có | `false` | `pyCallSuperclass` | Gọi DT cha trước |
| 15 | `isTestable` | Boolean | Có | `true` | — | Cho phép test inline |

#### O8-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là bảng hành động dạng tree (nested actions).

**Tab 1: Definition (giao diện chính — Action Tree Editor)**

*Toolbar:*
- `purpose` (Dropdown: 🔄 Transform / 🆕 Initialize / 📋 Copy / 🗺️ Map)
- Separator |
- `callSuperclass` (Toggle: "Call superclass Data Transform first")
- Separator |
- "+ Add Action", "Add IF Block", "Add FOR EACH Block", "Add Comment"
- Separator |
- "Expand All", "Collapse All"

*Action Tree Area:*
- **Cấu trúc tree (indented, collapsible):**
  - Mỗi action = 1 row, nested actions indent thêm 24px
  - Cột 1: **Drag handle** (⠿, 20px) — kéo thả reorder
  - Cột 2: **Action Type** icon + label (SET ➡️, APPEND_TO 📥, IF ❓, FOR_EACH 🔁, COMMENT 💬)
  - Cột 3: **Target** (PropertyPicker — autocomplete từ class context)
  - Cột 4: **Relation** (Dropdown: = / + / - / ×, chỉ hiện cho SET)
  - Cột 5: **Source** (Expression input — hỗ trợ property path, literal, expression)
  - Cột 6: **When** (Expression input — điều kiện, optional)
  - Cột 7: **Enabled** (Checkbox — disabled rows hiển thị strikethrough)
  - Cột 8: **Actions** (context menu: Insert Above, Insert Below, Indent, Outdent, Delete, Duplicate)
- **IF/ELSE Block rendering:**
  - IF row: nền `#FFF3E0` cam nhạt, hiển thị condition expression
  - ELSE IF row: nền `#FFF3E0`, thụt lề ngang hàng IF
  - ELSE row: nền `#FFF3E0`, không có condition
  - END IF: dòng mỏng nền `#FFF3E0` (auto-generated)
  - Nested actions bên trong IF/ELSE indent thêm 24px
- **FOR EACH Block rendering:**
  - FOR EACH row: nền `#E8F5E9` xanh lá nhạt
  - Hiển thị: "For each page in {PageList}" hoặc "For each key in {PageGroup}"
  - Nested actions indent thêm 24px
  - END FOR EACH: dòng mỏng (auto-generated)
- **APPEND_TO / APPEND_AND_MAP:**
  - Nested actions = các SET cho properties của page mới
  - Visual: nền `#E3F2FD` xanh nhạt cho block
- Hỗ trợ: Drag-drop reorder (cả trong và ngoài blocks), multi-select, copy-paste actions

**Tab 2: Pages & Classes**
- Bảng: Page Name, Class Name, Mode (READ_ONLY / READ_WRITE / WRITE_ONLY)
- "+ Add Page" button
- Class picker (autocomplete từ Rule-Obj-Class)

**Tab 3: Parameters**
- Bảng: Name, Direction (IN / OUT / IN_OUT), Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 4: Test**
- Form nhập giá trị cho target page properties (dynamic controls)
- Source page data (JSON editor hoặc form)
- Nút "Execute" (primary)
- Result panel: hiển thị target page sau transform (JSON tree view + diff)
- Execution trace: từng action đã thực thi, giá trị trước/sau

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O8-C: Validation Rules

1. Phải có ≥ 1 action (trừ khi callSuperclass = true)
2. Mỗi SET action phải có target và source
3. APPEND_TO target phải là Page List hoặc Page Group property
4. IF block phải có condition expression hợp lệ
5. FOR EACH phải tham chiếu Page List hoặc Page Group tồn tại
6. Nested actions phải nằm trong block cha hợp lệ (IF, FOR EACH, APPEND_TO)
7. Property references phải tồn tại trong class context hoặc Pages & Classes
8. IF/END IF, FOR EACH/END FOR EACH phải đúng cặp (balanced)
9. Source expressions phải hợp lệ (property path, literal, hoặc function call)

---

## Design

# Rule-Declare-DataTransform — Data Transform

> Extracted from design.md §24 (G13). Module: `pega-data`

## Rule Type
- `rule_type`: `Rule-Obj-DataTransform`
- `applies_to`: any class

## JSONB Content Schema

```java
public record DataTransformContent(
    String targetPage, String sourcePage,
    List<TransformAction> actions,
    List<DTParam> parameters,
    List<PageClassDef> pagesAndClasses
) {}

public record TransformAction(
    int order, String type, String target, String sourceType,
    String sourceValue, String whenCondition, String relation,
    List<TransformAction> nestedActions, String iterateOver, String dataTransformRef
) {}
// type: SET, APPEND, REMOVE, UPDATE_PAGE, APPEND_AND_MAP, FOR_EACH,
//       APPLY_DATA_TRANSFORM, WHEN, SET_DEFAULT, REMOVE_ALL
```

## Action Types

| Type | Description |
|------|-------------|
| SET | Set target property to source value |
| APPEND | Append to page list |
| REMOVE | Remove property/page |
| UPDATE_PAGE | Update embedded page |
| FOR_EACH | Iterate over page list |
| APPLY_DATA_TRANSFORM | Call nested data transform |
| WHEN | Conditional execution |
| SET_DEFAULT | Set only if target is empty |

## Designer Screen
- Action list with drag-drop ordering
- Action type dropdown
- Target/source property pickers
- Nested actions (indented)
- Parameter editor
- Test panel: input data → transform → output data


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism | Data Flow |
|--------|-----------|-----------|
| **DataTransform** | Nested Apply-DataTransform action | Child DT executes on same clipboard page. |
| **When Rule** | Conditional action whenCondition | Evaluates before action executes. False → skip action. |

### Inbound
| Caller | When | Context |
|--------|------|---------|
| **Activity** | Apply-DataTransform step | Clipboard page as context. DT modifies properties. |
| **FlowAction** | Pre/post processing | Runs before/after flow advance on assignment submit. |
| **Flow** | RunDataTransformShape | Inline data transformation during flow execution. |
| **DataPage** | Post-load transform | Enriches data after DataPage source loads. |
| **Correspondence** | Variable preparation | Resolves template variables from case data. |
| **Declare OnChange** | Property change action | Triggered when watched property changes value. |

### Action Types
- SET: target = source expression
- APPEND: add item to PageList
- REMOVE: remove property/page
- UPDATE_PAGE: modify embedded page
- FOR_EACH: iterate PageList, apply actions per item
- APPLY_DATA_TRANSFORM: nested DT call

### Error Handling
- Source property not found → target set to null
- Nested DT fails → parent DT continues (actions are independent)
- Type mismatch → conversion attempted, error logged if fails

### Performance
- Prefer DT over Activity for data mapping (no step overhead)
- Avoid deep nesting (max 3 levels recommended)

### E2E Coverage
- `features/cross-rule/activity-calls-rules.feature`
- `features/cross-rule/flow-orchestration.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-datatransform-cross-rule.feature`

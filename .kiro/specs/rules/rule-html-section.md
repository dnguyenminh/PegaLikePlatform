# Rule-HTML-Section — UI Section (Form Builder)

## Requirements

### Yêu Cầu A3: Nhóm 2 — User Interface / Constellation DX (2 Rule Types)

**User Story:** Là một UI Designer, tôi muốn định nghĩa giao diện người dùng bằng metadata, để tạo form và layout mà không cần viết code React thủ công.

> **Tham khảo Pega — Section Designer:**

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Section` — Cấu trúc Form/Layout với rootLayout chứa các children (Field, Group, Layout), mỗi Field có control type (TextInput, DatePicker, Dropdown...), propertyReference, label, required, readOnly, và validationRule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Harness` — Khung bao bọc màn hình View với type (PERFORM, REVIEW, CONFIRM, NEW), scripts, stylesheets, và content trỏ đến Section chính.

---

### Yêu Cầu C7: UI Section Designer (Form Builder)

**User Story:** Là một UI Designer, tôi muốn có màn hình thiết kế Section với Form Builder kéo thả, để tạo giao diện người dùng trực quan.

#### Tiêu Chí Chấp Nhận

![Section Designer — Tab Settings hiển thị cấu hình Section: visibility conditions, responsive breakpoints](../../../screenshots/74-section-designer-settings-tab.png)

> **Tham khảo Pega — Harness Designer:**
![Harness Designer — Tab Display Options hiển thị cấu hình hiển thị](../../../screenshots/102-harness-designer-display-options-tab.png)

1. THE UI_Section_Designer SHALL hiển thị canvas kéo thả với palette bên trái chứa các control types: TextInput, TextArea, DatePicker, Dropdown, Checkbox, RadioGroup, FileUpload, DataTable, Button, Group, TwoColumnLayout, ThreeColumnLayout, TabLayout.
2. THE UI_Section_Designer SHALL cho phép kéo control từ palette vào canvas và sắp xếp bằng drag-drop.
3. WHEN người dùng click vào một control trên canvas, THE UI_Section_Designer SHALL mở Properties Panel bên phải: propertyReference, label, required, readOnly, visibility condition (When Rule), validationRule.
4. THE UI_Section_Designer SHALL hỗ trợ preview mode để xem giao diện thực tế.
5. THE UI_Section_Designer SHALL lưu thành JSON payload tương thích với `Rule-HTML-Section` schema.
6. THE UI_Section_Designer SHALL hỗ trợ responsive layout với breakpoints cho desktop, tablet, và mobile.

---

### Yêu Cầu D6: Bước 6 — Xây Dựng UI Sections và Views

**User Story:** Là một UI Designer, tôi muốn tạo UI Sections cho mỗi Step, để người dùng có giao diện nhập liệu phù hợp với từng bước xử lý.

#### Tiêu Chí Chấp Nhận

1. WHEN tạo Section cho một Step, THE UI_Section_Designer SHALL tự động suggest properties từ Case Type data model.
2. THE UI_Section_Designer SHALL hỗ trợ tạo layout: SingleColumn, TwoColumn, ThreeColumn, TabLayout, AccordionLayout.
3. THE UI_Section_Designer SHALL hỗ trợ cấu hình visibility condition cho mỗi field (hiển thị/ẩn dựa trên When Rule).
4. THE UI_Section_Designer SHALL hỗ trợ cấu hình validation cho mỗi field: required, regex pattern, min/max value, custom When Rule.
5. THE BPM_Platform SHALL hỗ trợ tạo Harness (PERFORM, REVIEW, CONFIRM, NEW) để bao bọc Sections thành màn hình hoàn chỉnh.

---

### Yêu Cầu G18: Rule-HTML-Section — UI Section

**Rule Type:** `Rule-HTML-Section`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa một đơn vị UI tái sử dụng — chứa layout grid và field controls. Section là building block cơ bản nhất của Constellation DX UI. Sections được nhúng vào Harness hoặc Section khác.

> **Tham khảo Pega — Section Instance List & Designer:**
![Section Designer — Tab Design hiển thị layout editor với các field controls, kéo thả để tạo form UI](../../../screenshots/73-section-designer-design-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `sectionFormat` | ENUM(`STANDARD`, `REPEATING_GRID`, `REPEATING_DYNAMIC`, `TREE_GRID`, `TABBED`) | Có | Loại section |
| `layout` | Object | Có | Cấu hình layout |
| `layout.type` | ENUM(`INLINE_GRID_DOUBLE`, `INLINE_GRID_TRIPLE`, `INLINE_GRID_SINGLE`, `STACKED`, `INLINE_MIDDLE`, `DYNAMIC`) | Có | Loại layout grid |
| `layout.columns` | Integer | Không | Số cột (1-4) |
| `fields` | Array\<FieldDef\> | Có | Danh sách fields |
| `fields[].id` | String | Có | ID field |
| `fields[].property` | String | Có | Property reference |
| `fields[].label` | String | Không | Label hiển thị (override localized label) |
| `fields[].controlType` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO_BUTTONS`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT_EDITOR`, `FILE_UPLOAD`, `IMAGE`, `LINK`, `BUTTON`, `ICON`, `DISPLAY_TEXT`, `SECTION_INCLUDE`, `REPEATING_GRID`) | Có | Loại control |
| `fields[].row` | Integer | Có | Vị trí hàng trong grid |
| `fields[].column` | Integer | Có | Vị trí cột trong grid |
| `fields[].colSpan` | Integer | Không | Số cột chiếm (default 1) |
| `fields[].required` | Boolean | Không | Bắt buộc nhập |
| `fields[].readOnly` | Boolean | Không | Chỉ đọc |
| `fields[].visible` | Boolean | Không | Hiển thị (default true) |
| `fields[].visibilityCondition` | String | Không | When rule cho visibility |
| `fields[].enableCondition` | String | Không | When rule cho enable/disable |
| `fields[].placeholder` | String | Không | Placeholder text |
| `fields[].tooltip` | String | Không | Tooltip |
| `fields[].controlConfig` | Object | Không | Cấu hình riêng cho control type |
| `fields[].controlConfig.options` | Array\<Option\> | Không | Options cho DROPDOWN/RADIO (static) |
| `fields[].controlConfig.dataPageSource` | String | Không | Data Page cho dynamic options |
| `fields[].controlConfig.displayProperty` | String | Không | Property hiển thị từ Data Page |
| `fields[].controlConfig.valueProperty` | String | Không | Property giá trị từ Data Page |
| `fields[].controlConfig.maxFileSize` | Integer | Không | Max file size MB (cho FILE_UPLOAD) |
| `fields[].controlConfig.acceptedTypes` | Array\<String\> | Không | MIME types (cho FILE_UPLOAD) |
| `fields[].controlConfig.sectionRef` | String | Không | Section reference (cho SECTION_INCLUDE) |
| `fields[].onChangeActions` | Array\<String\> | Không | OnChange rule references |
| `conditionalSections` | Array\<ConditionalSection\> | Không | Sections hiển thị có điều kiện |
| `conditionalSections[].whenRule` | String | Có | Điều kiện |
| `conditionalSections[].sectionRef` | String | Có | Section reference |
| `repeatingConfig` | Object | Không | Cấu hình cho REPEATING_GRID/DYNAMIC |
| `repeatingConfig.sourcePageList` | String | Không | PageList nguồn |
| `repeatingConfig.allowAdd` | Boolean | Không | Cho phép thêm row |
| `repeatingConfig.allowDelete` | Boolean | Không | Cho phép xóa row |
| `repeatingConfig.allowReorder` | Boolean | Không | Cho phép sắp xếp lại |
| `repeatingConfig.maxRows` | Integer | Không | Số row tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Design** — Visual form designer (giao diện chính)
- Tab 2: **Configuration** — Section format, layout settings
- Tab 3: **Expressions** — Visibility/enable conditions
- Tab 4: **Preview** — Preview section rendering

**Layout Chi Tiết:**

**Tab Design (Visual Form Designer — giao diện chính):**
- **Left Panel (Field Palette — 20% width):**
  - Accordion sections:
    - "Properties": Danh sách properties từ class (drag-drop vào canvas)
    - "Controls": Danh sách control types (Text Input, Dropdown, Date Picker...)
    - "Layouts": Layout options (2-column, 3-column, Stacked)
    - "Sections": Danh sách sections có thể include
  - Search bar phía trên
- **Center Canvas (60% width):**
  - Grid layout hiển thị fields đã đặt
  - Drag-drop fields từ palette vào grid cells
  - Resize fields (colSpan) bằng drag handle
  - Click field → highlight + show properties panel
  - Empty cells hiển thị "Drop field here" placeholder
  - Row/column indicators
  - Nút "+ Add Row" ở cuối grid
- **Right Panel (Field Properties — 20% width):**
  - Khi select field:
    - Property (PropertyPicker — read-only nếu đã bind)
    - Label (Text input)
    - Control Type (Dropdown)
    - Required (Toggle), Read Only (Toggle), Visible (Toggle)
    - Placeholder (Text), Tooltip (Text)
    - Visibility Condition (RuleReference — When rule)
    - Enable Condition (RuleReference — When rule)
    - Control Config (dynamic form theo control type)
    - OnChange Actions (Multi-select RuleReference)

**Tab Configuration:**
- `sectionFormat` (Dropdown)
- `layout.type` (Visual selector — grid previews)
- `layout.columns` (Number 1-4)
- Cho REPEATING_GRID: `repeatingConfig` form (sourcePageList, allowAdd, allowDelete, maxRows)

**Tab Expressions:**
- Bảng conditional sections: When Rule (RuleReference), Section (RuleReference)
- Bảng field visibility overrides

**Tab Preview:**
- Live preview section với mock data
- Toggle: Desktop / Tablet / Mobile view
- Toggle: Read mode / Edit mode

**Validation Rules:**
- Phải có ít nhất 1 field
- Field positions (row, column) không được overlap
- DROPDOWN/RADIO phải có options (static hoặc dataPageSource)
- SECTION_INCLUDE `sectionRef` phải tồn tại
- REPEATING_GRID phải có `repeatingConfig.sourcePageList`
- Visibility/enable conditions phải reference When rules tồn tại

---

### O11: Rule-Obj-Section — Section (Production-Ready)

**Rule Type:** `Rule-Obj-Section`
**Nhóm:** User Interface
**Pega Equivalent:** `Rule-Obj-Section` (Records > User Interface > Section)
**React Component:** `<SectionDesigner />`
**Route:** `/studio/rule/Rule-Obj-Section/{id}`

#### O11-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Section",
  "description": "",
  "templateType": "DYNAMIC_LAYOUT",
  "visibility": {
    "whenRule": null,
    "expression": null,
    "alwaysVisible": true
  },
  "layout": {
    "type": "STACKED",
    "containerFormat": "DEFAULT",
    "columns": 2,
    "labelPosition": "LEFT",
    "labelWidth": "30%"
  },
  "children": [
    {
      "id": "field-1",
      "elementType": "FIELD",
      "property": ".FirstName",
      "label": "First Name",
      "controlType": "TEXT_INPUT",
      "required": true,
      "readOnly": false,
      "visible": true,
      "visibilityCondition": null,
      "disabled": false,
      "disableCondition": null,
      "placeholder": "Enter first name",
      "tooltip": "",
      "helperText": "",
      "validationRules": [],
      "colSpan": 1,
      "order": 1,
      "styles": {}
    },
    {
      "id": "field-2",
      "elementType": "FIELD",
      "property": ".DateOfBirth",
      "label": "Date of Birth",
      "controlType": "DATE_PICKER",
      "required": true,
      "readOnly": false,
      "visible": true,
      "visibilityCondition": null,
      "disabled": false,
      "disableCondition": null,
      "placeholder": "",
      "tooltip": "",
      "helperText": "Format: DD/MM/YYYY",
      "validationRules": [
        { "type": "DATE_RANGE", "params": { "maxDate": "TODAY" }, "message": "Date must be in the past" }
      ],
      "colSpan": 1,
      "order": 2,
      "styles": {}
    },
    {
      "id": "group-1",
      "elementType": "GROUP",
      "label": "Address Information",
      "groupType": "COLLAPSIBLE",
      "defaultExpanded": true,
      "visible": true,
      "visibilityCondition": null,
      "children": [],
      "layout": {
        "type": "GRID",
        "columns": 2
      },
      "order": 3
    },
    {
      "id": "section-ref-1",
      "elementType": "SECTION_INCLUDE",
      "sectionName": "AddressSection",
      "sectionClass": "Data-Address",
      "pageName": ".Address",
      "visible": true,
      "visibilityCondition": null,
      "order": 4
    }
  ],
  "controlTypes": [
    "TEXT_INPUT", "TEXT_AREA", "NUMBER_INPUT", "CURRENCY_INPUT",
    "DATE_PICKER", "DATE_TIME_PICKER", "TIME_PICKER",
    "DROPDOWN", "RADIO_GROUP", "CHECKBOX", "CHECKBOX_GROUP",
    "TOGGLE", "AUTOCOMPLETE", "RICH_TEXT_EDITOR",
    "FILE_UPLOAD", "IMAGE_UPLOAD", "SIGNATURE",
    "LINK", "BUTTON", "ICON", "LABEL", "PARAGRAPH",
    "DATA_TABLE", "REPEATING_GRID", "REPEATING_LIST",
    "SECTION_INCLUDE", "DYNAMIC_CONTAINER"
  ],
  "layoutTypes": [
    "STACKED", "INLINE", "GRID", "TABS", "ACCORDION",
    "COLUMNS_2", "COLUMNS_3", "COLUMNS_4",
    "SIDEBAR_LEFT", "SIDEBAR_RIGHT"
  ],
  "actions": [
    {
      "id": "action-1",
      "label": "Submit",
      "actionType": "LOCAL_ACTION",
      "localActionName": "SubmitAssignment",
      "buttonStyle": "PRIMARY",
      "visible": true,
      "visibilityCondition": null,
      "order": 1
    }
  ],
  "clientEvents": [
    {
      "eventType": "ON_CHANGE",
      "property": ".Country",
      "actionType": "REFRESH_SECTION",
      "targetSection": "AddressSection",
      "whenCondition": null
    }
  ],
  "responsiveBreakpoints": {
    "mobile": { "columns": 1, "labelPosition": "TOP" },
    "tablet": { "columns": 2, "labelPosition": "LEFT" },
    "desktop": { "columns": 2, "labelPosition": "LEFT" }
  },
  "accessibilityConfig": {
    "ariaLabel": "",
    "role": "form",
    "tabOrder": "AUTO"
  },
  "pxObjClass": "Rule-Obj-Section"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `templateType` | ENUM(`DYNAMIC_LAYOUT`, `FREEFORM`, `REPEATING_DYNAMIC_LAYOUT`) | Có | `DYNAMIC_LAYOUT` | `pyTemplateType` | Loại template |
| 2 | `layout.type` | ENUM (10 loại) | Có | `STACKED` | `pyLayoutType` | Kiểu bố cục |
| 3 | `layout.columns` | Integer (1-4) | Có | `2` | `pyColumns` | Số cột |
| 4 | `layout.labelPosition` | ENUM(`LEFT`, `TOP`, `RIGHT`, `HIDDEN`) | Có | `LEFT` | `pyLabelPosition` | Vị trí label |
| 5 | `layout.labelWidth` | String | Không | `30%` | `pyLabelWidth` | Chiều rộng label |
| 6 | `children` | Array\<Element\> | Có | `[]` | — | Danh sách phần tử UI |
| 7 | `children[].elementType` | ENUM(`FIELD`, `GROUP`, `SECTION_INCLUDE`, `LAYOUT`, `ACTION_AREA`) | Có | — | — | Loại phần tử |
| 8 | `children[].controlType` | ENUM (26 loại) | Có* | — | `pyControlType` | Loại control (chỉ FIELD) |
| 9 | `children[].property` | String | Có* | — | `pyProperty` | Property binding (chỉ FIELD) |
| 10 | `children[].required` | Boolean | Có | `false` | `pyRequired` | Bắt buộc nhập |
| 11 | `children[].readOnly` | Boolean | Có | `false` | `pyReadOnly` | Chỉ đọc |
| 12 | `children[].visibilityCondition` | String | Không | `null` | — | Điều kiện hiển thị (When expression) |
| 13 | `children[].validationRules` | Array\<ValidationRule\> | Không | `[]` | — | Quy tắc validation |
| 14 | `actions` | Array\<ActionButton\> | Không | `[]` | — | Nút hành động |
| 15 | `clientEvents` | Array\<ClientEvent\> | Không | `[]` | — | Sự kiện client-side |
| 16 | `responsiveBreakpoints` | Object | Không | — | — | Cấu hình responsive |
| 17 | `accessibilityConfig` | Object | Không | — | — | Cấu hình accessibility |

#### O11-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là Form Builder kéo thả (drag-and-drop).

**Tab 1: Design (giao diện chính — Visual Form Builder)**

*Toolbar:*
- `templateType` (Dropdown: Dynamic Layout / Freeform / Repeating)
- Separator |
- Layout controls: Columns (1/2/3/4), Label Position (Left/Top/Hidden)
- Separator |
- "Preview" (toggle live preview), "Responsive" (toggle breakpoint preview)
- Separator |
- Device preview: 📱 Mobile / 📱 Tablet / 🖥️ Desktop

*Left Panel — Component Palette (250px, collapsible):*
- **Fields:** Text Input, Text Area, Number, Currency, Date, DateTime, Time, Dropdown, Radio, Checkbox, Toggle, Autocomplete, Rich Text, File Upload, Image Upload, Signature
- **Display:** Label, Paragraph, Link, Icon, Button
- **Layout:** Group (Collapsible), Tabs, Accordion, Columns (2/3/4), Sidebar
- **Data:** Data Table, Repeating Grid, Repeating List
- **Advanced:** Section Include, Dynamic Container
- Drag từ palette vào canvas

*Center — Design Canvas:*
- **WYSIWYG form preview:**
  - Hiển thị form layout thực tế (grid-based)
  - Mỗi field hiển thị: Label + Control placeholder + Required indicator (*)
  - Drop zones (highlight xanh khi drag over)
  - Click field → select (blue border) → hiển thị properties panel bên phải
  - Drag-drop reorder fields trong canvas
  - Resize columns bằng drag border
  - Group/Section Include hiển thị dạng container với header
- **Breadcrumb:** Section > Group > Field (navigation)

*Right Panel — Properties Inspector (300px, collapsible):*
- **Khi chọn FIELD:**
  - General: Property (PropertyPicker), Label, Control Type, Placeholder, Tooltip, Helper Text
  - Behavior: Required (toggle), Read Only (toggle), Disabled (toggle)
  - Visibility: Always Visible / When condition (expression input)
  - Validation: "+ Add Rule" → Type (REQUIRED, MIN_LENGTH, MAX_LENGTH, PATTERN, RANGE, CUSTOM), Params, Message
  - Styles: Col Span, Custom CSS class
- **Khi chọn GROUP:**
  - Label, Group Type (Collapsible/Static/Card), Default Expanded, Layout (columns)
- **Khi chọn SECTION_INCLUDE:**
  - Section Name (RuleReference picker), Section Class, Page Name

**Tab 2: Actions**
- Bảng action buttons: Label, Action Type (LOCAL_ACTION / SUBMIT / CANCEL / CUSTOM), Button Style (PRIMARY / SECONDARY / DANGER / LINK), Visibility Condition
- "+ Add Action" button
- Drag-drop reorder

**Tab 3: Events**
- Bảng client events: Event Type (ON_CHANGE / ON_BLUR / ON_FOCUS / ON_LOAD), Property, Action Type (REFRESH_SECTION / SET_VALUE / SHOW_HIDE / RUN_DATA_TRANSFORM / CALL_ACTIVITY), Target, When Condition
- "+ Add Event" button

**Tab 4: Responsive**
- 3 panels: Mobile / Tablet / Desktop
- Mỗi panel: Columns, Label Position, Hidden Fields (multi-select)
- Live preview toggle cho mỗi breakpoint

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O11-C: Validation Rules

1. Phải có ≥ 1 child element
2. FIELD element phải có property và controlType
3. Property phải tồn tại trong class context
4. SECTION_INCLUDE phải tham chiếu section tồn tại
5. Nested depth không quá 5 levels
6. Action buttons: label và actionType bắt buộc
7. Client events: eventType, property, actionType bắt buộc
8. Responsive breakpoints: columns phải ≥ 1
9. Không có circular section includes (A include B include A)

---

## Design

# Rule-HTML-Section — UI Section (Form Rendering)

> Extracted from design.md §25 (G18). Module: `pega-ui`

## Rule Type
- `rule_type`: `Rule-HTML-Section`
- `applies_to`: any class

## JSONB Content Schema

```java
public record SectionContent(
    String sectionFormat, LayoutConfig layout, List<FieldDef> fields,
    List<ConditionalSection> conditionalSections, RepeatingConfig repeatingConfig
) {}
// sectionFormat: STANDARD, REPEATING_GRID, REPEATING_DYNAMIC, TREE_GRID, TABBED

public record LayoutConfig(String type, int columns) {}
// type: INLINE_GRID_DOUBLE, INLINE_GRID_TRIPLE, INLINE_GRID_SINGLE, STACKED, DYNAMIC

public record FieldDef(String id, String property, String label, String controlType,
    int row, int column, int colSpan, boolean required, boolean readOnly,
    boolean visible, String visibilityCondition, String enableCondition,
    String placeholder, String tooltip, JsonNode controlConfig, List<String> onChangeActions) {}
// controlType: TEXT_INPUT, TEXT_AREA, DROPDOWN, RADIO_BUTTONS, CHECKBOX, DATE_PICKER,
//   DATETIME_PICKER, AUTOCOMPLETE, CURRENCY, EMAIL, PHONE, URL, RICH_TEXT_EDITOR,
//   FILE_UPLOAD, IMAGE, LINK, BUTTON, ICON, DISPLAY_TEXT, SECTION_INCLUDE, REPEATING_GRID
```

```json
{
  "rootLayout": {
    "type": "TwoColumnLayout",
    "children": [
      {
        "type": "Field", "control": "TextInput",
        "propertyReference": ".CustomerName",
        "label": "Tên khách hàng", "required": true
      },
      {
        "type": "Field", "control": "Dropdown",
        "propertyReference": ".LoanType",
        "label": "Loại vay", "dataSource": "D_LoanTypeList"
      }
    ]
  }
}
```

## Dynamic Form Rendering Pipeline
1. Load ViewDefinition by viewId
2. Resolve visibility conditions for sections/fields
3. Map propertyPath → value from Clipboard
4. Render controls based on controlType + PropertyType
5. Bind validations (client + server)
6. Render action buttons

## Control Type Auto-Resolution

| PropertyType | Default Control |
|-------------|----------------|
| TEXT | TEXT_INPUT |
| INTEGER, DECIMAL | NUMBER_INPUT |
| BOOLEAN | TOGGLE |
| DATE | DATE_PICKER |
| PICKLIST | DROPDOWN |
| ATTACHMENT | FILE_UPLOAD |
| DATA_REFERENCE | DATA_REFERENCE_PICKER |
| EMBEDDED_DATA (PAGE_LIST) | REPEATING_GRID |

## Designer Screen (Form Builder)
- Canvas (center): WYSIWYG form preview
- Field palette (left): drag-drop from Data Model
- Properties panel (right): label, required, visibility, control type
- Section management: add/remove, layout selector (1/2/3 columns)
- Action bar editor

## Related Properties
- Property 22: Semantic Form Engine Coverage


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **When Rule** | Field visibilityCondition/disableCondition — show/hide/enable fields dynamically |
| **DataPage** | Dropdown dataSource — populate picklist options from D_xxx |
| **Validation Rule** | Field validation on ON_CHANGE/ON_BLUR/ON_SUBMIT |
| **Property** | Field propertyRef binding — read/write case data |

### Inbound
| Caller | When |
|--------|------|
| **Harness** | Region content — Section placed in LEFT/CENTER/RIGHT region |
| **FlowAction** | View reference — Section displayed for assignment |
| **Section** | Nested include — Section embedded in another Section |

### Layout Types
- INLINE_GRID_SINGLE/DOUBLE/TRIPLE: column layouts
- STACKED: vertical stack
- REPEATING_GRID: PageList display with add/delete/reorder

### Error Handling
- When Rule not found → field always visible (safe default)
- DataPage fails → Dropdown shows empty options
- Property not found → field renders empty

### Performance
- Lazy rendering: hidden fields not rendered until visible
- DataPage for Dropdown cached per scope

### E2E Coverage
- `features/cross-rule/ui-data-binding.feature` — 5 scenarios

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-html-section-cross-rule.feature`

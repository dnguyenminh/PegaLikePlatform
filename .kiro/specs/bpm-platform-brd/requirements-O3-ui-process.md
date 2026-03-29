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

### O12: Rule-Obj-Harness — Harness (Production-Ready)

**Rule Type:** `Rule-Obj-Harness`
**Nhóm:** User Interface
**Pega Equivalent:** `Rule-Obj-Harness` (Records > User Interface > Harness)
**React Component:** `<HarnessDesigner />`
**Route:** `/studio/rule/Rule-Obj-Harness/{id}`

#### O12-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Harness",
  "description": "",
  "harnessType": "PERFORM",
  "purpose": "FLOW_ACTION",
  "layoutTemplate": "THREE_COLUMN",
  "regions": {
    "header": {
      "visible": true,
      "sections": [
        {
          "id": "header-section-1",
          "sectionName": "CaseHeader",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "left": {
      "visible": true,
      "width": "25%",
      "sections": [
        {
          "id": "left-section-1",
          "sectionName": "CaseSummary",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "main": {
      "visible": true,
      "width": "50%",
      "sections": [
        {
          "id": "main-section-1",
          "sectionName": "WorkAreaSection",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "right": {
      "visible": true,
      "width": "25%",
      "sections": [
        {
          "id": "right-section-1",
          "sectionName": "UtilitiesPanel",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "footer": {
      "visible": false,
      "sections": []
    }
  },
  "stagesBar": {
    "visible": true,
    "position": "TOP"
  },
  "actionButtons": [
    {
      "id": "btn-submit",
      "label": "Submit",
      "actionType": "SUBMIT",
      "buttonStyle": "PRIMARY",
      "visible": true,
      "visibilityCondition": null,
      "confirmMessage": null,
      "order": 1
    },
    {
      "id": "btn-cancel",
      "label": "Cancel",
      "actionType": "CANCEL",
      "buttonStyle": "SECONDARY",
      "visible": true,
      "visibilityCondition": null,
      "confirmMessage": "Are you sure you want to cancel?",
      "order": 2
    }
  ],
  "tabs": [
    {
      "id": "tab-1",
      "label": "Details",
      "sectionName": "CaseDetailsSection",
      "sectionClass": "",
      "visible": true,
      "visibilityCondition": null,
      "order": 1,
      "isDefault": true
    }
  ],
  "clientScripts": {
    "onLoad": null,
    "onBeforeSubmit": null,
    "onAfterSubmit": null
  },
  "pxObjClass": "Rule-Obj-Harness"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `harnessType` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `MAIN`, `TAB`, `CUSTOM`) | Có | `PERFORM` | `pyHarnessType` | Loại harness |
| 2 | `purpose` | ENUM(`FLOW_ACTION`, `CASE_WORKER`, `PORTAL`, `LANDING_PAGE`, `MODAL`) | Có | `FLOW_ACTION` | `pyPurpose` | Mục đích sử dụng |
| 3 | `layoutTemplate` | ENUM(`SINGLE_COLUMN`, `TWO_COLUMN`, `THREE_COLUMN`, `SIDEBAR_LEFT`, `SIDEBAR_RIGHT`, `FULL_WIDTH`) | Có | `THREE_COLUMN` | `pyLayoutTemplate` | Template bố cục |
| 4 | `regions` | Object | Có | — | — | Các vùng layout (header, left, main, right, footer) |
| 5 | `regions.{region}.visible` | Boolean | Có | `true` | — | Hiển thị vùng |
| 6 | `regions.{region}.width` | String | Không | — | — | Chiều rộng (%, px) |
| 7 | `regions.{region}.sections` | Array\<SectionRef\> | Không | `[]` | — | Danh sách sections trong vùng |
| 8 | `stagesBar` | Object | Không | — | — | Thanh stages (Case Worker) |
| 9 | `stagesBar.visible` | Boolean | Có | `true` | — | Hiển thị stages bar |
| 10 | `stagesBar.position` | ENUM(`TOP`, `BOTTOM`) | Có | `TOP` | — | Vị trí |
| 11 | `actionButtons` | Array\<ActionButton\> | Không | `[]` | — | Nút hành động |
| 12 | `tabs` | Array\<TabDef\> | Không | `[]` | — | Tabs trong main region |
| 13 | `clientScripts` | Object | Không | — | — | Scripts client-side |

#### O12-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính là visual layout editor.

**Tab 1: Layout (giao diện chính — Visual Layout Editor)**

*Toolbar:*
- `harnessType` (Dropdown: ▶️ Perform / 👁️ Review / ✅ Confirm / 🆕 New / 🏠 Main)
- `purpose` (Dropdown)
- Separator |
- `layoutTemplate` (Visual selector: 6 layout thumbnails)
- Separator |
- "Preview" (toggle), "Responsive Preview" (📱/📱/🖥️)

*Layout Canvas:*
- **Visual representation của layout template:**
  - Header region (full width, nền `#F5F5F5`)
  - Left region (configurable width, nền `#FAFAFA`)
  - Main region (center, nền trắng)
  - Right region (configurable width, nền `#FAFAFA`)
  - Footer region (full width, nền `#F5F5F5`)
- **Mỗi region:**
  - Toggle visible/hidden (eye icon)
  - Width slider (cho left/right)
  - Section list (sortable):
    - Mỗi section = card: Section Name + Class + Page + visibility icon
    - Drag-drop reorder sections
    - "+ Add Section" button (mở Section picker dialog)
    - Click section → properties panel bên phải
  - Drop zone (highlight khi drag section từ palette)
- **Stages Bar:** Toggle visible, position (top/bottom), preview dạng chevron stepper
- **Action Buttons area:** Hiển thị ở cuối main region
  - Drag-drop reorder buttons
  - Click button → edit: Label, Type, Style, Visibility, Confirm Message

**Tab 2: Tabs Configuration**
- Bảng tabs: Label, Section Name, Section Class, Visible, Default, Order
- "+ Add Tab" button
- Drag-drop reorder
- Preview: Tab bar hiển thị trên main region

**Tab 3: Actions**
- Bảng action buttons: Label, Action Type (SUBMIT / CANCEL / SAVE_FOR_LATER / LOCAL_ACTION / CUSTOM), Button Style, Visibility Condition, Confirm Message
- "+ Add Action" button

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O12-C: Validation Rules

1. Phải có ≥ 1 region visible với ≥ 1 section
2. Main region bắt buộc visible
3. Section references phải tồn tại (Rule-Obj-Section)
4. Layout template phải hợp lệ
5. Tab sections phải tồn tại
6. Action buttons: label và actionType bắt buộc
7. Width tổng các regions phải = 100% (cho 2-column và 3-column)
8. Không có duplicate section trong cùng region


---

### O13: Rule-Obj-FlowAction — Flow Action (Production-Ready)

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-FlowAction` (Records > Process > Flow Action)
**React Component:** `<FlowActionDesigner />`
**Route:** `/studio/rule/Rule-Obj-FlowAction/{id}`

#### O13-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-FlowAction",
  "description": "",
  "actionType": "ASSIGNMENT",
  "flowActionMode": "STANDARD",
  "connector": {
    "label": "Submit",
    "toStatus": "Open",
    "isDefault": true
  },
  "preProcessing": {
    "dataTransform": "pyDefault",
    "activity": null,
    "runOrder": "DATA_TRANSFORM_FIRST"
  },
  "postProcessing": {
    "dataTransform": null,
    "activity": null,
    "runOrder": "DATA_TRANSFORM_FIRST",
    "validateRuleName": null
  },
  "uiConfig": {
    "harnessName": "Perform",
    "harnessClass": "",
    "sectionName": null,
    "sectionClass": "",
    "confirmHarness": null,
    "reviewHarness": null,
    "showCaseHeader": true,
    "showStagesBar": true,
    "showSummaryPanel": true,
    "showUtilitiesPanel": true
  },
  "validationConfig": {
    "validateOnSubmit": true,
    "validateRuleName": null,
    "clientSideValidation": true,
    "serverSideValidation": true,
    "validationMessages": {
      "required": "{label} is required",
      "format": "{label} has invalid format"
    }
  },
  "localActions": [
    {
      "id": "la-1",
      "name": "AddNote",
      "label": "Add Note",
      "flowActionRef": "AddNote",
      "buttonStyle": "SECONDARY",
      "openAs": "MODAL",
      "modalWidth": "600px",
      "visible": true,
      "visibilityCondition": null,
      "order": 1
    }
  ],
  "refreshConfig": {
    "refreshOnComplete": true,
    "refreshSections": [],
    "refreshDataPages": []
  },
  "securityConfig": {
    "privilege": null,
    "accessWhen": null
  },
  "pxObjClass": "Rule-Obj-FlowAction"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `actionType` | ENUM(`ASSIGNMENT`, `CONNECTOR`, `LOCAL_ACTION`) | Có | `ASSIGNMENT` | `pyActionType` | Loại flow action |
| 2 | `flowActionMode` | ENUM(`STANDARD`, `OPTIMISTIC_LOCKING`, `PESSIMISTIC_LOCKING`) | Có | `STANDARD` | `pyFlowActionMode` | Chế độ locking |
| 3 | `connector.label` | String | Có | `"Submit"` | `pyConnectorLabel` | Nhãn connector trên flow |
| 4 | `connector.toStatus` | String | Không | — | `pyToStatus` | Status sau khi submit |
| 5 | `connector.isDefault` | Boolean | Có | `true` | — | Connector mặc định |
| 6 | `preProcessing.dataTransform` | String | Không | `"pyDefault"` | `pyPreDataTransform` | DT chạy trước hiển thị form |
| 7 | `preProcessing.activity` | String | Không | `null` | `pyPreActivity` | Activity chạy trước |
| 8 | `postProcessing.dataTransform` | String | Không | `null` | `pyPostDataTransform` | DT chạy sau submit |
| 9 | `postProcessing.activity` | String | Không | `null` | `pyPostActivity` | Activity chạy sau |
| 10 | `postProcessing.validateRuleName` | String | Không | `null` | `pyValidateRule` | Validate rule chạy sau |
| 11 | `uiConfig.harnessName` | String | Có | `"Perform"` | `pyHarnessName` | Harness hiển thị |
| 12 | `uiConfig.sectionName` | String | Không | `null` | `pySectionName` | Section override (thay vì harness) |
| 13 | `localActions` | Array\<LocalAction\> | Không | `[]` | — | Danh sách local actions |
| 14 | `localActions[].openAs` | ENUM(`MODAL`, `INLINE`, `REPLACE`, `NEW_TAB`) | Có | `MODAL` | — | Cách mở local action |
| 15 | `validationConfig` | Object | Không | — | — | Cấu hình validation |
| 16 | `refreshConfig` | Object | Không | — | — | Cấu hình refresh sau submit |
| 17 | `securityConfig.privilege` | String | Không | `null` | `pyPrivilege` | Privilege yêu cầu |

#### O13-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs.

**Tab 1: General**
- `actionType` (Radio: Assignment / Connector / Local Action)
- `flowActionMode` (Dropdown)
- **Connector section:**
  - `connector.label` (Text input)
  - `connector.toStatus` (Text input + status picker)
  - `connector.isDefault` (Toggle)
- **UI Configuration section:**
  - `uiConfig.harnessName` (RuleReference picker — Harness)
  - `uiConfig.sectionName` (RuleReference picker — Section, optional override)
  - Toggles: Show Case Header, Show Stages Bar, Show Summary Panel, Show Utilities Panel
  - "Preview Form" button → mở preview trong modal

**Tab 2: Pre/Post Processing**
- **Pre-Processing (nền `#E3F2FD` xanh nhạt):**
  - Data Transform (RuleReference picker)
  - Activity (RuleReference picker)
  - Run Order (Radio: Data Transform First / Activity First)
- **Post-Processing (nền `#FFF3E0` cam nhạt):**
  - Data Transform (RuleReference picker)
  - Activity (RuleReference picker)
  - Validate Rule (RuleReference picker)
  - Run Order (Radio: Data Transform First / Activity First)
- **Visual flow diagram:** Pre → Form Display → Post (horizontal arrows)

**Tab 3: Local Actions**
- Bảng: Name, Label, Flow Action Ref (RuleReference picker), Button Style, Open As, Visibility Condition, Order
- "+ Add Local Action" button
- Drag-drop reorder
- Preview: hiển thị buttons như sẽ xuất hiện trên form

**Tab 4: Validation**
- `validateOnSubmit` (Toggle)
- `clientSideValidation` (Toggle)
- `serverSideValidation` (Toggle)
- Validate Rule (RuleReference picker)
- Validation Messages: bảng key-value (message template)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O13-C: Validation Rules

1. connector.label bắt buộc
2. uiConfig.harnessName hoặc uiConfig.sectionName phải có ít nhất 1
3. Harness/Section references phải tồn tại
4. Pre/Post Data Transform references phải tồn tại
5. Pre/Post Activity references phải tồn tại
6. Local Action flow action references phải tồn tại
7. Validate rule reference phải tồn tại
8. Privilege reference phải tồn tại (nếu set)


---

### O14: Rule-Obj-ServiceLevelAgreement — SLA (Production-Ready)

**Rule Type:** `Rule-Obj-ServiceLevelAgreement`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-ServiceLevelAgreement` (Records > Process > Service Level Agreement)
**React Component:** `<SLADesigner />`
**Route:** `/studio/rule/Rule-Obj-ServiceLevelAgreement/{id}`

#### O14-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-ServiceLevelAgreement",
  "description": "",
  "slaType": "ASSIGNMENT",
  "calculationMode": "INTERVAL",
  "goal": {
    "enabled": true,
    "interval": {
      "days": 0,
      "hours": 4,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "actions": [
      {
        "id": "goal-action-1",
        "actionType": "NOTIFY",
        "notificationTemplate": "SLAGoalWarning",
        "recipientType": "ASSIGNEE",
        "recipient": null,
        "escalateTo": null,
        "changePriority": null,
        "runActivity": null,
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "deadline": {
    "enabled": true,
    "interval": {
      "days": 1,
      "hours": 0,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "repeatEnabled": false,
    "repeatInterval": null,
    "repeatMaxCount": 3,
    "actions": [
      {
        "id": "deadline-action-1",
        "actionType": "ESCALATE",
        "notificationTemplate": "SLADeadlineEscalation",
        "recipientType": "MANAGER",
        "recipient": null,
        "escalateTo": "ManagerWorkbasket",
        "changePriority": "URGENT",
        "runActivity": null,
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "passedDeadline": {
    "enabled": true,
    "interval": {
      "days": 2,
      "hours": 0,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "actions": [
      {
        "id": "passed-action-1",
        "actionType": "RESOLVE",
        "notificationTemplate": "SLAPassedDeadline",
        "recipientType": "OWNER",
        "recipient": null,
        "escalateTo": null,
        "changePriority": null,
        "runActivity": "AutoResolveTimeout",
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "urgencyConfig": {
    "initialUrgency": 10,
    "goalUrgencyIncrement": 10,
    "deadlineUrgencyIncrement": 15,
    "passedDeadlineUrgencyIncrement": 20
  },
  "pxObjClass": "Rule-Obj-ServiceLevelAgreement"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `slaType` | ENUM(`ASSIGNMENT`, `CASE`, `STAGE`, `STEP`) | Có | `ASSIGNMENT` | `pySLAType` | Áp dụng cho đối tượng nào |
| 2 | `calculationMode` | ENUM(`INTERVAL`, `DATETIME_PROPERTY`) | Có | `INTERVAL` | `pyCalcMode` | Tính theo khoảng thời gian hay property |
| 3 | `goal.enabled` | Boolean | Có | `true` | — | Bật mốc Goal |
| 4 | `goal.interval` | Object{days,hours,minutes} | Có* | — | `pyGoalInterval` | Khoảng thời gian Goal |
| 5 | `goal.dateTimeProperty` | String | Có* | `null` | `pyGoalDateTime` | Property chứa thời điểm Goal |
| 6 | `goal.businessCalendar` | String | Không | `"DefaultCalendar"` | `pyCalendar` | Lịch làm việc |
| 7 | `goal.useBusinessDays` | Boolean | Có | `true` | — | Tính theo ngày làm việc |
| 8 | `goal.actions` | Array\<SLAAction\> | Không | `[]` | — | Hành động khi đạt Goal |
| 9 | `deadline.enabled` | Boolean | Có | `true` | — | Bật mốc Deadline |
| 10 | `deadline.interval` | Object{days,hours,minutes} | Có* | — | `pyDeadlineInterval` | Khoảng thời gian Deadline |
| 11 | `deadline.repeatEnabled` | Boolean | Có | `false` | — | Lặp lại deadline |
| 12 | `deadline.repeatInterval` | Object{days,hours,minutes} | Không | `null` | — | Khoảng lặp |
| 13 | `deadline.repeatMaxCount` | Integer | Không | `3` | — | Số lần lặp tối đa |
| 14 | `passedDeadline.enabled` | Boolean | Có | `true` | — | Bật mốc Passed Deadline |
| 15 | `passedDeadline.interval` | Object{days,hours,minutes} | Có* | — | `pyPassedInterval` | Khoảng thời gian Passed Deadline |
| 16 | `actions[].actionType` | ENUM(`NOTIFY`, `ESCALATE`, `REASSIGN`, `CHANGE_PRIORITY`, `RUN_ACTIVITY`, `RUN_DATA_TRANSFORM`, `RESOLVE`) | Có | — | — | Loại hành động |
| 17 | `urgencyConfig.initialUrgency` | Integer (0-100) | Có | `10` | `pyUrgencyInitial` | Urgency ban đầu |
| 18 | `urgencyConfig.goalUrgencyIncrement` | Integer | Có | `10` | — | Tăng urgency khi Goal |
| 19 | `urgencyConfig.deadlineUrgencyIncrement` | Integer | Có | `15` | — | Tăng urgency khi Deadline |

#### O14-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính là visual timeline editor.

**Tab 1: SLA Definition (giao diện chính — Visual Timeline)**

*Toolbar:*
- `slaType` (Dropdown: 📋 Assignment / 📁 Case / 🏷️ Stage / 👣 Step)
- `calculationMode` (Radio: ⏱️ Interval / 📅 DateTime Property)

*Visual Timeline (horizontal):*
- **Timeline bar (nền gradient: xanh → vàng → đỏ):**
  - Start marker (▶️, bên trái)
  - Goal marker (🟡, vị trí tỷ lệ): kéo để điều chỉnh
  - Deadline marker (🟠, vị trí tỷ lệ): kéo để điều chỉnh
  - Passed Deadline marker (🔴, vị trí tỷ lệ): kéo để điều chỉnh
  - Mỗi marker có tooltip hiển thị thời gian
- **Dưới timeline — 3 panels ngang:**
  - **Goal Panel (nền `#FFF9C4` vàng nhạt):**
    - Enable toggle
    - Interval inputs: Days (number), Hours (number), Minutes (number)
    - HOẶC DateTime Property (PropertyPicker) — khi calculationMode = DATETIME_PROPERTY
    - Business Calendar (RuleReference picker)
    - Use Business Days (toggle)
    - Actions list (expandable):
      - Mỗi action: Type (dropdown), Notification Template, Recipient Type, Escalate To, Change Priority
      - "+ Add Action" button
  - **Deadline Panel (nền `#FFE0B2` cam nhạt):**
    - Tương tự Goal Panel
    - Thêm: Repeat toggle, Repeat Interval, Max Repeat Count
  - **Passed Deadline Panel (nền `#FFCDD2` đỏ nhạt):**
    - Tương tự Goal Panel

**Tab 2: Urgency**
- `initialUrgency` (Slider 0-100 + number input)
- `goalUrgencyIncrement` (Number input)
- `deadlineUrgencyIncrement` (Number input)
- `passedDeadlineUrgencyIncrement` (Number input)
- **Visual urgency chart:** Bar chart hiển thị urgency tại mỗi mốc

**Tab 3: Calendar**
- Business Calendar picker (RuleReference)
- Preview: hiển thị working hours, holidays
- Override calendar per milestone (Goal/Deadline/Passed Deadline)

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O14-C: Validation Rules

1. Ít nhất 1 milestone phải enabled (Goal, Deadline, hoặc Passed Deadline)
2. Thứ tự thời gian: Goal < Deadline < Passed Deadline
3. INTERVAL mode: interval phải > 0
4. DATETIME_PROPERTY mode: dateTimeProperty phải tồn tại
5. Repeat interval phải > 0 nếu repeatEnabled = true
6. repeatMaxCount phải ≥ 1
7. Actions: actionType bắt buộc
8. Notification template references phải tồn tại
9. Urgency values phải trong khoảng 0-100
10. Business Calendar reference phải tồn tại


---

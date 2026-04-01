# Rule-HTML-Harness — Harness (Screen Container)

## Requirements

### Yêu Cầu A3: Nhóm 2 — User Interface / Constellation DX (2 Rule Types)

**User Story:** Là một UI Designer, tôi muốn định nghĩa giao diện người dùng bằng metadata, để tạo form và layout mà không cần viết code React thủ công.

> **Tham khảo Pega — Section Designer:**

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Section` — Cấu trúc Form/Layout với rootLayout chứa các children (Field, Group, Layout), mỗi Field có control type (TextInput, DatePicker, Dropdown...), propertyReference, label, required, readOnly, và validationRule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Harness` — Khung bao bọc màn hình View với type (PERFORM, REVIEW, CONFIRM, NEW), scripts, stylesheets, và content trỏ đến Section chính.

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

### Yêu Cầu G19: Rule-HTML-Harness — Harness

**Rule Type:** `Rule-HTML-Harness`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa container UI cho một màn hình hoàn chỉnh. Harness chứa các Sections và xác định layout tổng thể. Có 4 loại chính: PERFORM (form xử lý), REVIEW (xem chi tiết), CONFIRM (xác nhận), NEW (tạo mới).

> **Tham khảo Pega — Harness Instance List & Designer:**
![Harness Designer — Tab Design hiển thị layout editor với Section references](../../../screenshots/101-harness-designer-design-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `harnessType` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `CUSTOM`) | Có | Loại harness |
| `harnessLayout` | ENUM(`SINGLE_COLUMN`, `TWO_COLUMN`, `THREE_COLUMN_CONSTELLATION`, `TABBED`, `WIZARD`) | Có | Layout tổng thể |
| `sections` | Array\<HarnessSection\> | Có | Danh sách sections trong harness |
| `sections[].id` | String | Có | ID |
| `sections[].sectionRef` | String | Có | Reference đến Section rule |
| `sections[].region` | ENUM(`MAIN`, `LEFT_SUMMARY`, `RIGHT_UTILITIES`, `HEADER`, `FOOTER`, `TAB`) | Có | Vùng đặt section |
| `sections[].tabName` | String | Không | Tên tab (khi region = TAB) |
| `sections[].tabOrder` | Integer | Không | Thứ tự tab |
| `sections[].visibilityCondition` | String | Không | When rule cho visibility |
| `headerConfig` | Object | Không | Cấu hình header |
| `headerConfig.showCaseId` | Boolean | Không | Hiển thị Case ID |
| `headerConfig.showStatus` | Boolean | Không | Hiển thị status badge |
| `headerConfig.showStagePath` | Boolean | Không | Hiển thị stage chevron stepper |
| `headerConfig.customTitle` | String | Không | Tiêu đề tùy chỉnh |
| `actionButtons` | Array\<ActionButton\> | Không | Nút action (Submit, Cancel...) |
| `actionButtons[].label` | String | Có | Nhãn |
| `actionButtons[].action` | ENUM(`SUBMIT`, `CANCEL`, `SAVE_DRAFT`, `CUSTOM`) | Có | Loại action |
| `actionButtons[].style` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Có | Style |
| `actionButtons[].confirmMessage` | String | Không | Thông báo xác nhận |
| `actionButtons[].visibilityCondition` | String | Không | Điều kiện hiển thị |
| `utilitiesConfig` | Object | Không | Cấu hình panel utilities (phải) |
| `utilitiesConfig.showPulse` | Boolean | Không | Hiển thị Pulse/Comments |
| `utilitiesConfig.showAttachments` | Boolean | Không | Hiển thị Attachments |
| `utilitiesConfig.showHistory` | Boolean | Không | Hiển thị History |
| `utilitiesConfig.customTabs` | Array\<UtilityTab\> | Không | Tabs tùy chỉnh |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Layout** — Visual layout designer (giao diện chính)
- Tab 2: **Header** — Cấu hình header
- Tab 3: **Actions** — Cấu hình action buttons
- Tab 4: **Utilities** — Cấu hình panel phải
- Tab 5: **Preview** — Preview harness

**Layout Chi Tiết:**

**Tab Layout (giao diện chính):**
- **Layout selector** phía trên: Visual cards cho mỗi layout type (Single Column, Two Column, Three Column Constellation, Tabbed, Wizard)
- **Canvas** hiển thị layout đã chọn với các regions:
  - THREE_COLUMN_CONSTELLATION: Left Summary (25%) | Main (50%) | Right Utilities (25%)
  - Mỗi region là drop zone cho sections
  - Drag sections từ palette vào regions
  - Reorder sections trong region bằng drag-drop
- **Section Palette (Left Panel):**
  - Danh sách sections available (filter theo class)
  - Nút "+ Create New Section"
- **Section Properties (Right Panel):**
  - Khi select section: Section Ref (RuleReference), Region (Dropdown), Tab Name (nếu TAB), Visibility Condition (RuleReference)

**Tab Header:**
- `headerConfig.showCaseId` (Toggle), `headerConfig.showStatus` (Toggle), `headerConfig.showStagePath` (Toggle)
- `headerConfig.customTitle` (Text input)
- Preview header layout

**Tab Actions:**
- Bảng action buttons: Label, Action Type, Style (color preview), Confirm Message, Visibility Condition
- Nút "+ Add Button"
- Preview button bar

**Tab Utilities:**
- `utilitiesConfig.showPulse` (Toggle), `utilitiesConfig.showAttachments` (Toggle), `utilitiesConfig.showHistory` (Toggle)
- Custom tabs: Bảng — Tab Name, Section Ref, Icon

**Tab Preview:**
- Full preview harness với mock data
- Toggle: PERFORM / REVIEW / CONFIRM mode
- Responsive preview: Desktop / Tablet

**Validation Rules:**
- Phải có ít nhất 1 section trong MAIN region
- Section references phải tồn tại
- THREE_COLUMN_CONSTELLATION layout phải có sections trong cả 3 regions
- TABBED layout phải có ít nhất 2 sections với `tabName`
- Action buttons phải có ít nhất 1 PRIMARY button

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

## Design

# Rule-HTML-Harness — Harness (Screen Layout)

> Extracted from design.md §25 (G19). Module: `pega-ui`

## Rule Type
- `rule_type`: `Rule-HTML-Harness`
- `applies_to`: any class

## JSONB Content Schema

```java
public record HarnessContent(
    String harnessType, String harnessLayout, List<HarnessSection> sections,
    HeaderConfig headerConfig, List<ActionButton> actionButtons, UtilitiesConfig utilitiesConfig
) {}
// harnessType: PERFORM, REVIEW, CONFIRM, NEW, CUSTOM
// harnessLayout: SINGLE_COLUMN, TWO_COLUMN, THREE_COLUMN_CONSTELLATION, TABBED, WIZARD

public record HarnessSection(String id, String sectionRef, String region,
    String tabName, int tabOrder, String visibilityCondition) {}
// region: MAIN, LEFT_SUMMARY, RIGHT_UTILITIES, HEADER, FOOTER, TAB
```

## Harness Types

| Type | Usage |
|------|-------|
| PERFORM | Assignment processing form |
| REVIEW | Read-only case review |
| CONFIRM | Post-submission confirmation |
| NEW | Case creation form |
| CUSTOM | Custom layout |

## Constellation 3-Column Layout
- LEFT_SUMMARY: Case summary panel
- MAIN (center): Work area with form sections
- RIGHT_UTILITIES: Pulse, Attachments, History tabs

## Designer Screen
- Layout selector (1/2/3 column, tabbed, wizard)
- Section placement by region (drag-drop)
- Header config editor
- Action button bar editor
- Utilities panel config


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Section** | Region content — Sections placed in MAIN/LEFT/RIGHT/HEADER/FOOTER |
| **FlowAction** | Action buttons rendered from flow context |

### Inbound
| Caller | When |
|--------|------|
| **CaseType** | Default view for Perform/Review/New/Confirm |
| **Assignment** | Perform harness for case worker UI |

### Harness Types
- PERFORM: editable form for assignment work
- REVIEW: read-only view for case review
- CONFIRM: confirmation after action
- NEW: initial form for case creation

### Layout Types
- THREE_COLUMN_CONSTELLATION: Summary | Work Area | Utilities (Pega standard)
- TWO_COLUMN: Left | Right
- TABBED: Tab-based sections
- WIZARD: Step-by-step sequential

### E2E Coverage
- `features/cross-rule/ui-data-binding.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-html-harness-cross-rule.feature`

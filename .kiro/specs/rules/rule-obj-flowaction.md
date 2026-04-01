# Rule-Obj-FlowAction — Flow Action

## Requirements

### Yêu Cầu A2: Nhóm 1 — Process & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa luồng xử lý nghiệp vụ bằng các Rule về Process, để tự động hóa quy trình từ đầu đến cuối.

> **Tham khảo Pega — Flow Designer Canvas:**

> **Tham khảo Pega — Activity Designer:**

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Flow` — Sơ đồ luồng BPMN với các Shape (Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait) và Connector, lưu trữ tọa độ canvas để hiển thị trực quan trên Flow Designer.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-FlowAction` — Hành động trong Assignment, bao gồm Section hiển thị, pre/post processing (Data Transform, Activity), và danh sách Action Buttons (Submit, Reject, Save).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Activity` — Mã xử lý tuần tự với danh sách Steps, mỗi Step gọi một method (Property-Set, Obj-Save, Connect-REST...) với tham số, điều kiện When Rule, và Jump Condition khi có exception.

---

### Yêu Cầu D5: Bước 5 — Cấu Hình Steps và Assignments

**User Story:** Là một Business Analyst, tôi muốn cấu hình chi tiết cho mỗi Step trong Process, để xác định ai làm gì và hiển thị form nào.

> **Tham khảo Pega — Flow Action Instance List & Designer:**
![Flow Action Designer — Phần trên hiển thị: Rule name, Applies To, Section reference, pre-processing configuration](../../../screenshots/77-flow-action-designer-top.png)
![Flow Action Designer — Phần dưới hiển thị cấu hình Action Buttons và post-processing](../../../screenshots/78-flow-action-designer-bottom.png)

#### Tiêu Chí Chấp Nhận

1. WHEN cấu hình Assignment Shape, THE Flow_Designer SHALL yêu cầu: FlowAction (tham chiếu đến Rule-Obj-FlowAction), Router (Worklist hoặc Workbasket), và SLA (tùy chọn).
2. THE BPM_Platform SHALL hỗ trợ 4 loại Router: ToWorklist (gán cho cá nhân), ToWorkbasket (gán cho nhóm), ToSkilledGroup (gán theo kỹ năng), và RoundRobin (phân đều).
3. WHEN cấu hình FlowAction, THE BPM_Platform SHALL yêu cầu: Section hiển thị (UI form), pre-processing Data Transform, post-processing Data Transform/Activity, và Action Buttons.
4. THE BPM_Platform SHALL hỗ trợ cấu hình Step types: Collect Information (form nhập liệu), Approval (form phê duyệt với Approve/Reject), Send Notification (gửi email/SMS), Automation (chạy Activity tự động), Create Child Case (tạo Case con).

---

### Yêu Cầu G6: Rule-Obj-FlowAction — Flow Action

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa hành động mà người dùng thực hiện tại một Assignment shape trong Flow. FlowAction gắn kết UI form (Harness/Section) với logic xử lý (pre/post processing).

> **Tham khảo Pega — Flow Action Instance List & Designer:**
![Flow Action Designer — Hiển thị: Action Type, Harness reference, Pre/Post Processing steps](../../../screenshots/77-flow-action-designer-detail.png)
![Flow Action Designer — Phần dưới: Connector Buttons, Post-Processing configuration](../../../screenshots/78-flow-action-designer-bottom.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `actionType` | ENUM(`LOCAL`, `FLOW`, `CONNECTOR`) | Có | Loại action |
| `description` | String | Không | Mô tả |
| `harness` | String | Không | Harness rule hiển thị form (RuleReference) |
| `preProcessing` | Array\<ProcessingStep\> | Không | Các bước xử lý trước khi hiển thị form |
| `preProcessing[].type` | ENUM(`DATA_TRANSFORM`, `ACTIVITY`, `SET_PROPERTY`) | Có | Loại processing |
| `preProcessing[].ruleName` | String | Có | Tên rule thực thi |
| `postProcessing` | Array\<ProcessingStep\> | Không | Các bước xử lý sau khi submit form |
| `postProcessing[].type` | ENUM(`DATA_TRANSFORM`, `ACTIVITY`, `SET_PROPERTY`, `VALIDATE`) | Có | Loại processing |
| `postProcessing[].ruleName` | String | Có | Tên rule thực thi |
| `validateRule` | String | Không | Validate rule chạy trước khi submit |
| `refreshConditions` | Array\<RefreshCondition\> | Không | Điều kiện refresh form |
| `refreshConditions[].property` | String | Có | Property trigger refresh |
| `refreshConditions[].whenRule` | String | Không | When rule kiểm tra |
| `connectorButtons` | Array\<ConnectorButton\> | Có | Danh sách nút action |
| `connectorButtons[].label` | String | Có | Nhãn nút (VD: "Submit", "Approve", "Reject") |
| `connectorButtons[].connectorName` | String | Có | Tên connector trong Flow |
| `connectorButtons[].style` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Có | Style nút |
| `connectorButtons[].confirmMessage` | String | Không | Thông báo xác nhận trước khi thực thi |
| `connectorButtons[].postAction` | Array\<ProcessingStep\> | Không | Processing riêng cho nút này |
| `enableSaveForLater` | Boolean | Có | Cho phép lưu nháp |
| `enableAttachments` | Boolean | Có | Cho phép đính kèm file |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **General** — Action type, harness, description
- Tab 2: **Pre/Post Processing** — Logic trước/sau form
- Tab 3: **Connector Buttons** — Cấu hình nút action
- Tab 4: **Refresh** — Điều kiện refresh form
- Tab 5: **Options** — Save for later, attachments, validation

**Layout Chi Tiết:**

**Tab General:**
- Section "Action Identity": `actionType` (Radio), `description` (TextArea)
- Section "Form": `harness` (RuleReference picker — filter Harness rules)
- Preview link mở Harness Designer trong tab mới

**Tab Pre/Post Processing:**
- Split layout: Bên trái "Pre-Processing", bên phải "Post-Processing"
- Mỗi bên là bảng ordered: Step #, Type (Dropdown), Rule Name (RuleReference)
- Nút "+ Add Step" cho mỗi bên
- Drag-drop reorder
- `validateRule` (RuleReference) ở cuối Post-Processing section

**Tab Connector Buttons:**
- Bảng: Label, Connector Name, Style (Dropdown với color preview), Confirm Message
- Nút "+ Add Button"
- Preview panel bên phải hiển thị mock-up button bar
- Mỗi button có expandable section cho `postAction` steps

**Tab Refresh:**
- Bảng: Property (PropertyPicker), When Rule (RuleReference), Action (Dropdown: Refresh Section / Refresh Page / Run Data Transform)
- Nút "+ Add Refresh Condition"

**Tab Options:**
- `enableSaveForLater` (Toggle)
- `enableAttachments` (Toggle)
- Section "Validation": `validateRule` (RuleReference picker)

**Validation Rules:**
- Phải có ít nhất 1 connector button
- `harness` phải reference Harness rule tồn tại
- `connectorButtons[].connectorName` phải match với connector names trong Flow cha
- Pre/Post processing rule references phải tồn tại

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

## Design

# Rule-Obj-FlowAction — Flow Action Processing

> Extracted from design.md §22. Module: `pega-workflow`

## Rule Type
- `rule_type`: `Rule-Obj-FlowAction`
- `applies_to`: `Work-*` classes

## JSONB Content Schema

```java
public record FlowActionDefinition(
    String actionType,           // LOCAL, FLOW, CONNECTOR
    String harness,              // Harness rule reference
    List<ProcessingStep> preProcessing,
    List<ProcessingStep> postProcessing,
    String validateRule,
    List<ConnectorButton> connectorButtons,
    List<RefreshCondition> refreshConditions,
    boolean enableSaveForLater,
    boolean enableAttachments
) {}

public record ProcessingStep(String type, String ruleName) {}
// type: DATA_TRANSFORM, ACTIVITY, SET_PROPERTY, VALIDATE

public record ConnectorButton(
    String label, String connectorName, String style,
    String confirmMessage, List<ProcessingStep> postAction
) {}
// style: PRIMARY, SECONDARY, DANGER, LINK

public record RefreshCondition(String property, String whenRule, String action) {}
// action: REFRESH_SECTION, REFRESH_PAGE, RUN_DATA_TRANSFORM
```

## Designer Screen
- Action type selector (LOCAL/FLOW/CONNECTOR)
- Pre/Post processing step list (drag-drop ordering)
- Connector button editor
- Refresh condition builder
- Harness reference picker


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism | Data Flow |
|--------|-----------|-----------|
| **DataTransform** | Pre/post processing list | Pre: runs before flow advance. Post: runs after. |
| **Activity** | Pre/post processing list | Same as DT but for complex logic. |
| **Section** | View reference (harnessId) | Defines which form displays for the assignment. |
| **Validation Rule** | validateForm=true | Validates form data before allowing submit. |

### Inbound
| Caller | When |
|--------|------|
| **Flow** (AssignmentShape) | flowActionId references this FlowAction. Defines user interaction. |

### Action Types
- CONNECTOR: advance flow via matching connector label
- LOCAL: execute without advancing flow (Save Draft, Add Note)

### Error Handling
- Pre-processing fails → flow does NOT advance, error shown to user
- Post-processing fails → flow already advanced, error logged
- Validation fails → form not submitted, field errors displayed

### E2E Coverage
- `features/cross-rule/flow-orchestration.feature`
- `features/cross-rule/ui-data-binding.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-flowaction-cross-rule.feature`

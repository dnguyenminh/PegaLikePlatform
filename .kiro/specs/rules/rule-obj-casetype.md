# Rule-Obj-CaseType — Case Type & Lifecycle

## Requirements

### Yêu Cầu A14: Nhóm 13 — Core Case Management (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa cấu trúc vòng đời Case và SLA bằng metadata, để quản lý quy trình xử lý công việc từ đầu đến cuối.

> **Tham khảo Pega — Case Type Instance List & Workflow Designer:**
![Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages pipeline, Processes, và Steps](../../../screenshots/03-case-type-workflow-designer.png)

> **Tham khảo Pega — SLA Instance List & Designer:**
![SLA Designer — Rule "pyCaseTypeDefault" hiển thị: Goal (days/hours + action), Deadline (days/hours + action + urgency increase), Passed Deadline (repeats, interval, action, urgency increase). Ba mức escalation: Goal → Deadline → Passed Deadline](../../../screenshots/37-sla-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-CaseType` — Cấu trúc vòng đời Case với name, stages (id, name, processes list với flowRule reference), và caseStatusMap. Mỗi Stage chứa Processes, mỗi Process tham chiếu đến một Flow Rule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-SLADefinition` — Khung thỏa thuận dịch vụ với appliesTo, goal (days, hours, action), deadline (days, hours, action, urgencyIncrease), và passedDeadline (repeats, hoursInterval, action, urgencyIncrease).

---

### Yêu Cầu C1: Case Type Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Case Type trực quan với 4 tab (Workflow, Data Model, Views, Settings), để định nghĩa vòng đời Case hoàn chỉnh mà không cần viết code.

> **Tham khảo Pega — Case Type Designer Settings Tab:**

#### Tiêu Chí Chấp Nhận

1. THE Case_Type_Designer SHALL hiển thị Header với tên Case Type, Icon, Version, nút "Save", "Run", và "Actions" dropdown.
2. THE Case_Type_Designer SHALL có 4 Navigation Tabs: Workflow, Data Model, Views, Settings.
3. WHEN tab Workflow được chọn, THE Case_Type_Designer SHALL hiển thị Life Cycle Canvas dạng Kanban ngang với các Stage là cột lớn, bên trong chứa Processes (xếp dọc), bên trong Process chứa Steps (card nhỏ với icon loại hành động).
4. WHEN người dùng click vào Stage/Process/Step, THE Case_Type_Designer SHALL mở Context Panel (Right Side Drawer) để cấu hình chi tiết: Routing, SLA, Validation, View.
5. THE Case_Type_Designer SHALL có nút "+ Add Stage" ở cuối bên phải canvas và nút "+ Add Process" ở cuối mỗi Stage.
5a. THE Case_Type_Designer SHALL **KHÔNG** có chức năng thêm Step trực tiếp trên Workflow canvas. Việc thêm/xóa/sắp xếp Steps chỉ được thực hiện trong Flow Designer (C2). **(Ref: KB #5642 — Adding Steps to Processes, KB #5848 — Step types)**
5b. WHEN người dùng click vào tên Process trên Workflow canvas, THE Case_Type_Designer SHALL navigate sang Flow Designer (C2) để mở Process đó, cho phép thêm Steps với dropdown menu gồm 6 loại: Collect information, Approve/Reject, Multi-step Form, More > Processes (subprocess), More > User action, More > Automations. **(Ref: KB #5642)**
5c. WHEN người dùng click vào một Step card trên Workflow canvas, THE Case_Type_Designer SHALL mở Context Panel (read-only summary) hiển thị Step type, Routing, View, SLA — nhưng KHÔNG cho phép thêm/xóa Step từ đây.
5d. THE Case_Type_Designer Workflow canvas SHALL hiển thị Steps trong mỗi Process dưới dạng read-only overview cards với icon phân loại (📋 Collect Info, ✅ Approve/Reject, 📧 Send Email, ⚙️ Automation, 🔄 Sub-process, 👤 User Action).
6. WHEN tab Data Model được chọn, THE Case_Type_Designer SHALL hiển thị bảng danh sách Properties (Field Name, Type, ID, Options) với nút "+ Add Field".
7. WHEN tab Views được chọn, THE Case_Type_Designer SHALL hiển thị Form Builder kéo thả để cấu hình field nào hiển thị ở Step nào (Read-only, Required, Optional).
8. WHEN tab Settings được chọn, THE Case_Type_Designer SHALL hiển thị cấu hình General, SLA tổng, Security/Audit, Locking, và Routing mặc định.
9. THE Case_Type_Designer SHALL lưu toàn bộ cấu hình thành JSON payload tương thích với `Rule-Obj-CaseType` schema.

---

### Yêu Cầu D3: Bước 3 — Tạo Case Type với Stages

**User Story:** Là một Business Analyst, tôi muốn tạo Case Type với các Stage đại diện cho giai đoạn chính của quy trình, để mô hình hóa vòng đời công việc.

> **Tham khảo Pega — Case Type Designer Workflow:**
![Case Type Designer — Data Model tab hiển thị danh sách Properties (Field Name, Type, ID, Options)](../../../screenshots/04-case-type-data-model-tab.png)

#### Tiêu Chí Chấp Nhận

1. WHEN tạo Case Type mới, THE Case_Type_Designer SHALL yêu cầu: name (ví dụ: `Work-Loan`), display name, icon, và ít nhất 2 Stages.
2. THE Case_Type_Designer SHALL hỗ trợ **4 loại Stage** (theo Pega '25, doc #5661):
   - **Create Stage** — Stage đặc biệt đầu tiên, thu thập dữ liệu ban đầu trước khi Case chính thức bắt đầu. Không tính vào Primary path. Pega '25 tự động tạo Create Stage cho mọi Case Type mới.
   - **Primary Stages** — Các giai đoạn chính trong vòng đời Case, xử lý tuần tự. Best practices: dùng tên danh từ (không dùng động từ), nên có 4-7 Primary Stages.
   - **Alternate Stages** — Các giai đoạn ngoại lệ (VD: "Escalation", "On Hold", "Approval Rejection"). Case có thể chuyển từ Primary sang Alternate và quay lại Primary path.
   - **Resolution Stages** — Giai đoạn kết thúc Case. Mỗi Case Type phải có ít nhất 1 Resolution Stage. Thường là Primary Stage cuối cùng, nhưng cũng có thể nằm trong Alternate Stages.
3. THE Case_Type_Designer SHALL hỗ trợ 3 loại Stage Transition: AutoAdvance (tự động chuyển khi tất cả Process hoàn thành), ManualAdvance (yêu cầu người dùng xác nhận), ConditionalAdvance (chuyển khi điều kiện When Rule thỏa mãn).
4. WHEN Stage được tạo, THE Case_Type_Designer SHALL tự động tạo status mapping: Create Stage → `New`, Primary Stages đầu → `Open`, Primary Stages giữa → `Open` hoặc `Pending-{StageName}`, Resolution Stage → `Resolved-Completed`.
5. THE Case_Type_Designer SHALL hỗ trợ cấu hình Resolution Stage với nhiều outcomes: `Resolved-Completed`, `Resolved-Rejected`, `Resolved-Withdrawn`, và custom resolution statuses.
6. THE Case_Type_Designer SHALL validate rằng Case Type có ít nhất một `startingProcess` hợp lệ.
7. THE Case_Type_Designer SHALL hỗ trợ **Alternate Stage re-entry**: khi Case rời Alternate Stage, có thể quay lại Primary Stage trước đó hoặc chuyển đến Primary Stage tiếp theo.
8. THE Case_Type_Designer SHALL hỗ trợ **Stage entrance criteria**: điều kiện (When Rule) phải thỏa mãn trước khi Case được phép vào Stage.
9. THE Case_Type_Designer SHALL hỗ trợ **Stage skip conditions**: điều kiện để tự động bỏ qua Stage (VD: bỏ qua "Thẩm định" nếu loan amount < threshold).

> **Best Practices từ Pega '25 (doc #5661):**
> - Đặt tên Stage bằng danh từ (VD: "Submission", "Review", "Approval") thay vì động từ
> - Nên có 4-7 Primary Stages cho mỗi Case Type
> - Mỗi Case Type nên có ít nhất 1 Resolution Stage
> - Resolution Stages nên dùng tên mô tả kết quả (VD: "Completed", "Rejected")

---

### Yêu Cầu D4: Bước 4 — Thiết Kế Processes (Flows) Cho Mỗi Stage

**User Story:** Là một Business Analyst, tôi muốn thiết kế Flow cho mỗi Stage, để định nghĩa trình tự xử lý chi tiết bên trong giai đoạn.

#### Tiêu Chí Chấp Nhận

1. WHEN tạo Process cho một Stage, THE Flow_Designer SHALL mở canvas BPMN với Start Shape đã được đặt sẵn.
2. THE Flow_Designer SHALL hướng dẫn pattern cơ bản: Start → Assignment (thu thập thông tin) → Decision (phê duyệt?) → End (Approved) hoặc Assignment (bổ sung thông tin).
3. THE Flow_Designer SHALL validate rằng mỗi Flow có đúng 1 Start Shape và ít nhất 1 End Shape.
4. THE Flow_Designer SHALL validate rằng tất cả Shape đều có ít nhất 1 Connector đầu vào (trừ Start) và 1 Connector đầu ra (trừ End).
5. WHEN Flow được lưu, THE BPM_Platform SHALL tự động validate tính liên thông của đồ thị (không có Shape bị cô lập).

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

### Yêu Cầu G4: Rule-Obj-CaseType — Định Nghĩa Case Type

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa blueprint cho một loại Case — bao gồm Stages, Processes, Steps, SLA, Routing. Đây là rule quan trọng nhất trong Case Management, tương đương Case Type Designer trong Pega.

> **Tham khảo Pega — Case Type Instance List & Workflow Designer:**
![Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages pipeline, Processes, và Steps](../../../screenshots/03-case-type-workflow-designer.png)
![Case Type Data Model Tab — Tab Data Model quản lý properties của Case](../../../screenshots/04-case-type-data-model-tab.png)
![Case Type Settings Tab — Tab Settings cấu hình SLA, Urgency, Security](../../../screenshots/06-case-type-settings-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `caseClass` | String | Có | Class áp dụng (VD: `Work-FE-Loan-Application`) |
| `description` | String | Không | Mô tả case type |
| `idPrefix` | String | Có | Prefix cho Case ID (VD: `C-`, `LOAN-`) |
| `idSequenceName` | String | Có | Tên sequence PostgreSQL cho auto-increment |
| `stages` | Array\<Stage\> | Có | Danh sách stages (vòng đời) |
| `stages[].id` | String | Có | ID duy nhất của stage |
| `stages[].name` | String | Có | Tên stage (VD: "Tiếp nhận", "Thẩm định") |
| `stages[].order` | Integer | Có | Thứ tự |
| `stages[].transitionType` | ENUM(`AUTO`, `MANUAL`, `CONDITIONAL`) | Có | Kiểu chuyển stage |
| `stages[].transitionCondition` | String | Không | When rule cho CONDITIONAL transition |
| `stages[].processes` | Array\<Process\> | Có | Danh sách processes trong stage |
| `stages[].processes[].id` | String | Có | ID process |
| `stages[].processes[].name` | String | Có | Tên process |
| `stages[].processes[].flowRule` | String | Không | Reference đến Flow rule |
| `stages[].processes[].executionMode` | ENUM(`SEQUENTIAL`, `PARALLEL`) | Có | Chế độ thực thi |
| `stages[].processes[].steps` | Array\<Step\> | Có | Danh sách steps |
| `stages[].processes[].steps[].id` | String | Có | ID step |
| `stages[].processes[].steps[].name` | String | Có | Tên step |
| `stages[].processes[].steps[].type` | ENUM(`COLLECT_INFO`, `APPROVAL`, `AUTOMATION`, `SEND_NOTIFICATION`, `SUB_PROCESS`, `CUSTOM`) | Có | Loại step |
| `stages[].processes[].steps[].flowActionRule` | String | Không | Reference đến FlowAction |
| `stages[].processes[].steps[].assignTo` | Object | Không | Routing configuration |
| `stages[].processes[].steps[].assignTo.type` | ENUM(`WORKLIST`, `WORKBASKET`, `SKILL_BASED`, `ROUND_ROBIN`, `LEAST_BUSY`) | Có | Kiểu routing |
| `stages[].processes[].steps[].assignTo.target` | String | Có | Operator ID hoặc Workbasket name |
| `stages[].processes[].steps[].sla` | Object | Không | SLA cho step |
| `stages[].processes[].steps[].sla.goalMinutes` | Integer | Không | Mục tiêu (phút) |
| `stages[].processes[].steps[].sla.deadlineMinutes` | Integer | Không | Hạn chót (phút) |
| `stages[].processes[].steps[].sla.passedDeadlineMinutes` | Integer | Không | Quá hạn (phút) |
| `stages[].processes[].steps[].sla.escalationAction` | String | Không | Action khi escalate |
| `stages[].processes[].steps[].viewHarness` | String | Không | Harness hiển thị cho step |
| `startingProcess` | String | Có | Process ID khởi đầu |
| `defaultSLA` | Object | Không | SLA mặc định cho toàn case |
| `defaultSLA.goalMinutes` | Integer | Không | Mục tiêu tổng |
| `defaultSLA.deadlineMinutes` | Integer | Không | Hạn chót tổng |
| `urgencyInitial` | Integer | Có | Urgency ban đầu (1-100) |
| `urgencyIncrement` | Object | Không | Tăng urgency theo thời gian |
| `allowCoverCase` | Boolean | Có | Cho phép tạo parent case (Cover) |
| `allowSubCase` | Boolean | Có | Cho phép tạo sub-case |
| `subCaseTypes` | Array\<String\> | Không | Danh sách case types cho phép làm sub-case |
| `dataModel` | Array\<PropertyDef\> | Không | Danh sách properties riêng của case type |
| `views` | Array\<ViewDef\> | Không | Danh sách views/harnesses |
| `correspondences` | Array\<String\> | Không | Email templates liên kết |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Workflow** — Visual designer cho Stages/Processes/Steps (giao diện chính)
- Tab 2: **Data Model** — Quản lý properties của case
- Tab 3: **Views** — Quản lý UI forms
- Tab 4: **Settings** — SLA, Urgency, Security, General config

**Layout Chi Tiết:**

**Tab Workflow (Giao diện chính — Life Cycle Designer):**
- **Canvas area** chiếm toàn bộ chiều rộng, cuộn ngang
- **Stages** hiển thị dạng cột Kanban ngang, mỗi stage là một card lớn:
  - Header: Tên stage, icon loại transition (Auto ⚡ / Manual 👤 / Conditional ❓), menu context (⋮)
  - Body: Danh sách Processes xếp dọc
- **Processes** trong mỗi stage:
  - Header: Tên process, badge execution mode (Sequential / Parallel)
  - Body: Danh sách Steps xếp dọc
- **Steps** trong mỗi process:
  - Card nhỏ với icon loại step (📝 Collect Info, ✅ Approval, ⚙️ Automation, 📧 Notification)
  - Tên step, badge SLA (nếu có)
- Nút "+ Add Stage" ở cuối cùng bên phải
- Nút "+ Add Process" ở cuối mỗi stage
- Nút "+ Add Step" ở cuối mỗi process
- **Context Panel (Right Drawer):** Khi click vào Stage/Process/Step, panel bên phải trượt ra hiển thị:
  - Cho Stage: Name, Transition Type, Transition Condition (When rule picker)
  - Cho Process: Name, Flow Rule (RuleReference), Execution Mode
  - Cho Step: Name, Type, FlowAction (RuleReference), Routing config, SLA config, View Harness (RuleReference)

**Tab Data Model:**
- Bảng properties: Field Name, Type, Mode, Required, Description
- Nút "+ Add Field" mở modal Property Creator
- Hỗ trợ import properties từ class khác
- Filter theo type, search by name

**Tab Views:**
- Danh sách views/harnesses dạng card grid
- Mỗi card: Tên view, loại (Create/Perform/Review/Confirm), thumbnail preview
- Nút "+ Create View" mở Section Designer
- Drag-drop fields vào form layout

**Tab Settings:**
- Section "General": `idPrefix` (Text), `description` (TextArea), `urgencyInitial` (Slider 1-100)
- Section "SLA": `defaultSLA.goalMinutes` (Number), `defaultSLA.deadlineMinutes` (Number), urgency increment config
- Section "Sub-Cases": `allowCoverCase` (Toggle), `allowSubCase` (Toggle), `subCaseTypes` (Multi-select RuleReference)
- Section "Correspondences": Multi-select email template references

**Validation Rules:**
- Phải có ít nhất 1 stage
- Mỗi stage phải có ít nhất 1 process
- `startingProcess` phải reference một process ID tồn tại trong stages
- `idPrefix` phải unique trong tenant
- `caseClass` phải thuộc nhóm Work-
- SLA `deadlineMinutes` > `goalMinutes` (nếu cả hai được set)

---

### O3: Rule-Obj-CaseType — Định Nghĩa Case Type (Production-Ready)

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Case Management
**Pega Equivalent:** `Rule-Obj-CaseType` (App Studio > Case Types)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-CaseType/{id}`
**React Component:** `<CaseTypeDesigner />`
**Route:** `/studio/rule/Rule-Obj-CaseType/{id}`

#### O3-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-CaseType",
  "caseClass": "Work-FE-Loan-Application",
  "description": "",
  "idPrefix": "C-",
  "idSequenceName": "seq_case_loan",
  "idFormat": "{prefix}{sequence}",
  "stages": [
    {
      "id": "stage-1",
      "name": "Tiếp Nhận",
      "order": 1,
      "transitionType": "AUTO",
      "transitionCondition": null,
      "transitionWhenRule": null,
      "entryAction": null,
      "exitAction": null,
      "processes": [
        {
          "id": "proc-1",
          "name": "Thu Thập Thông Tin",
          "flowRule": "CollectInfoFlow",
          "executionMode": "SEQUENTIAL",
          "steps": [
            {
              "id": "step-1",
              "name": "Nhập Thông Tin Khách Hàng",
              "type": "COLLECT_INFO",
              "flowActionRule": "EnterCustomerInfo",
              "assignTo": {
                "type": "WORKLIST",
                "target": "CurrentUser",
                "fallbackTarget": null,
                "skillRequired": null,
                "minimumSkillRating": null
              },
              "sla": {
                "goalMinutes": 60,
                "deadlineMinutes": 240,
                "passedDeadlineMinutes": 480,
                "goalAction": null,
                "deadlineAction": "EscalateToManager",
                "passedDeadlineAction": "AutoReject",
                "urgencyIncrementGoal": 5,
                "urgencyIncrementDeadline": 10,
                "urgencyIncrementPassed": 20
              },
              "viewHarness": "PerformHarness",
              "viewSection": "CustomerInfoSection",
              "preDataTransform": "PreLoadCustomerData",
              "postDataTransform": null,
              "validateRule": "ValidateCustomerInfo",
              "optional": false,
              "canSkip": false
            }
          ]
        }
      ]
    }
  ],
  "startingProcess": "proc-1",
  "alternateStages": [
    {
      "id": "alt-resolved",
      "name": "Resolved",
      "type": "RESOLUTION",
      "statuses": ["Resolved-Completed", "Resolved-Rejected", "Resolved-Withdrawn"]
    }
  ],
  "defaultSLA": {
    "goalDays": 3,
    "goalHours": 0,
    "deadlineDays": 5,
    "deadlineHours": 0,
    "passedDeadlineDays": 7,
    "passedDeadlineHours": 0,
    "goalAction": null,
    "deadlineAction": "NotifyManager",
    "passedDeadlineAction": "AutoEscalate"
  },
  "urgencyInitial": 10,
  "urgencyIncrement": {
    "onGoal": 5,
    "onDeadline": 10,
    "onPassedDeadline": 20
  },
  "allowCoverCase": false,
  "allowSubCase": true,
  "subCaseTypes": [],
  "dataModel": [],
  "views": [],
  "correspondences": [],
  "caseStatusMap": {
    "New": { "label": "Mới", "category": "NEW", "color": "#2196F3" },
    "Open": { "label": "Đang xử lý", "category": "OPEN", "color": "#4CAF50" },
    "Pending-Approval": { "label": "Chờ duyệt", "category": "PENDING", "color": "#FF9800" },
    "Resolved-Completed": { "label": "Hoàn thành", "category": "RESOLVED", "color": "#9E9E9E" },
    "Resolved-Rejected": { "label": "Từ chối", "category": "RESOLVED", "color": "#F44336" }
  },
  "locking": {
    "enabled": true,
    "lockTimeout": 1800,
    "allowTakeover": true,
    "takeoverRoles": ["Manager"]
  },
  "audit": {
    "enabled": true,
    "trackPropertyChanges": true,
    "trackStatusChanges": true,
    "trackAssignmentChanges": true
  },
  "notifications": {
    "onCreated": null,
    "onResolved": null,
    "onSLAGoal": null,
    "onSLADeadline": null,
    "onAssigned": null
  },
  "pxObjClass": "Rule-Obj-CaseType"
}
```

#### O3-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs. Giao diện chính là Workflow tab — Life Cycle Designer dạng Kanban ngang (tham khảo Pega App Studio Case Type Designer).

**Tab 1: Workflow (Giao diện chính — Life Cycle Designer)**

*Header Section:*
- Tiêu đề Case Type (VD: "Personal Loan Application"), icon, version badge
- Action buttons: "Save" (primary), "Run" (secondary — tạo test case), "Actions ▾" (dropdown: Check In, Copy, Delete)
- Navigation tabs: **Workflow** | Data Model | Views | Settings

*Canvas Area (chiếm 75% chiều rộng khi Context Panel đóng, 50% khi mở):*
- Cuộn ngang, nền grid nhẹ (#F5F5F5)
- **Stages** — cột Kanban ngang, min-width 280px, max-width 400px:
  - Header: Tên stage (editable inline), icon transition type (⚡ Auto, 👤 Manual, ❓ Conditional), menu ⋮ (Rename, Delete, Move Left, Move Right, Configure Transition)
  - Body: Danh sách Processes xếp dọc
  - Footer: Nút "+ Add process" (ghost button)
  - Drag handle ở header để reorder stages
  - Border-left color theo stage status: 🔵 Active, ⬜ Future, ✅ Completed
- **Processes** trong mỗi stage:
  - Header: Tên process (editable), badge mode (🔀 Sequential / ⫿ Parallel), menu ⋮
  - Body: Danh sách Steps xếp dọc
  - Footer: Nút "+ Add step" (ghost button)
- **Steps** trong mỗi process:
  - Card 48px height: Icon loại (📝 COLLECT_INFO, ✅ APPROVAL, ⚙️ AUTOMATION, 📧 SEND_NOTIFICATION, 🔄 SUB_PROCESS, 🛠️ CUSTOM), Tên step, SLA badge (⏱ 1h/4h nếu có)
  - Click → mở Context Panel bên phải
  - Drag-drop reorder steps
  - Hover: hiển thị nút Delete (X) và Edit (✏️)
- **Alternate Stages** (Resolution) — hiển thị ở cuối cùng bên phải, nền xám:
  - "Resolved" stage với danh sách resolution statuses
- Nút "+ Add stage" ở cuối cùng bên phải (sau alternate stages)

*Context Panel (Right Drawer — 350px width, slide-in animation):*
- Khi click Stage:
  - `name` (Text input), `transitionType` (Radio: Auto/Manual/Conditional)
  - Nếu CONDITIONAL: `transitionWhenRule` (RuleReference picker → When Rules)
  - `entryAction` (RuleReference picker → Activities/Data Transforms)
  - `exitAction` (RuleReference picker → Activities/Data Transforms)
- Khi click Process:
  - `name` (Text input), `flowRule` (RuleReference picker → Flows)
  - `executionMode` (Radio: Sequential / Parallel)
- Khi click Step:
  - `name` (Text input), `type` (Dropdown: COLLECT_INFO, APPROVAL, AUTOMATION, SEND_NOTIFICATION, SUB_PROCESS, CUSTOM)
  - Section "Form": `flowActionRule` (RuleReference → FlowActions), `viewHarness` (RuleReference → Harnesses), `viewSection` (RuleReference → Sections)
  - Section "Routing": `assignTo.type` (Dropdown), `assignTo.target` (dynamic picker)
  - Section "SLA": `sla.goalMinutes` (Number), `sla.deadlineMinutes` (Number), `sla.passedDeadlineMinutes` (Number), escalation actions (RuleReference pickers)
  - Section "Data": `preDataTransform` (RuleReference), `postDataTransform` (RuleReference), `validateRule` (RuleReference)
  - Section "Options": `optional` (Toggle), `canSkip` (Toggle)

**Tab 2: Data Model**
- Toolbar: Search, Filter (Type, Required), "+ Add Field" (primary), "Import from Class" (secondary)
- Bảng DataGrid:
  - Cột: Field Name (link), Type (badge), Mode, Required (✓/✗), Description
  - Row actions: Edit, Delete, Duplicate
  - Inline add mode
- Empty state: "No fields defined. Add fields to capture case data."
- Khi click "+ Add Field" → modal:
  - `name` (Text), `dataType` (Dropdown), `propertyMode` (Radio), `required` (Toggle), `description` (TextArea)
  - "Create" button → tạo Rule-Obj-Property mới appliesTo caseClass

**Tab 3: Views**
- Card grid layout (3 columns):
  - Mỗi card: Tên view, loại (badge: Create/Perform/Review/Confirm/Summary), thumbnail preview
  - Click card → mở Section Designer trong tab mới
- Nút "+ Create View" → modal chọn loại view → tạo Rule-HTML-Section mới
- Section "Harness Mapping":
  - Bảng: Purpose (Create/Perform/Review/Confirm), Harness (RuleReference), Section (RuleReference)

**Tab 4: Settings**
- Section "General":
  - `idPrefix` (Text, VD: "C-", "LOAN-"), `description` (TextArea)
  - `urgencyInitial` (Slider 1-100, hiển thị giá trị)
- Section "SLA (Case-Level)":
  - Layout 3 cột: Goal | Deadline | Passed Deadline
  - Mỗi cột: Days (Number), Hours (Number), Action (RuleReference picker)
  - Visual timeline bar bên dưới: ──●──────●──────●── (Goal, Deadline, Passed)
  - `urgencyIncrement`: onGoal (Number), onDeadline (Number), onPassedDeadline (Number)
- Section "Sub-Cases":
  - `allowCoverCase` (Toggle), `allowSubCase` (Toggle)
  - `subCaseTypes` (Multi-select RuleReference → CaseTypes)
- Section "Status Map":
  - Bảng editable: Status Key, Label, Category (Dropdown: NEW/OPEN/PENDING/RESOLVED), Color (Color picker)
  - Nút "+ Add Status"
  - Preset buttons: "Standard Statuses" (auto-fill New, Open, Pending-Approval, Resolved-Completed, Resolved-Rejected)
- Section "Locking":
  - `locking.enabled` (Toggle), `lockTimeout` (Number, seconds), `allowTakeover` (Toggle), `takeoverRoles` (Multi-select)
- Section "Audit":
  - `audit.enabled` (Toggle), `trackPropertyChanges` (Toggle), `trackStatusChanges` (Toggle), `trackAssignmentChanges` (Toggle)
- Section "Notifications":
  - Bảng: Event (Created/Resolved/SLA Goal/SLA Deadline/Assigned), Correspondence (RuleReference → Corr rules)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component
**Tab 7: Versions** — Shared component

#### O3-C: Validation Rules

1. Phải có ít nhất 1 stage với ít nhất 1 process và 1 step
2. `startingProcess` phải reference process ID tồn tại
3. `idPrefix` phải unique trong tenant
4. `caseClass` phải thuộc nhóm Work- và tồn tại
5. SLA: `deadlineMinutes` > `goalMinutes`, `passedDeadlineMinutes` > `deadlineMinutes`
6. Status map phải chứa ít nhất: 1 status category NEW, 1 OPEN, 1 RESOLVED
7. `stages[].id` phải unique trong case type
8. `stages[].processes[].steps[].flowActionRule` phải reference FlowAction tồn tại
9. Không cho phép circular sub-case references

---

## Design

# Rule-Obj-CaseType — Case Type, Stages, Lifecycle

> Extracted from design.md §2, §9, §D1-D11. Module: `pega-case`

## Rule Type
- `rule_type`: `Rule-Obj-CaseType`
- `applies_to`: `Work-*` classes

## JSONB Content Schema

```json
{
  "name": "PersonalLoan",
  "displayName": "Vay Cá Nhân",
  "icon": "💰",
  "stages": [
    {
      "id": "stage1",
      "name": "Thu Thập Thông Tin",
      "stageType": "PRIMARY",
      "transition": { "type": "AUTO_ADVANCE" },
      "entranceCriteria": null,
      "skipCondition": null,
      "processes": [
        {
          "id": "proc1",
          "name": "Nhập Hồ Sơ",
          "flowRule": "CollectLoanInfo",
          "executionMode": "SEQUENTIAL"
        }
      ]
    }
  ],
  "caseStatusMap": {
    "stage1": "New",
    "stage2": "Pending-Approval",
    "stage3": "Open"
  }
}
```

## Java Records

```java
// vn.com.fecredit.bpm.case_.domain

@Entity @Table(name = "case_instances")
public class CaseInstance {
    @Id private UUID id;
    @Column(name = "case_id", unique = true) private String caseId;  // "C-10001"
    @Column(name = "case_type") private String caseType;
    private String status;           // "New", "Open", "Pending-Approval", "Resolved-Completed"
    @Column(name = "current_stage") private String currentStage;
    private int urgency;             // 10 → 100
    @Column(name = "assigned_to") private String assignedTo;
    @Column(name = "work_queue") private String workQueue;
    @JdbcTypeCode(SqlTypes.JSON) @Column(name = "case_data", columnDefinition = "jsonb")
    private JsonNode caseData;
    @Column(name = "tenant_id") private UUID tenantId;
    @Column(name = "created_by") private String createdBy;
    @Column(name = "created_at") private Instant createdAt;
    @Column(name = "updated_at") private Instant updatedAt;
    @Column(name = "resolved_at") private Instant resolvedAt;
}

public sealed interface StageTransition
    permits AutoAdvance, ManualAdvance, ConditionalAdvance {
    record AutoAdvance(String nextStage) implements StageTransition {}
    record ManualAdvance(String nextStage, String requiredRole) implements StageTransition {}
    record ConditionalAdvance(String nextStage, String whenExpression) implements StageTransition {}
}

public enum StageType { CREATE, PRIMARY, ALTERNATE, RESOLUTION }

public record StageDefinition(
    String id, String name, StageType stageType, StageTransition transition,
    String entranceCriteria, String skipCondition, String returnToStage,
    boolean allowReentry, List<ProcessDefinition> processes
) {}
```

## Stage Types (§9)

| Type | Behavior |
|------|----------|
| CREATE | Runs once at case creation |
| PRIMARY | Main workflow stages, auto-advance |
| ALTERNATE | Exception handling, re-entry allowed |
| RESOLUTION | Terminal stage, no outbound transition |

## Case Lifecycle States

- `New` → `Open` → `Pending-<Reason>` → `Resolved-<Result>`
- Case ID format: prefix + sequence (e.g., `C-10001`)

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/cases` | Create case |
| GET | `/api/v1/cases/{caseId}` | Get case instance |
| POST | `/api/v1/cases/{caseId}/advance` | Advance stage |
| PATCH | `/api/v1/cases/{caseId}/data` | Update case data |
| POST | `/api/v1/cases/{caseId}/resolve` | Resolve case |
| GET | `/api/v1/cases/{caseId}/history` | Audit trail |
| GET | `/api/v1/worklist` | Current operator's worklist |
| GET | `/api/v1/workbaskets/{name}` | Workbasket items |

## Database Schema

```sql
CREATE TABLE case_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id VARCHAR(20) UNIQUE NOT NULL,
    case_type VARCHAR(255) NOT NULL,
    status VARCHAR(100) NOT NULL DEFAULT 'New',
    current_stage VARCHAR(100),
    urgency INTEGER DEFAULT 10,
    assigned_to VARCHAR(100),
    work_queue VARCHAR(100),
    case_data JSONB NOT NULL DEFAULT '{}',
    tenant_id UUID NOT NULL,
    created_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ
);
```

## Validation Rules

- Case ID pattern: `^[A-Z]+-\d+$`
- Status transitions must follow lifecycle
- RESOLUTION stage sets status to `Resolved-*`
- CREATE stage can only run once

## Related Properties
- Property 23: Case Status Lifecycle Validity
- Property 24: Audit Trail Immutability


---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

| Target Rule | Mechanism | Data Flow |
|-------------|-----------|-----------|
| **Flow** | Stage → Process → Flow | Each Process references a Flow rule. Flow started when case enters stage. |
| **SLA** | Case-level or Stage-level SLA | SLA attached at creation. Tracks goal/deadline for entire case or per stage. |
| **DataTransform** | Init data on case creation | DataTransform populates default values when case created. |
| **Section/Harness** | Default view | CaseType references default Harness for Perform/Review/New views. |
| **Validation Rule** | Stage entrance criteria | When Rule evaluated before entering stage. Blocks if false. |
| **When Rule** | Stage skip condition | Evaluated to determine if stage should be skipped. |

### Inbound (Called By)

| Caller | When | Context |
|--------|------|---------|
| **Flow** (CreateCaseShape) | Child case creation | Parent flow spawns child case of this type. Data propagation configured. |
| **Application** | Case type registry | Application defines which CaseTypes are available. |
| **GenAI Blueprint** | Auto-generation | Blueprint generates CaseType from natural language description. |

### Stage Lifecycle Integration
```
CREATE stage → runs once at case creation
PRIMARY stages → sequential, auto/manual/conditional advance
ALTERNATE stages → exception handling (rejection, escalation)
RESOLUTION stages → terminal (Resolved-Completed, Resolved-Rejected)
```

### Error Handling
- Stage entrance criteria fails → BpmValidationException, case stays in current stage
- Flow not found for Process → case creation fails
- Child case creation fails → parent flow shape FAIL

### E2E Test Coverage
- `features/cross-rule/case-lifecycle-full.feature` — 5 scenarios
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-casetype-cross-rule.feature`

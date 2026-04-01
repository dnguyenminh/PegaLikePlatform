# Rule-Obj-Flow — Flow Definition & BPMN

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

### Yêu Cầu C2: Flow Designer (BPMN Canvas)

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Flow trực quan với canvas kéo thả BPMN, để vẽ sơ đồ luồng xử lý nghiệp vụ.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Flow Designer Canvas:**
![Flow Designer — Chi tiết sơ đồ luồng với routing configuration và shape properties](../../../screenshots/75-flow-designer-detail.png)

1. THE Flow_Designer SHALL hiển thị BPMN canvas với khả năng kéo thả (drag-drop) các Shape từ palette bên trái. Palette phải tổ chức Shape theo 3 nhóm có thể collapse/expand.
2. THE Flow_Designer SHALL hỗ trợ đầy đủ 37 loại Shape theo Pega Infinity '25 (Ref: KB #5773 — Process shapes), tổ chức thành 3 nhóm:

   **General (11 shapes):**
   - Start ▶ — Điểm bắt đầu Process
   - End ⏹ — Điểm kết thúc Process
   - Assignment 👤 — Tạo task cho user (Worklist/Workbasket)
   - Decision ◆ — Rẽ nhánh theo When Rule
   - Sub-Process ☐ — Gọi Process khác
   - Utility ⚙ — Gọi Activity/Automation (Dev Studio only)
   - Split Join ⑃ — Tạo nhiều Subprocess song song (Dev Studio only)
   - Split for Each ⇉ — Tạo nhiều instance cùng Subprocess (Dev Studio only)
   - Integrator 🔌 — Kết nối hệ thống ngoài (Dev Studio only)
   - Swimlane ≡ — Nhóm shapes theo organizational unit (Dev Studio only)
   - Annotation 📝 — Ghi chú không ảnh hưởng flow

   **Automations (22 shapes):**
   - Approval ✅ — Route Case cho reviewer phê duyệt (single/cascading/authority matrix)
   - Send Email 📧 — Gửi email cho work parties
   - Send Notification 🔔 — Gửi notification qua nhiều channel
   - Create Case 📋 — Tạo child Case hoặc top-level Case
   - Run Data Transform 🔄 — Gọi Data Transform để mapping dữ liệu
   - Change to Stage ⏭ — Chuyển Case đến Stage cụ thể
   - Change Next Stage ⏩ — Chuyển Case đến Stage tiếp theo
   - Change Prev Stage ⏪ — Quay lại Stage trước
   - Wait ⏳ — Tạm dừng Process theo thời gian hoặc điều kiện
   - Post to Pulse 💬 — Đăng message lên Pulse social stream
   - Attach Content 📎 — Đính kèm file/URL vào Case
   - Create PDF 📄 — Tạo PDF từ Section và đính kèm vào Case
   - Generate Document 📃 — Sinh document từ template Word
   - Search Duplicates 🔍 — Tìm Case trùng lặp
   - Update a Case ✏️ — Cập nhật Case hoặc child Cases
   - Push Notification 📱 — Gửi push notification đến mobile
   - Load Data Page 📥 — Preload Data Page (Dev Studio only)
   - Save Data Page 📤 — Lưu Data Page (Dev Studio only)
   - Run in Background ⚡ — Chạy activity bất đồng bộ qua queue processor
   - Agent (GenAI) 🤖 — Chạy Pega GenAI Agent Rule
   - GenAI Connect 🧠 — Gọi Generative AI Rule
   - Questionnaire ❓ — Chạy questionnaire child Case

   **Conversation (4 shapes):**
   - Ask a Question ❔ — Hỏi user câu hỏi trong chatbot
   - Send a Message 💭 — Hiển thị text message cho user
   - Conversation Flow 🗨️ — Bắt đầu conversation Process khác
   - Custom Event ⚡ — Trigger custom client-side event
3. THE Flow_Designer SHALL hỗ trợ vẽ Connector giữa các Shape bằng cách kéo từ output port của Shape nguồn đến input port của Shape đích.
4. WHEN người dùng click vào một Shape, THE Flow_Designer SHALL mở Properties Panel bên phải để cấu hình thuộc tính riêng cho từng loại Shape:
   - **Assignment**: Assign To (Operator/Work Queue)
   - **Decision**: When Rule reference
   - **SubProcess**: Sub-Flow Name
   - **Wait**: Wait Duration (minutes)
   - **Approval**: Approver, Approval Type (Single/Cascading/Authority Matrix)
   - **Send Email**: To (Participants), Correspondence rule
   - **Send Notification**: Notification Rule
   - **Create Case**: Case Type, Relationship (Child/Top-level/Spin-off)
   - **Run Data Transform**: Data Transform name
   - **Change to Stage**: Target Stage name
   - **Post to Pulse**: Message text
   - **Attach Content**: Attachment Category
   - **Create PDF**: Section Name
   - **Generate Document**: Document Template
   - **Search Duplicates**: Match Criteria
   - **Update Case**: Target Case, Property to Update
   - **Load/Save Data Page**: Data Page name
   - **Run in Background**: Activity name
   - **Agent (GenAI)**: Agent Rule name
   - **GenAI Connect**: GenAI Connect Rule name
   - **Questionnaire**: Questionnaire name
   - **Integrator**: Connector Activity
   - **Conversation shapes**: Question Text / Message Text / Conversation Process
5. WHEN người dùng click vào một Connector, THE Flow_Designer SHALL cho phép cấu hình When Rule (điều kiện rẽ nhánh) cho Connector đó.
6. THE Flow_Designer SHALL hỗ trợ zoom in/out, pan, auto-layout, và snap-to-grid.
7. THE Flow_Designer SHALL lưu toàn bộ sơ đồ thành JSON payload tương thích với `Rule-Obj-Flow` schema, bao gồm shapes (id, type, coordinates) và connectors (from, to, whenRule).
8. THE Flow_Designer SHALL hiển thị validation errors trực tiếp trên canvas (ví dụ: Shape không có Connector đầu ra, Decision không có nhánh).
8a. THE Flow_Designer SHALL hỗ trợ thêm Step vào Process thông qua nút "+ Step" hoặc "Step" button trên canvas, hiển thị dropdown menu với 6 loại Step type theo Pega Infinity '25: **Collect information**, **Approve/Reject**, **Multi-step Form**, **More > Processes** (subprocess), **More > User action**, **More > Automations** (send email, create child case, attach content, create PDF, run agent, post message, populate data transform, move to stage, pause/resume process, find duplicates...). **(Ref: KB #5642 — Adding Steps to Processes, KB #5848 — Step types)**
8b. WHEN người dùng thêm Approve/Reject Step, THE Flow_Designer SHALL tự động tạo Alternate Stage trong Case Lifecycle. **(Ref: KB #5642)**
8c. THE Flow_Designer SHALL có thể được mở trực tiếp từ Case Type Designer (C1) bằng cách click vào tên Process trên Workflow canvas.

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

### Yêu Cầu G5: Rule-Obj-Flow — Flow (BPMN)

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa luồng xử lý BPMN — sơ đồ các Shape (Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait) và Connector giữa chúng. Flow là trái tim của Workflow Engine.

> **Tham khảo Pega — Flow Instance List & Designer:**
![Flow Designer — Sơ đồ luồng BPMN hiển thị các Shape (Start, Assignment, Decision, End) với Connectors trên canvas kéo thả](../../../screenshots/75-flow-designer-detail.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `flowType` | ENUM(`SCREEN_FLOW`, `CASE_FLOW`, `UTILITY_FLOW`) | Có | Loại flow |
| `description` | String | Không | Mô tả flow |
| `shapes` | Array\<Shape\> | Có | Danh sách shapes trên canvas |
| `shapes[].id` | String | Có | ID duy nhất của shape |
| `shapes[].type` | ENUM(`START`, `END`, `ASSIGNMENT`, `DECISION`, `FORK`, `JOIN`, `SUB_PROCESS`, `UTILITY`, `NOTIFY`, `WAIT`, `SPIN_WAIT`, `INTEGRATOR`, `ROUTER`, `SWIMLANE`) | Có | Loại shape |
| `shapes[].name` | String | Có | Tên hiển thị |
| `shapes[].x` | Integer | Có | Tọa độ X trên canvas |
| `shapes[].y` | Integer | Có | Tọa độ Y trên canvas |
| `shapes[].width` | Integer | Không | Chiều rộng (default 120) |
| `shapes[].height` | Integer | Không | Chiều cao (default 60) |
| `shapes[].config` | Object | Không | Cấu hình riêng theo type |
| `shapes[].config.flowActionRule` | String | Không | FlowAction (cho ASSIGNMENT) |
| `shapes[].config.whenRule` | String | Không | When Rule (cho DECISION) |
| `shapes[].config.activityRule` | String | Không | Activity (cho UTILITY) |
| `shapes[].config.subFlowRule` | String | Không | Sub-flow (cho SUB_PROCESS) |
| `shapes[].config.correspondenceRule` | String | Không | Correspondence (cho NOTIFY) |
| `shapes[].config.connectorRule` | String | Không | Connector (cho INTEGRATOR) |
| `shapes[].config.routerType` | ENUM(`WORKLIST`, `WORKBASKET`, `SKILL_BASED`) | Không | Loại router (cho ROUTER) |
| `shapes[].config.waitCondition` | String | Không | Điều kiện chờ (cho WAIT) |
| `shapes[].config.spinInterval` | Integer | Không | Interval giây (cho SPIN_WAIT) |
| `connectors` | Array\<Connector\> | Có | Danh sách kết nối giữa shapes |
| `connectors[].id` | String | Có | ID connector |
| `connectors[].fromShapeId` | String | Có | Shape nguồn |
| `connectors[].toShapeId` | String | Có | Shape đích |
| `connectors[].label` | String | Không | Nhãn (VD: "Approved", "Rejected") |
| `connectors[].condition` | String | Không | Điều kiện (cho Decision branches) |
| `connectors[].isDefault` | Boolean | Không | Nhánh mặc định |
| `swimlanes` | Array\<Swimlane\> | Không | Swimlanes cho phân vai |
| `swimlanes[].id` | String | Có | ID swimlane |
| `swimlanes[].name` | String | Có | Tên (VD: "Manager", "System") |
| `swimlanes[].role` | String | Không | Role gắn với swimlane |
| `parameters` | Array\<FlowParam\> | Không | Tham số đầu vào/ra của flow |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].direction` | ENUM(`IN`, `OUT`, `IN_OUT`) | Có | Hướng |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Diagram** — BPMN Canvas (giao diện chính)
- Tab 2: **Parameters** — Tham số flow
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test Cases** — Test flow execution

**Layout Chi Tiết:**

**Tab Diagram (BPMN Canvas — giao diện chính):**
- **Toolbar** phía trên canvas:
  - Shape palette: Start (⬤), End (◉), Assignment (📋), Decision (◇), Fork (⫿), Join (⫿), SubProcess (▣), Utility (⚙️), Notify (📧), Wait (⏳), Integrator (🔌), Router (🔀)
  - Zoom controls: Zoom In, Zoom Out, Fit to Screen
  - Undo/Redo buttons
  - Auto-layout button
  - Swimlane toggle
- **Canvas area** chiếm phần lớn màn hình:
  - Drag-drop shapes từ toolbar vào canvas
  - Kéo connector từ output port của shape này đến input port của shape khác
  - Double-click shape mở config panel
  - Swimlanes hiển thị dạng horizontal bands (nếu bật)
  - Grid snap, alignment guides
  - Mini-map ở góc dưới phải
- **Properties Panel (Right Drawer):** Khi select shape:
  - Cho ASSIGNMENT: Name, FlowAction (RuleReference), Routing config
  - Cho DECISION: Name, When Rule (RuleReference), danh sách branches
  - Cho UTILITY: Name, Activity (RuleReference)
  - Cho SUB_PROCESS: Name, Sub-flow (RuleReference), parameter mapping
  - Cho NOTIFY: Name, Correspondence (RuleReference), recipients
  - Cho INTEGRATOR: Name, Connector (RuleReference)
  - Cho ROUTER: Name, Router Type, target config
  - Cho WAIT: Name, Wait Condition (expression editor)
- **Connector Editor:** Click connector → hiển thị label editor, condition editor (cho Decision branches)

**Tab Parameters:**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Default Value
- Nút "+ Add Parameter"

**Tab Pages & Classes:**
- Bảng: Page Name, Class, Mode (Read Only / Read Write)
- Hiển thị data context available trong flow

**Tab Test Cases:**
- Form nhập tham số test
- Nút "Run Flow" — simulate flow execution
- Hiển thị execution path (highlight shapes đã đi qua)
- Log panel hiển thị từng step execution

**Validation Rules:**
- Phải có đúng 1 shape START và ít nhất 1 shape END
- Mọi shape phải reachable từ START
- Mọi path phải dẫn đến END (không có dead-end)
- DECISION shape phải có ít nhất 2 connectors ra (branches)
- FORK phải có matching JOIN
- Connector không được tạo cycle vô hạn (trừ khi có WAIT/condition)

---

### O4: Rule-Obj-Flow — Flow / BPMN Designer (Production-Ready)

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Workflow
**Pega Equivalent:** `Rule-Obj-Flow` (Records > Process > Flow)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Flow/{id}`
**React Component:** `<FlowDesigner />`
**Route:** `/studio/rule/Rule-Obj-Flow/{id}`

#### O4-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Flow",
  "flowType": "CASE_FLOW",
  "description": "",
  "shapes": [
    {
      "id": "shape-start",
      "type": "START",
      "name": "Start",
      "x": 100, "y": 200,
      "width": 40, "height": 40,
      "config": {}
    },
    {
      "id": "shape-assign-1",
      "type": "ASSIGNMENT",
      "name": "Enter Customer Info",
      "x": 300, "y": 180,
      "width": 160, "height": 80,
      "config": {
        "flowActionRule": "EnterCustomerInfo",
        "routerType": "WORKLIST",
        "routerTarget": "CurrentUser",
        "slaRule": null,
        "instructionText": "",
        "preActivity": null,
        "postActivity": null,
        "allowLocalActions": true,
        "localActions": ["SaveForLater", "Withdraw"],
        "connectorButtons": [
          { "label": "Submit", "connectorName": "Submit", "style": "PRIMARY" },
          { "label": "Reject", "connectorName": "Reject", "style": "DANGER" }
        ]
      }
    },
    {
      "id": "shape-decision-1",
      "type": "DECISION",
      "name": "Approved?",
      "x": 550, "y": 200,
      "width": 80, "height": 80,
      "config": {
        "whenRule": "IsApproved",
        "decisionType": "WHEN_RULE",
        "branches": [
          { "label": "Yes", "connectorName": "Yes", "isDefault": false },
          { "label": "No", "connectorName": "No", "isDefault": true }
        ]
      }
    },
    {
      "id": "shape-utility-1",
      "type": "UTILITY",
      "name": "Send Notification",
      "x": 750, "y": 100,
      "width": 160, "height": 60,
      "config": {
        "activityRule": "SendApprovalNotification",
        "runInBackground": false,
        "continueOnError": false
      }
    },
    {
      "id": "shape-subprocess-1",
      "type": "SUB_PROCESS",
      "name": "Document Verification",
      "x": 750, "y": 300,
      "width": 160, "height": 60,
      "config": {
        "subFlowRule": "DocumentVerificationFlow",
        "parameterMapping": [],
        "waitForCompletion": true
      }
    },
    {
      "id": "shape-fork-1",
      "type": "FORK",
      "name": "Parallel Check",
      "x": 400, "y": 400,
      "width": 40, "height": 40,
      "config": { "forkType": "ALL" }
    },
    {
      "id": "shape-join-1",
      "type": "JOIN",
      "name": "Wait All",
      "x": 700, "y": 400,
      "width": 40, "height": 40,
      "config": { "joinType": "ALL", "matchingForkId": "shape-fork-1" }
    },
    {
      "id": "shape-notify-1",
      "type": "NOTIFY",
      "name": "Email Customer",
      "x": 900, "y": 200,
      "width": 160, "height": 60,
      "config": {
        "correspondenceRule": "CustomerApprovalEmail",
        "recipientType": "PROPERTY",
        "recipientProperty": ".CustomerEmail"
      }
    },
    {
      "id": "shape-wait-1",
      "type": "WAIT",
      "name": "Wait for Document",
      "x": 500, "y": 500,
      "width": 160, "height": 60,
      "config": {
        "waitType": "TIMER",
        "timerDuration": 86400,
        "timerUnit": "SECONDS",
        "ticketName": null,
        "waitCondition": null
      }
    },
    {
      "id": "shape-integrator-1",
      "type": "INTEGRATOR",
      "name": "Call Credit Bureau",
      "x": 500, "y": 600,
      "width": 160, "height": 60,
      "config": {
        "connectorRule": "CreditBureauConnector",
        "requestDataTransform": "MapCreditRequest",
        "responseDataTransform": "MapCreditResponse",
        "timeoutSeconds": 30,
        "retryOnFailure": true,
        "maxRetries": 3
      }
    },
    {
      "id": "shape-end",
      "type": "END",
      "name": "End",
      "x": 1100, "y": 200,
      "width": 40, "height": 40,
      "config": { "endStatus": "Resolved-Completed" }
    }
  ],
  "connectors": [
    {
      "id": "conn-1",
      "fromShapeId": "shape-start",
      "toShapeId": "shape-assign-1",
      "label": "",
      "condition": null,
      "isDefault": true,
      "waypoints": []
    },
    {
      "id": "conn-2",
      "fromShapeId": "shape-assign-1",
      "toShapeId": "shape-decision-1",
      "label": "Submit",
      "condition": null,
      "isDefault": true,
      "waypoints": []
    }
  ],
  "swimlanes": [],
  "parameters": [],
  "pagesAndClasses": [],
  "notes": [],
  "canvasSettings": {
    "gridSize": 20,
    "snapToGrid": true,
    "showGrid": true,
    "zoom": 1.0,
    "panX": 0,
    "panY": 0
  },
  "pxObjClass": "Rule-Obj-Flow"
}
```

#### O4-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Tab chính là Diagram — BPMN Canvas với drag-drop shapes.

**Tab 1: Diagram (BPMN Canvas — giao diện chính)**

*Toolbar (top bar, 48px height):*
- **Shape Palette** (drag-drop source): Start (⬤ green), End (◉ red), Assignment (📋 blue rect), Decision (◇ yellow diamond), Fork (⫿ black bar), Join (⫿ black bar), SubProcess (▣ dashed rect), Utility (⚙️ gray rect), Notify (📧 purple rect), Wait (⏳ orange rect), Integrator (🔌 teal rect), Router (🔀 pink rect)
- **Separator** |
- Undo (Ctrl+Z), Redo (Ctrl+Y)
- **Separator** |
- Zoom In (+), Zoom Out (-), Fit to Screen (⊞), Zoom % dropdown
- **Separator** |
- Auto Layout (magic wand icon), Toggle Grid, Toggle Swimlanes
- **Separator** |
- Validate Flow (✓ checkmark — chạy validation rules)

*Canvas Area (chiếm phần lớn, nền grid dots):*
- Drag shapes từ palette vào canvas
- Click shape → select (blue border), hiển thị resize handles
- Double-click shape → mở config trong Properties Panel
- Drag từ output port (●) của shape → kéo connector line → drop vào input port của shape khác
- Connector line: Bezier curve, có arrow head, click để select → hiển thị label editor
- Multi-select: Ctrl+Click hoặc drag selection box
- Context menu (right-click): Cut, Copy, Paste, Delete, Bring to Front, Send to Back, Properties
- Keyboard: Delete key xóa selected, Ctrl+A select all, Ctrl+C/V copy-paste
- Mini-map (góc dưới phải, 150x100px): overview toàn bộ flow, click để navigate
- Swimlanes (nếu bật): horizontal bands, drag shapes vào swimlane, header hiển thị role name

*Properties Panel (Right Drawer — 380px, slide-in):*
- **Cho START shape:** Chỉ hiển thị Name (read-only "Start")
- **Cho END shape:** `endStatus` (Dropdown: Resolved-Completed, Resolved-Rejected, Resolved-Withdrawn, custom)
- **Cho ASSIGNMENT shape:**
  - Section "General": `name` (Text), `instructionText` (TextArea)
  - Section "Form": `flowActionRule` (RuleReference → FlowActions). Link "Open FlowAction" (new tab)
  - Section "Routing": `routerType` (Dropdown: WORKLIST/WORKBASKET/SKILL_BASED/ROUND_ROBIN/LEAST_BUSY), `routerTarget` (dynamic picker)
  - Section "SLA": `slaRule` (RuleReference → SLA Definitions)
  - Section "Actions": `preActivity` (RuleReference), `postActivity` (RuleReference)
  - Section "Local Actions": `allowLocalActions` (Toggle), `localActions` (Multi-select: SaveForLater, Withdraw, Transfer, AddNote)
  - Section "Connector Buttons": Bảng inline — Label, Connector Name, Style (PRIMARY/SECONDARY/DANGER)
- **Cho DECISION shape:**
  - `decisionType` (Radio: When Rule / Property Comparison / Expression)
  - `whenRule` (RuleReference → When Rules) — cho When Rule type
  - Branches table: Label, Connector Name, Is Default (radio — chỉ 1 default)
  - Nút "+ Add Branch"
- **Cho UTILITY shape:**
  - `activityRule` (RuleReference → Activities)
  - `runInBackground` (Toggle), `continueOnError` (Toggle)
- **Cho SUB_PROCESS shape:**
  - `subFlowRule` (RuleReference → Flows)
  - `waitForCompletion` (Toggle)
  - Parameter mapping table: Flow Param, Value (PropertyPicker)
- **Cho FORK shape:** `forkType` (Radio: ALL — tất cả branches / ANY — bất kỳ branch nào)
- **Cho JOIN shape:** `joinType` (Radio: ALL / ANY), `matchingForkId` (auto-detect)
- **Cho NOTIFY shape:**
  - `correspondenceRule` (RuleReference → Correspondence)
  - `recipientType` (Dropdown: PROPERTY/STATIC/OPERATOR/WORK_GROUP)
  - `recipientProperty` (PropertyPicker — khi PROPERTY)
- **Cho WAIT shape:**
  - `waitType` (Radio: TIMER / TICKET / CONDITION)
  - TIMER: `timerDuration` (Number), `timerUnit` (Dropdown: SECONDS/MINUTES/HOURS/DAYS)
  - TICKET: `ticketName` (RuleReference → Tickets)
  - CONDITION: `waitCondition` (Expression editor)
- **Cho INTEGRATOR shape:**
  - `connectorRule` (RuleReference → Connectors)
  - `requestDataTransform` (RuleReference), `responseDataTransform` (RuleReference)
  - `timeoutSeconds` (Number), `retryOnFailure` (Toggle), `maxRetries` (Number)

**Tab 2: Parameters**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Required, Default Value
- Nút "+ Add Parameter"

**Tab 3: Pages & Classes**
- Bảng: Page Name, Class (RuleReference), Mode (Read Only / Read Write)
- Nút "+ Add Page"

**Tab 4: Test**
- Form nhập parameter values
- Nút "Run Flow" (simulate) — chạy flow với mock data
- Execution trace: highlight shapes đã đi qua (green border animation)
- Log panel (bottom): Step #, Shape Name, Duration, Status (✅/❌), Output

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O4-C: Validation Rules

1. Phải có đúng 1 START shape và ít nhất 1 END shape
2. Mọi shape phải reachable từ START (BFS/DFS check)
3. Mọi path phải dẫn đến END (không dead-end)
4. DECISION phải có ≥ 2 outgoing connectors (branches)
5. DECISION phải có đúng 1 default branch
6. FORK phải có matching JOIN (cùng forkType)
7. Không cho phép cycle vô hạn (trừ khi có WAIT/TIMER trong cycle)
8. ASSIGNMENT phải có ít nhất 1 connector button
9. Connector `fromShapeId` và `toShapeId` phải reference shapes tồn tại
10. Shape IDs phải unique trong flow

---

## Design

# Rule-Obj-Flow — Flow Definition, Shapes, Connectors, Execution

> Extracted from design.md §3, §10, §21-22. Module: `pega-workflow`

## Rule Type
- `rule_type`: `Rule-Obj-Flow`
- `applies_to`: `Work-*` classes

## JSONB Content Schema

```json
{
  "shapes": [
    { "id": "start1", "type": "START", "x": 100, "y": 200 },
    { "id": "assign1", "type": "ASSIGNMENT", "x": 300, "y": 200,
      "flowAction": "CollectInfo", "router": "ToWorklist:operator1", "slaRef": "DefaultSLA" },
    { "id": "decision1", "type": "DECISION", "x": 500, "y": 200, "whenRule": "IsApproved" },
    { "id": "end1", "type": "END", "x": 700, "y": 100, "status": "Resolved-Completed" },
    { "id": "end2", "type": "END", "x": 700, "y": 300, "status": "Resolved-Rejected" }
  ],
  "connectors": [
    { "id": "c1", "from": "start1", "to": "assign1" },
    { "id": "c2", "from": "assign1", "to": "decision1" },
    { "id": "c3", "from": "decision1", "to": "end1", "whenRule": "IsApproved", "label": "Yes" },
    { "id": "c4", "from": "decision1", "to": "end2", "label": "No" }
  ]
}
```

## 37 Flow Shape Types (KB #5773)

### General Shapes (11)
StartShape, EndShape, AssignmentShape, DecisionShape, SubProcessShape, UtilityShape, ForkShape, SplitForEachShape, IntegratorShape, SwimlaneShape, AnnotationShape

### Automation Shapes (22)
ApprovalShape, SendEmailShape, SendNotificationShape, CreateCaseShape, RunDataTransformShape, ChangeToStageShape, ChangeNextStageShape, ChangePrevStageShape, WaitShape, PostToPulseShape, AttachContentShape, CreatePDFShape, GenerateDocumentShape, SearchDuplicatesShape, UpdateCaseShape, PushNotificationShape, LoadDataPageShape, SaveDataPageShape, RunInBackgroundShape, AgentShape, GenAIConnectShape, QuestionnaireShape

### Conversation Shapes (4)
AskQuestionShape, SendMessageShape, ConversationFlowShape, CustomEventShape

## Java Records

```java
// vn.com.fecredit.bpm.workflow.domain
public sealed interface FlowShape permits
    StartShape, EndShape, AssignmentShape, DecisionShape, /* ... 33 more */ {
    String id(); double x(); double y();

    record StartShape(String id, double x, double y) implements FlowShape {}
    record EndShape(String id, double x, double y, String status) implements FlowShape {}
    record AssignmentShape(String id, double x, double y,
        String flowAction, String router, String slaRef) implements FlowShape {}
    record DecisionShape(String id, double x, double y, String whenRule) implements FlowShape {}
    record ForkShape(String id, double x, double y, JoinType joinType) implements FlowShape {}
    record WaitShape(String id, double x, double y,
        String waitCondition, int timeoutMinutes) implements FlowShape {}
    record ApprovalShape(String id, double x, double y,
        String approver, String approvalType) implements FlowShape {}
    record CreateCaseShape(String id, double x, double y,
        String caseType, String caseRelation) implements FlowShape {}
    record AgentShape(String id, double x, double y, String agentRule) implements FlowShape {}
    record GenAIConnectShape(String id, double x, double y, String genaiRule) implements FlowShape {}
    // ... see design.md §21 for all 37 shapes
}

public enum JoinType { ALL, ANY }
public record FlowConnector(String id, String fromShapeId, String toShapeId,
    String whenRule, String label) {}
public record FlowDefinition(List<FlowShape> shapes, List<FlowConnector> connectors) {}
```

## Flow Execution Service

```java
public interface FlowExecutionService {
    FlowInstance startFlow(String caseId, String flowRuleName);
    FlowInstance completeAssignment(UUID assignmentId, String action, JsonNode formData);
    String evaluateDecision(String caseId, String whenRuleName);
    FlowInstance getFlowStatus(String caseId, String flowName);
}
```

## Database Schema

```sql
CREATE TABLE flow_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id VARCHAR(20) NOT NULL REFERENCES case_instances(case_id),
    flow_name VARCHAR(255) NOT NULL,
    current_shape VARCHAR(100),
    status VARCHAR(20) DEFAULT 'RUNNING',
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    execution_log JSONB DEFAULT '[]'
);
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/flows/{caseId}` | Get flow status |
| POST | `/api/v1/flows/{caseId}/start` | Start flow |

## Validation Rules
- Flow must have exactly 1 StartShape
- Flow must have ≥ 1 EndShape
- All connectors must reference valid shape IDs
- No orphan shapes (every shape reachable from Start)

## Related Properties
- Property 16: Flow Graph Structural Validity
- Property 17: Flow Graph Connectivity


---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

| Target Rule | Shape Type | Data Flow | Error Handling |
|-------------|-----------|-----------|----------------|
| **When Rule** | DecisionShape | Clipboard properties evaluated. Connector with matching whenExpression chosen. | When Rule not found → FlowDeadEndException. No match → Otherwise connector. |
| **Activity** | UtilityShape | Case clipboard passed. Activity executes synchronously, modifies clipboard. | Activity FAIL → FlowInstance ERROR. execution_log records failure. |
| **DataTransform** | RunDataTransformShape | Target page from clipboard. DT modifies properties in-place. | DT error → shape execution fails, flow may continue or stop. |
| **Flow** (child) | SubProcessShape | Child FlowInstance created with same case_id. Parent PAUSED until child COMPLETED. | Child FAIL → parent can continue or abort based on config. |
| **SLA** | AssignmentShape (slaRef) | SLA instance created with goal_at/deadline_at. Tracks assignment duration. | SLA rule not found → warning logged, assignment continues without SLA. |
| **FlowAction** | AssignmentShape (flowActionId) | Defines user interaction: form view, pre/post processing, action buttons. | FlowAction not found → default submit behavior. |
| **Connector** | IntegratorShape | Request/response mapping. Inline external system call. | Connector timeout → shape FAIL. Circuit breaker applies. |
| **Correspondence** | SendEmailShape | Template variables resolved from clipboard. Email queued. | Send failure → notification status FAILED, flow continues. |
| **CaseType** | CreateCaseShape | Child case created. Data propagation per config (NONE/PARENT_TO_CHILD/BIDIRECTIONAL). | Child creation fails → shape FAIL. |

### Inbound (Called By)

| Caller | When | Context |
|--------|------|---------|
| **CaseType** | Process execution in Stage | Flow started when case enters stage. FlowInstance tracks execution. |
| **Flow** | SubProcessShape | Parent flow spawns child. Child shares case context. |

### Error Handling
- Shape execution fails → FlowInstance status=ERROR, execution_log records trace
- DecisionShape no matching connector → FlowDeadEndException (validate at design time)
- Disconnected shapes detected at save time (validation overlay in designer)
- Fork/Join token mismatch → JoinShape waits indefinitely (timeout needed)

### Performance
- Token-based parallel execution for ForkShape (AND-split)
- Virtual Threads for concurrent FlowInstances (millions of cases)
- Flow validation at save time prevents runtime errors
- Execution log (JSONB) enables debugging without external tracing

### E2E Test Coverage
- `features/cross-rule/flow-orchestration.feature` — 5 scenarios
- `features/cross-rule/case-lifecycle-full.feature` — Flow in case lifecycle
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-flow-cross-rule.feature`

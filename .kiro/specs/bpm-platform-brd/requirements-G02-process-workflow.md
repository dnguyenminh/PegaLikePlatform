### Yêu Cầu G4: Rule-Obj-CaseType — Định Nghĩa Case Type

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa blueprint cho một loại Case — bao gồm Stages, Processes, Steps, SLA, Routing. Đây là rule quan trọng nhất trong Case Management, tương đương Case Type Designer trong Pega.

> **Tham khảo Pega — Case Type Instance List & Workflow Designer:**

![Dev Studio — Danh sách Case Type instances](../../../screenshots/G-EXT-036-case-type-instance-list.png)

*Hình: Case Type Instance List — Danh sách các Case Type definitions*

![Case Type Workflow Designer — Stages, Processes, Steps](../../../screenshots/03-case-type-workflow-designer.png)

*Hình: Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages pipeline, Processes, và Steps*

![Case Type Workflow Tab](../../../screenshots/03-case-type-workflow-tab.png)

*Hình: Case Type Workflow Tab — Tab Workflow hiển thị lifecycle canvas với các Stages*

![Case Type Data Model Tab](../../../screenshots/04-case-type-data-model-tab.png)

*Hình: Case Type Data Model Tab — Tab Data Model quản lý properties của Case*

![Case Type UX Tab](../../../screenshots/05-case-type-ux-tab.png)

*Hình: Case Type UX Tab — Tab Views quản lý UI forms*

![Case Type Settings Tab](../../../screenshots/06-case-type-settings-tab.png)

*Hình: Case Type Settings Tab — Tab Settings cấu hình SLA, Urgency, Security*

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

### Yêu Cầu G5: Rule-Obj-Flow — Flow (BPMN)

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa luồng xử lý BPMN — sơ đồ các Shape (Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait) và Connector giữa chúng. Flow là trái tim của Workflow Engine.

> **Tham khảo Pega — Flow Instance List & Designer:**

![Dev Studio — Danh sách Flow instances](../../../screenshots/G-EXT-034-flow-instance-list.png)

*Hình: Flow Instance List — Danh sách các Flow rules với cột Applies To, Purpose, RuleSet:Version*

![Flow Designer — Sơ đồ BPMN với các Shape và Connectors](../../../screenshots/G-EXT-035-flow-designer-finalreview-diagram.png)

*Hình: Flow Designer — Sơ đồ luồng BPMN hiển thị các Shape (Start, Assignment, Decision, End) với Connectors trên canvas kéo thả*

![Flow Designer — Detail view](../../../screenshots/75-flow-designer-detail.png)

*Hình: Flow Designer — Chi tiết sơ đồ luồng với các Shape types và Connectors*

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

### Yêu Cầu G6: Rule-Obj-FlowAction — Flow Action

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa hành động mà người dùng thực hiện tại một Assignment shape trong Flow. FlowAction gắn kết UI form (Harness/Section) với logic xử lý (pre/post processing).

> **Tham khảo Pega — Flow Action Instance List & Designer:**

![Dev Studio — Danh sách Flow Action instances](../../../screenshots/G-EXT-043-flow-action-instance-list.png)

*Hình: Flow Action Instance List — Danh sách các Flow Action rules*

![Flow Action Designer — Detail](../../../screenshots/77-flow-action-designer-detail.png)

*Hình: Flow Action Designer — Hiển thị: Action Type, Harness reference, Pre/Post Processing steps*

![Flow Action Designer — Top section](../../../screenshots/77-flow-action-designer-top.png)

*Hình: Flow Action Designer — Phần trên: General settings, Section reference*

![Flow Action Designer — Bottom section](../../../screenshots/78-flow-action-designer-bottom.png)

*Hình: Flow Action Designer — Phần dưới: Connector Buttons, Post-Processing configuration*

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

### Yêu Cầu G7: Rule-Obj-Activity — Activity

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa chuỗi xử lý tuần tự (sequential steps) gọi các method nội bộ. Activity là cơ chế scripting chính — tương đương stored procedure nhưng chạy trong JVM. Dùng cho logic phức tạp không thể biểu diễn bằng Data Transform hay Decision.

> **Tham khảo Pega — Activity Instance List & Designer:**

![Dev Studio — Danh sách Activity instances](../../../screenshots/44-activity-instance-list.png)

*Hình: Activity Instance List — Danh sách các Activity rules*

![Activity Designer — Steps tab (top)](../../../screenshots/70-activity-designer-top.png)

*Hình: Activity Designer — Phần trên: Description, Parameters table*

![Activity Designer — Steps tab](../../../screenshots/70-activity-designer-steps-tab.png)

*Hình: Activity Designer — Tab Steps hiển thị bảng steps với Method, Method Page, When condition*

![Activity Designer — pxExecuteAgent](../../../screenshots/45-activity-designer-forced.png)

*Hình: Activity Designer — Rule "pxExecuteAgent" hiển thị: Description, Parameters table (Name, ID, Data type, Required)*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả activity |
| `steps` | Array\<ActivityStep\> | Có | Danh sách steps tuần tự |
| `steps[].stepNumber` | Integer | Có | Số thứ tự step |
| `steps[].method` | String | Có | Tên method (VD: `Property-Set`, `Obj-Save`, `Obj-Open`, `Connect-REST`, `Page-New`, `Page-Remove`, `Call-Activity`, `RDB-Open`, `RDB-Save`, `RDB-List`) |
| `steps[].methodPage` | String | Không | Page context cho method |
| `steps[].parameters` | Map\<String, String\> | Không | Tham số method (key-value) |
| `steps[].whenCondition` | String | Không | Điều kiện thực thi step (When expression) |
| `steps[].loopType` | ENUM(`NONE`, `PAGE_LIST`, `PAGE_GROUP`, `COUNT`, `WHILE`) | Không | Loại vòng lặp |
| `steps[].loopPage` | String | Không | Page để iterate (cho PAGE_LIST/PAGE_GROUP) |
| `steps[].loopCount` | Integer | Không | Số lần lặp (cho COUNT) |
| `steps[].loopCondition` | String | Không | Điều kiện lặp (cho WHILE) |
| `steps[].continueOnError` | Boolean | Có | Tiếp tục khi lỗi |
| `steps[].label` | String | Không | Nhãn mô tả step |
| `parameters` | Array\<ActivityParam\> | Không | Tham số đầu vào/ra |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].direction` | ENUM(`IN`, `OUT`, `IN_OUT`) | Có | Hướng |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `pagesAndClasses` | Array\<PageClassDef\> | Không | Pages và Classes dùng trong activity |
| `pagesAndClasses[].pageName` | String | Có | Tên page |
| `pagesAndClasses[].className` | String | Có | Class của page |
| `pagesAndClasses[].mode` | ENUM(`READ_ONLY`, `READ_WRITE`) | Có | Chế độ truy cập |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Steps** — Bảng steps chính (giao diện chính)
- Tab 2: **Parameters** — Tham số đầu vào/ra
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test Cases** — Test activity

**Layout Chi Tiết:**

**Tab Steps (giao diện chính):**
- Bảng lớn chiếm toàn bộ chiều rộng, mỗi row là một step:
  - Cột 1: Step # (auto-increment)
  - Cột 2: Label (Text input)
  - Cột 3: Method (Dropdown với autocomplete — danh sách ~50 built-in methods)
  - Cột 4: Method Page (PropertyPicker — page reference)
  - Cột 5: When (Expression editor inline — click mở full editor)
  - Cột 6: Loop (Dropdown: None/PageList/PageGroup/Count/While)
  - Cột 7: Continue on Error (Checkbox)
- Khi select row, panel bên dưới mở rộng hiển thị:
  - **Parameters panel**: Bảng key-value cho method parameters (dynamic theo method đã chọn)
  - **Loop config**: Loop Page / Loop Count / Loop Condition (hiện theo loại loop)
- Nút "+ Add Step" ở cuối bảng
- Drag-drop reorder steps
- Nút Delete cho mỗi row
- Toolbar: Insert Step Above, Insert Step Below, Copy Step, Paste Step

**Tab Parameters:**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Required, Default Value
- Nút "+ Add Parameter"

**Tab Pages & Classes:**
- Bảng: Page Name, Class (RuleReference), Mode (Read Only / Read Write)
- Nút "+ Add Page"

**Tab Test Cases:**
- Form nhập parameter values
- Nút "Run Activity"
- Execution log panel: hiển thị từng step đã chạy, kết quả, thời gian
- Clipboard viewer: hiển thị trạng thái data sau khi chạy

**Validation Rules:**
- Phải có ít nhất 1 step
- `method` phải là method hợp lệ trong danh sách built-in methods
- `loopPage` bắt buộc khi `loopType` ∈ {PAGE_LIST, PAGE_GROUP}
- `loopCount` bắt buộc khi `loopType` = COUNT
- `loopCondition` bắt buộc khi `loopType` = WHILE
- Pages referenced trong steps phải được khai báo trong `pagesAndClasses`

---

### Nhóm 3: Decision & Logic

---

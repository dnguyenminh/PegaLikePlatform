# Rule-Obj-Activity — Activity Steps & Execution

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

### Yêu Cầu C5: Activity Designer

**User Story:** Là một Developer, tôi muốn có màn hình thiết kế Activity với danh sách Steps tuần tự, để cấu hình logic xử lý từng bước.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Activity Designer:**

![Activity Designer — Phần trên hiển thị Description, Parameters table, và cấu hình Activity](../../../screenshots/70-activity-designer-top.png)

1. THE Activity_Designer SHALL hiển thị danh sách Steps dạng bảng với các cột: Step Number, Method, Parameters, When Condition, Jump Condition.
2. THE Activity_Designer SHALL cho phép thêm/xóa/sắp xếp lại Steps bằng drag-drop.
3. THE Activity_Designer SHALL cung cấp dropdown chọn Method từ danh sách methods hệ thống: Property-Set, Obj-Save, Obj-Open, Connect-REST, Connect-SQL, Call-Activity, Page-New, Page-Remove...
4. WHEN người dùng chọn một Method, THE Activity_Designer SHALL hiển thị form Parameters tương ứng với Method đó.
5. THE Activity_Designer SHALL hỗ trợ cấu hình Parameters tab (input parameters) và Pages & Classes tab (khai báo page references).
6. THE Activity_Designer SHALL lưu thành JSON payload tương thích với `Rule-Obj-Activity` schema.

---

### Yêu Cầu G7: Rule-Obj-Activity — Activity

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa chuỗi xử lý tuần tự (sequential steps) gọi các method nội bộ. Activity là cơ chế scripting chính — tương đương stored procedure nhưng chạy trong JVM. Dùng cho logic phức tạp không thể biểu diễn bằng Data Transform hay Decision.

> **Tham khảo Pega — Activity Instance List & Designer:**
![Activity Designer — Phần trên: Description, Parameters table](../../../screenshots/70-activity-designer-top.png)
![Activity Designer — Rule "pxExecuteAgent" hiển thị: Description, Parameters table (Name, ID, Data type, Required)](../../../screenshots/45-activity-designer-forced.png)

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

### O7: Rule-Obj-Activity — Activity (Production-Ready)

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Logic
**Pega Equivalent:** `Rule-Obj-Activity` (Records > Process > Activity)
**React Component:** `<ActivityDesigner />`
**Route:** `/studio/rule/Rule-Obj-Activity/{id}`

#### O7-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Activity",
  "description": "",
  "steps": [
    {
      "stepNumber": 1,
      "label": "Load customer data",
      "method": "Obj-Open-By-Handle",
      "methodPage": "CustomerPage",
      "parameters": {
        "pxObjClass": "Data-Customer",
        "pyHandle": "DATA-CUSTOMER .CustomerID"
      },
      "whenCondition": null,
      "loopType": "NONE",
      "loopPage": null,
      "loopCount": null,
      "loopCondition": null,
      "loopMaxIterations": 1000,
      "continueOnError": false,
      "label": "Load Customer"
    },
    {
      "stepNumber": 2,
      "label": "Set status",
      "method": "Property-Set",
      "methodPage": "",
      "parameters": {
        "propertyName": ".pyStatusWork",
        "propertyValue": "Open"
      },
      "whenCondition": ".CustomerType == \"VIP\"",
      "loopType": "PAGE_LIST",
      "loopPage": ".Addresses",
      "loopCount": null,
      "loopCondition": null,
      "loopMaxIterations": 100,
      "continueOnError": true,
      "label": "Update addresses"
    }
  ],
  "parameters": [
    { "name": "CustomerID", "direction": "IN", "dataType": "TEXT", "required": true, "defaultValue": null }
  ],
  "pagesAndClasses": [
    { "pageName": "CustomerPage", "className": "Data-Customer", "mode": "READ_WRITE" }
  ],
  "methodCatalog": "STANDARD",
  "pxObjClass": "Rule-Obj-Activity"
}
```

#### O7-B: Designer Screen — Tab-by-Tab Layout

**Tab 1: Steps (giao diện chính — Step Table Editor)**

*Layout: Bảng lớn chiếm toàn bộ, expandable rows*

- **Bảng Steps (DataGrid):**
  - Cột 1: **#** (step number, auto-increment, 40px)
  - Cột 2: **Label** (Text input, 150px)
  - Cột 3: **Method** (Dropdown autocomplete, 200px) — danh sách ~60 bu
ilt-in methods
  - Cột 4: **Method Page** (Text input, 150px) — page context
  - Cột 5: **When** (Expression input, 200px) — điều kiện thực thi
  - Cột 6: **Loop** (Dropdown: None / Page List / Page Group / Count / Condition, 120px)
  - Cột 7: **Continue on Error** (Checkbox, 40px)
- **Expand row (click ▶):** Hiển thị panel chi tiết:
  - Parameters table: Name, Value (dynamic input theo method)
  - Loop config: Loop Page, Max Iterations, Loop Condition
  - Error handling: Continue on Error toggle, Error handler activity
- **Toolbar:**
  - "+ Add Step" (append), "Insert Step Above", "Insert Step Below"
  - "Delete Step", "Move Up", "Move Down"
  - "Copy Step", "Paste Step"
- **Method Picker Dialog:** Khi click Method cell → modal với:
  - Search bar, Category filter (Property, Object, Flow, Connect, Utility, Custom)
  - Method list: Name, Description, Parameters preview
  - "Select" button

**Tab 2: Pages & Classes**
- Bảng: Page Name, Class Name, Mode (READ_ONLY / READ_WRITE / WRITE_ONLY)
- "+ Add Page" button
- Class picker (autocomplete từ Rule-Obj-Class)

**Tab 3: Parameters**
- Bảng: Name, Direction (IN / OUT / IN_OUT), Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 4: Security**
- Privilege (RuleReference picker)
- Access When (RuleReference picker)
- "Run as requestor" toggle

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O7-C: Validation Rules

1. Phải có ≥ 1 step
2. Mỗi step phải có method (không được để trống)
3. Method phải tồn tại trong method catalog
4. Loop Page phải tồn tại trong Pages & Classes nếu loopType = PAGE_LIST hoặc PAGE_GROUP
5. Parameters phải khớp với method signature
6. Step numbers phải liên tục (1, 2, 3...)
7. Pages & Classes: pageName phải unique, className phải tồn tại

---

## Design

# Rule-Obj-Activity — Activity Steps, Methods, Execution

> Extracted from design.md §10. Module: `pega-workflow`

## Rule Type
- `rule_type`: `Rule-Obj-Activity`
- `applies_to`: any class

## Java Records

```java
// vn.com.fecredit.bpm.workflow.activity
public sealed interface ActivityStep permits
    PropertySetStep, ObjSaveStep, ObjDeleteStep, ObjOpenStep,
    ConnectorCallStep, PageNewStep, PageRemoveStep,
    CallActivityStep, BranchStep, LoopStep {

    String whenCondition();   // skip step if false
    String jumpCondition();   // jump to step N on error

    record PropertySetStep(String target, String expression,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record ObjSaveStep(String pageName, boolean writeNow,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record ObjDeleteStep(String pageName,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record ObjOpenStep(String className, String pageName, Map<String, String> keys,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record ConnectorCallStep(String connectorRule, String dataTransformIn, String dataTransformOut,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record PageNewStep(String pageName, String className,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record PageRemoveStep(String pageName,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record CallActivityStep(String activityRule, Map<String, String> parameterMapping,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record BranchStep(String whenRule, List<ActivityStep> trueSteps, List<ActivityStep> falseSteps,
        String whenCondition, String jumpCondition) implements ActivityStep {}
    record LoopStep(String pageListRef, List<ActivityStep> bodySteps,
        String whenCondition, String jumpCondition) implements ActivityStep {}
}

public record ActivityParameter(String name, String type, ParameterMode mode) {}
public enum ParameterMode { IN, OUT, IN_OUT }

public interface ActivityExecutionService {
    ActivityResult execute(String activityRule, String className, Map<String, Object> params);
    CompletableFuture<ActivityResult> executeAsync(String activityRule, String className, Map<String, Object> params);
}

public record ActivityResult(boolean success, Map<String, Object> outputs, List<StepResult> stepResults) {}
public record StepResult(int stepNumber, String status, Duration duration, String error) {}
// status: SUCCESS, FAIL, SKIP, JUMP
```

## Designer Screen
- Step grid: step number, method, target, expression, when condition
- Parameter editor: name, type, mode (IN/OUT/IN_OUT)
- Step types: Property-Set, Obj-Save, Obj-Delete, Obj-Open, Connect-*, Page-New, Page-Remove, Call, Branch, Loop


---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

| Target Rule | Mechanism | Data Flow | Error Handling |
|-------------|-----------|-----------|----------------|
| **Activity** | `Call` step with activityName param | IN/OUT parameters mapped by name. Child Activity shares parent clipboard. | Child failure → parent step FAIL. `jumpToStep` redirects if configured. |
| **DataTransform** | `Apply-DataTransform` step | Current clipboard page passed as context. DT modifies properties in-place. | DT error → step FAIL. Properties may be partially modified. |
| **Connector REST** | `Connect-REST` step | Request mapping builds HTTP request from clipboard. Response mapping writes back. | Timeout → step FAIL (Resilience4j TimeLimiter). Circuit breaker OPEN → 503. |
| **Connector SQL** | `Connect-SQL` step | Parameter binding from clipboard properties. ResultSet mapped to page/pageList. | SQL error → step FAIL. Connection pool exhaustion → timeout. |
| **When Rule** | `Branch` step with whenRule ref | Clipboard properties evaluated against When conditions. Returns boolean. | When Rule not found → step FAIL. Invalid expression → false. |
| **DataPage** | `Page-Load` step | DataPage name resolved, data loaded into clipboard page. | DataPage source fails → empty page returned, warning logged. |

### Inbound (Called By)

| Caller | When | Context |
|--------|------|---------|
| **Flow** (UtilityShape) | Flow reaches UtilityShape | Case clipboard as context. Activity executes synchronously. |
| **Flow** (RunInBackgroundShape) | Async execution | Separate Virtual Thread. Fire-and-forget or wait. |
| **FlowAction** | Pre/post processing on assignment submit | Case clipboard. Pre runs before flow advance, post runs after. |
| **Declare Trigger** | On case save/delete (BEFORE or AFTER) | BEFORE: same transaction, can cancel. AFTER: separate transaction. |
| **Declare OnChange** | Property value changes | Synchronous in same transaction. Watched properties trigger. |
| **SLA Escalation** | Goal/deadline/passed-deadline exceeded | RunActivity action in escalation config. Case context. |
| **Strategy** | Custom scoring component | Candidate data as input. Score as output. |
| **Agent** (Agentic AI) | Tool execution in agent loop | Agent provides tool input. Activity returns tool output. |

### Error Handling
- `continueOnError=true` on step → next step executes despite failure
- `continueOnError=false` (default) → Activity aborts, status=FAIL
- `jumpToStep` on error → redirects to specified step number (exception handling)
- Nested Activity failure propagates to parent unless caught

### Performance
- **Guardrail**: Max 30 steps per Activity (Pega best practice)
- Prefer DataTransform over Activity for simple property mapping
- Use `RunInBackgroundShape` for long-running Activities (async Virtual Thread)
- Activity with Java step triggers guardrail warning

### E2E Test Coverage
- `features/cross-rule/activity-calls-rules.feature` — 5 scenarios
- `features/cross-rule/integration-chain.feature` — Activity in connector chains
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-activity-cross-rule.feature`

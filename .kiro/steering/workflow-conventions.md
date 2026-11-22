# Workflow & Flow Engine Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-workflow`, dựa trên mô hình Flow Engine của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega phân biệt rõ 2 tầng:
- **Case Lifecycle** (Stage → Process → Step): Định nghĩa trong `pega-case`, mô tả *giai đoạn nghiệp vụ* của case.
- **Flow** (Flow Definition → Flow Shapes → Connectors): Định nghĩa trong `pega-workflow`, mô tả *luồng xử lý chi tiết* bên trong mỗi Process. Khi user click vào một Process trên Case Type Designer, Flow Designer mở ra hiển thị flow diagram.

## 2. Flow Definition Schema

### 2.1. Entity `FlowDefinition`
Lưu blueprint của một flow (tương đương Pega Flow Rule).

| Field | Type | Mô tả |
|-------|------|-------|
| `id` | UUID | Primary key |
| `flow_name` | String | Tên flow (unique trong case type) |
| `case_type_id` | UUID | FK → `CaseTypeDefinition` |
| `stage_id` | String | Stage chứa flow này |
| `process_name` | String | Process mà flow thuộc về |
| `version` | Integer | Phiên bản flow |
| `status` | Enum | `DRAFT`, `CHECKED_IN`, `ACTIVE`, `DEPRECATED` |
| `shapes` | JSONB | Danh sách Flow Shapes (nodes) |
| `connectors` | JSONB | Danh sách Connectors (edges) |
| `created_by` | String | Người tạo |
| `updated_at` | Timestamp | Lần cập nhật cuối |

### 2.2. Flow Shapes (Nodes) — 41 shapes per Pega '25

Source: Pega Platform '25 Official Documentation — "Process shapes" (updated Mar 13, 2026).

All shapes are defined as records in the `FlowShape` sealed interface at
`vn.com.fecredit.bpm.workflow.domain.FlowShape`.

**General/Core (19 shapes):**

| Shape | Description | Dev Studio Only |
|-------|-------------|-----------------|
| StartShape | Designates the start of the Process | No |
| EndShape | Designates the end of the Process | No |
| AssignmentShape | Creates a task in a Work Queue or Worklist | No |
| DecisionShape | Evaluates expression to determine next step | No |
| SubprocessShape | Calls another Process from the current Process | No |
| AnnotationShape | Adds notes/comments without affecting execution | No |
| SwimlaneShape | Groups shapes by organizational unit | Yes |
| UtilityShape | Calls an activity or Automation | Yes |
| IntegratorShape | Connects to external system synchronously | Yes |
| SplitJoinShape | Creates parallel subprocesses that rejoin | Yes |
| SplitForEachShape | Iterates subprocess over a page list | Yes |
| AssignmentServiceShape | Routes assignment to external system | Yes |
| AssignToRobotQueueShape | Routes to robotic work queue (RPA) | Yes |
| QuestionShape | Asks single question | Yes |
| QuestionPageShape | Asks group of related questions | Yes |
| QuestionnaireShape | Runs a questionnaire child Case | No |
| LoadDataPageShape | Preloads a Data Page | Yes |
| SaveDataPageShape | Saves Case data to a Data Page | Yes |
| RunInBackgroundShape | Runs activity asynchronously via queue processor | No |

**Automation Smart Shapes (18 shapes):**

| Shape | Description |
|-------|-------------|
| AgentShape | Runs GenAI-powered Agent Rule |
| ApprovalShape | Routes Case for approval |
| AttachContentShape | Attaches file/URL to Case |
| ChangeToStageShape | Moves Case to specific Stage |
| ChangeToNextStageShape | Moves Case to next Stage |
| ChangeToPreviousStageShape | Moves Case to previous Stage |
| GenAIConnectShape | Calls Generative AI Rule |
| CreateCaseShape | Creates child or top-level Case |
| CreatePDFShape | Creates PDF from section |
| GenerateDocumentShape | Generates document from Case data |
| PostToPulseShape | Posts message to Pulse stream |
| PushNotificationShape | Sends push notification |
| RunDataTransformShape | Calls Data Transform |
| SearchDuplicateCasesShape | Finds similar Cases |
| SendEmailShape | Sends email via Correspondence |
| SendNotificationShape | Sends notification via channels |
| UpdateCaseShape | Updates selected Case data |
| WaitShape | Pauses until condition met or timeout |

**Conversation Shapes (4 shapes):**

| Shape | Description |
|-------|-------------|
| AskQuestionShape | Asks user a question in chatbot format |
| SendMessageShape | Displays text message to user |
| ConversationFlowShape | Starts another conversation process |
| CustomEventShape | Fires custom client-side event |

**Important notes:**
- Tickets are NOT shapes — they are icons/markers on Assignment shapes
- Automation shapes only available for Work- class processes
- GenAI shapes require `EnableGenerativeAI` toggle
- Conversation shapes only for conversation-type flows
Mỗi shape là một node trong flow diagram, lưu trong JSONB `shapes`:

```java
sealed interface FlowShape permits
    // === General Shapes (11) ===
    StartShape, EndShape, AssignmentShape, DecisionShape,
    SubFlowShape, AutomationShape, SplitShape, JoinShape,
    NotificationShape, UtilityShape, SwimlaneShape, AnnotationShape,
    // === Automation Smart Shapes (21) ===
    ApprovalShape, SendEmailShape, SendNotificationShape, CreateCaseShape,
    RunDataTransformShape, ChangeToStageShape, ChangeToNextStageShape,
    ChangeToPrevStageShape, WaitShape, PostToPulseShape, AttachContentShape,
    CreatePdfShape, GenerateDocumentShape, SearchDuplicatesShape,
    UpdateCaseShape, PushNotificationShape, LoadDataPageShape,
    SaveDataPageShape, RunInBackgroundShape, AgentShape, GenAIConnectShape,
    // === Integration Shapes (3) ===
    IntegratorShape, SplitForEachShape, QuestionnaireShape,
    // === System Shapes (2) ===
    TicketShape, PersistCaseShape,
    // === Conversation Shapes (4) — xem §11 ===
    AskQuestionShape, SendMessageShape, ConversationFlowShape, CustomEventShape {

    // ─── General Shapes ───

    record StartShape(String shapeId, String label) implements FlowShape {}

    record EndShape(String shapeId, String label, String status) implements FlowShape {}

    record AssignmentShape(
        String shapeId, String label,
        String assignTo,            // operator ID hoặc work queue
        String viewId,              // form hiển thị
        String instructionText,
        String flowActionId         // FK → FlowActionDefinition (nullable)
    ) implements FlowShape {}

    record DecisionShape(
        String shapeId, String label,
        String whenExpression       // biểu thức điều kiện
    ) implements FlowShape {}

    record SubFlowShape(
        String shapeId, String label,
        String targetFlowId         // FK → FlowDefinition khác
    ) implements FlowShape {}

    record AutomationShape(
        String shapeId, String label,
        String activityName,        // tên activity/service cần gọi
        Map<String, String> inputMapping,
        Map<String, String> outputMapping
    ) implements FlowShape {}

    record SplitShape(
        String shapeId, String label,
        SplitType splitType         // AND (parallel) hoặc OR (any)
    ) implements FlowShape {}

    record JoinShape(
        String shapeId, String label,
        JoinType joinType           // AND (wait all) hoặc OR (wait any)
    ) implements FlowShape {}

    record NotificationShape(
        String shapeId, String label,
        String templateId,
        String recipientExpression
    ) implements FlowShape {}

    record UtilityShape(
        String shapeId, String label,
        String utilityType,         // "SET_PROPERTY", "PAGE_TRANSFORM", "CALL_API"
        Map<String, String> parameters
    ) implements FlowShape {}

    record SwimlaneShape(
        String shapeId, String label,
        String roleName             // role/team chịu trách nhiệm
    ) implements FlowShape {}

    record AnnotationShape(
        String shapeId, String label,
        String annotationText       // ghi chú trên flow diagram
    ) implements FlowShape {}

    // ─── Automation Smart Shapes ───

    record ApprovalShape(
        String shapeId, String label,
        String approverExpression,  // property path → operator/queue
        ApprovalMode approvalMode,  // SINGLE, ALL_MUST_APPROVE, MAJORITY
        String viewId,              // form phê duyệt
        String onRejectStage        // nullable — stage chuyển khi reject
    ) implements FlowShape {}

    record SendEmailShape(
        String shapeId, String label,
        String correspondenceId,    // FK → CorrespondenceDefinition
        String toExpression,        // recipient property path
        String ccExpression,        // nullable
        String bccExpression        // nullable
    ) implements FlowShape {}

    record SendNotificationShape(
        String shapeId, String label,
        String templateId,          // FK → NotificationTemplate
        String recipientExpression
    ) implements FlowShape {}

    record CreateCaseShape(
        String shapeId, String label,
        String childCaseTypeId,     // FK → CaseTypeDefinition
        String dataTransformId,     // nullable — init data cho child case
        PropagationMode propagation // NONE, PARENT_TO_CHILD, BIDIRECTIONAL
    ) implements FlowShape {}

    record RunDataTransformShape(
        String shapeId, String label,
        String dataTransformId      // FK → DataTransformDefinition
    ) implements FlowShape {}

    record ChangeToStageShape(
        String shapeId, String label,
        String targetStageName      // tên stage đích
    ) implements FlowShape {}

    record ChangeToNextStageShape(
        String shapeId, String label
    ) implements FlowShape {}

    record ChangeToPrevStageShape(
        String shapeId, String label
    ) implements FlowShape {}

    record WaitShape(
        String shapeId, String label,
        WaitCondition waitCondition
    ) implements FlowShape {}

    record PostToPulseShape(
        String shapeId, String label,
        String messageExpression,   // nội dung message
        List<String> mentionExpressions // nullable — @mention operators
    ) implements FlowShape {}

    record AttachContentShape(
        String shapeId, String label,
        String sourceExpression,    // property path chứa file/content
        String attachmentCategory   // VD: "Document", "Evidence", "Correspondence"
    ) implements FlowShape {}

    record CreatePdfShape(
        String shapeId, String label,
        String correspondenceId,    // FK → CorrespondenceDefinition (template)
        String outputPropertyPath   // property path lưu PDF output
    ) implements FlowShape {}

    record GenerateDocumentShape(
        String shapeId, String label,
        String templateId,          // FK → document template
        String outputPropertyPath,
        String documentFormat       // PDF, DOCX, HTML
    ) implements FlowShape {}

    record SearchDuplicatesShape(
        String shapeId, String label,
        String caseMatchRuleId,     // FK → CaseMatchDefinition
        String resultPropertyPath   // property path lưu danh sách duplicates
    ) implements FlowShape {}

    record UpdateCaseShape(
        String shapeId, String label,
        String targetCaseExpression, // property path → case ID cần update
        String dataTransformId       // FK → DataTransformDefinition
    ) implements FlowShape {}

    record PushNotificationShape(
        String shapeId, String label,
        String templateId,
        String recipientExpression,
        String deepLinkUrl          // nullable — URL mở khi tap notification
    ) implements FlowShape {}

    record LoadDataPageShape(
        String shapeId, String label,
        String dataPageName         // VD: "D_CustomerList"
    ) implements FlowShape {}

    record SaveDataPageShape(
        String shapeId, String label,
        String dataPageName
    ) implements FlowShape {}

    record RunInBackgroundShape(
        String shapeId, String label,
        String activityName,
        Map<String, String> parameters,
        boolean asyncExecution      // true = fire-and-forget
    ) implements FlowShape {}

    record AgentShape(
        String shapeId, String label,
        String agentDefinitionId,   // FK → AgentDefinition (pega-agentic)
        boolean requireHumanReview  // true = pause cho human-in-the-loop
    ) implements FlowShape {}

    record GenAIConnectShape(
        String shapeId, String label,
        String modelProvider,       // VD: "openai", "anthropic"
        String modelName,           // VD: "gpt-4o"
        String promptTemplate,      // prompt với {{property}} placeholders
        String outputPropertyPath   // property path lưu LLM response
    ) implements FlowShape {}

    // ─── Integration Shapes ───

    record IntegratorShape(
        String shapeId, String label,
        String connectorId,         // FK → ConnectorDefinition
        Map<String, String> inputMapping,
        Map<String, String> outputMapping
    ) implements FlowShape {}

    record SplitForEachShape(
        String shapeId, String label,
        String iteratorPropertyPath, // PAGE_LIST property to iterate
        String subFlowId            // FK → FlowDefinition chạy cho mỗi item
    ) implements FlowShape {}

    record QuestionnaireShape(
        String shapeId, String label,
        String questionnaireId,     // FK → questionnaire definition
        String responsePropertyPath
    ) implements FlowShape {}

    // ─── System Shapes ───

    record TicketShape(
        String shapeId, String label,
        String ticketName           // named checkpoint — flow có thể jump đến đây
    ) implements FlowShape {}

    record PersistCaseShape(
        String shapeId, String label // force save case data tại thời điểm này
    ) implements FlowShape {}
}

enum SplitType { AND, OR }
enum JoinType { AND, OR }
enum ApprovalMode { SINGLE, ALL_MUST_APPROVE, MAJORITY }

sealed interface WaitCondition permits
    WaitForDuration, WaitForDateTime, WaitForCaseStatus, WaitForEvent {
    record WaitForDuration(int value, String unit) implements WaitCondition {}       // VD: 2 HOURS
    record WaitForDateTime(String dateTimeExpression) implements WaitCondition {}    // property path → Instant
    record WaitForCaseStatus(String caseId, String targetStatus) implements WaitCondition {}
    record WaitForEvent(String eventName) implements WaitCondition {}
}
```

### 2.3. Connectors (Edges)
Mỗi connector nối 2 shapes (hoặc có thể detached), lưu trong JSONB `connectors`:

```java
record FlowConnector(
    String connectorId,
    String fromShapeId,         // nullable — null khi detached (free-floating)
    String fromPort,            // port key: "top-l", "top-c", "top-r", etc. (nullable)
    Double fromFreeX,           // free position khi detached (nullable)
    Double fromFreeY,
    String toShapeId,           // nullable — null khi detached
    String toPort,              // port key (nullable)
    Double toFreeX,
    Double toFreeY,
    // ── Condition & routing ──
    String conditionType,       // ALWAYS, ELSE, RESULT, WHEN, PERCENTAGE (nullable)
    String whenRule,            // When Rule reference khi conditionType=WHEN (nullable)
    String result,              // return value khi conditionType=RESULT (nullable)
    // ── Assignment connector ──
    String flowActionName,      // Flow Action reference — cho Assignment connectors (nullable)
    Integer likelihood,         // expected % (1-100) — thứ tự đánh giá (nullable)
    // ── Common ──
    String label,               // nhãn hiển thị trên mũi tên
    Boolean isDefault,          // true nếu là nhánh default/otherwise (nullable)
    String auditNote,           // Rule reference cho audit trail message (nullable)
    String dataTransformName    // Data Transform để set properties khi advance qua connector (nullable)
) {}
```

**Set Properties trên connector** (per Pega '25 "Connecting shapes in a Process"):
- Khi advance qua connector, có thể set properties bằng 1 trong 2 cách (mutually exclusive):
  - **Explicit**: Danh sách property=value pairs (`setProperties` field)
  - **Data Transform**: Tham chiếu Data Transform rule (`dataTransformName` field)
- UI hiển thị radio choice, chỉ 1 trong 2 hiện ra tại 1 thời điểm.
- Khi có set properties, connector hiển thị Clipboard icon trên canvas.

Quy tắc:
- `StartShape` chỉ có connector đi ra, không có connector đi vào.
- `EndShape` chỉ có connector đi vào, không có connector đi ra.
- `DecisionShape` phải có ≥ 2 connectors đi ra, mỗi connector có `whenExpression`. Connector cuối cùng (order cao nhất) có thể để `whenExpression = null` làm nhánh `Otherwise`.
- `SplitJoinShape` có nhiều connectors đi ra (mỗi nhánh song song) và đi vào (hội tụ).
- Mỗi shape có **12 connection ports** (3 per side: top, right, bottom, left).
- Connector endpoints **có thể kéo thả** (drag) để chuyển từ shape này sang shape khác mà không cần xóa.
- Connector endpoints **có thể tách rời** (detach) — hiển thị dạng dashed line khi một đầu không gắn vào shape.
- Connector hiển thị **mũi tên rõ ràng** ở đầu target để chỉ hướng.
- Shape **có thể thay đổi kích thước** (resize) — kéo handle ở góc dưới phải. Minimum: 100×48, default: 140×56.

## 3. Flow Execution Engine

### 3.1. Entity `FlowInstance`
Khi case chạy đến một Process, tạo `FlowInstance`:

| Field | Type | Mô tả |
|-------|------|-------|
| `id` | UUID | Primary key |
| `flow_definition_id` | UUID | FK → `FlowDefinition` |
| `case_instance_id` | String | FK → `CaseInstance` (VD: `C-10001`) |
| `current_shape_ids` | JSONB | Danh sách shape đang active (hỗ trợ parallel) |
| `status` | Enum | `RUNNING`, `PAUSED`, `COMPLETED`, `FAILED` |
| `flow_data` | JSONB | Dữ liệu cục bộ của flow (local variables) |
| `started_at` | Timestamp | Thời điểm bắt đầu |
| `completed_at` | Timestamp | Thời điểm kết thúc (nullable) |

### 3.2. Execution Algorithm
```
1. Bắt đầu tại StartShape → đánh dấu active
2. Evaluate connectors đi ra từ shape hiện tại (theo order)
3. Xác định shape tiếp theo:
   - Unconditional connector → đi thẳng
   - Decision → evaluate whenExpression, chọn connector đầu tiên match
   - Split AND → activate TẤT CẢ connectors đi ra (parallel tokens)
   - Split OR → activate TẤT CẢ nhưng chỉ cần 1 hoàn thành
4. Tại shape mới:
   - AssignmentShape → tạo Assignment, PAUSE flow (chờ user)
   - AutomationShape → gọi service, tự động advance
   - SubFlowShape → tạo FlowInstance con, PAUSE flow cha
   - JoinShape AND → chờ TẤT CẢ tokens đến, rồi advance
   - JoinShape OR → advance ngay khi token ĐẦU TIÊN đến
   - EndShape → đánh dấu FlowInstance COMPLETED
5. Lặp lại từ bước 2
```

### 3.3. Token-based Parallel Execution
Khi gặp `SplitShape`, engine tạo nhiều **flow tokens** (mỗi token đại diện một nhánh song song):

```java
record FlowToken(
    String tokenId,
    String currentShapeId,
    String parentTokenId,   // null nếu là main token
    TokenStatus status      // ACTIVE, COMPLETED, CANCELLED
) {}
```

`FlowInstance.current_shape_ids` lưu danh sách tất cả active tokens.

## 4. Gateway Types (Chi tiết)

| Gateway | Pega tương đương | Hành vi |
|---------|------------------|---------|
| `SplitShape(AND)` | Fork (AND-Split) | Tạo N nhánh song song, tất cả phải chạy |
| `SplitShape(OR)` | Decision Fork | Tạo N nhánh, chỉ cần 1 hoàn thành |
| `JoinShape(AND)` | Join (AND-Join) | Chờ tất cả nhánh hoàn thành mới tiếp |
| `JoinShape(OR)` | Any Join | Tiếp ngay khi nhánh đầu tiên xong, cancel nhánh còn lại |
| `DecisionShape` | Decision (XOR) | Chọn đúng 1 nhánh dựa trên condition |

## 5. SubFlow (Subprocess)

- `SubFlowShape` tham chiếu đến một `FlowDefinition` khác.
- Khi execution đến SubFlowShape → tạo `FlowInstance` con với `case_instance_id` giống flow cha.
- Flow cha PAUSE tại SubFlowShape cho đến khi flow con COMPLETED.
- Flow con có thể truy cập `case_data` của case (shared context).

## 6. Events phát ra

Flow Engine phải publish các domain events:

| Event | Khi nào |
|-------|---------|
| `flow.started` | FlowInstance được tạo |
| `flow.shape.entered` | Execution đến một shape mới |
| `flow.assignment.created` | AssignmentShape tạo Assignment |
| `flow.decision.evaluated` | DecisionShape đánh giá xong, chọn nhánh |
| `flow.split` | SplitShape tạo parallel tokens |
| `flow.join` | JoinShape hội tụ tokens |
| `flow.completed` | FlowInstance hoàn thành |
| `flow.failed` | FlowInstance gặp lỗi |

## 7. Flow Designer UI

### 7.1. Layout
Flow Designer mở khi user click vào tên Process trên Case Type Designer:
- **Canvas chính:** Hiển thị flow diagram dạng node-edge graph (tương tự BPMN viewer).
- **Palette bên trái:** Danh sách shape types có thể kéo thả vào canvas, chia thành 4 nhóm:
  - **General (12):** Start, End, Assignment, Decision, SubFlow, Automation, Split, Join, Notification, Utility, Swimlane, Annotation.
  - **Automation Smart Shapes (21):** Approval, Send Email, Send Notification, Create Case, Run Data Transform, Change to Stage/Next/Prev, Wait, Post to Pulse, Attach Content, Create PDF, Generate Document, Search Duplicates, Update Case, Push Notification, Load/Save Data Page, Run in Background, Agent, GenAI Connect.
  - **Integration (3):** Integrator, Split For Each, Questionnaire.
  - **System (2):** Ticket, Persist Case.
- **Properties Panel bên phải:** Khi click vào shape → hiển thị form cấu hình (tên, routing, view, conditions).
- **Toolbar trên:** Zoom, Undo/Redo, Auto-layout, Validate, Save.

### 7.2. Connector Drawing
- User kéo từ output port của shape A đến input port của shape B để tạo connector.
- Decision shape hiển thị nhiều output ports, mỗi port gắn label condition.
- Connectors hiển thị mũi tên có nhãn.

## 8. Validation Rules

Trước khi save/activate flow, engine phải validate:
- Có đúng 1 `StartShape`.
- Có ít nhất 1 `EndShape`.
- Mọi shape (trừ Start) phải có ≥ 1 connector đi vào.
- Mọi shape (trừ End) phải có ≥ 1 connector đi ra.
- `DecisionShape` phải có ≥ 2 connectors đi ra.
- Mỗi `SplitShape` phải có `JoinShape` tương ứng (matching pair).
- Không có shape bị orphan (không kết nối).
- Không có cycle vô hạn (trừ khi có điều kiện thoát rõ ràng).

## 9. Flow Action Rules

Flow Actions kiểm soát tương tác của user với Assignment. Khi user click nút action trên form (VD: "Submit", "Approve", "Reject"), Flow Action xác định pre-processing, post-processing, và connector routing.

### 9.1. Entity `FlowActionDefinition`

```java
record FlowActionDefinition(
    UUID id,
    String actionName,              // VD: "Submit", "Approve", "Reject", "SaveForLater"
    String flowDefinitionId,        // FK → FlowDefinition
    FlowActionType actionType,      // CONNECTOR, LOCAL
    String connectorLabel,          // label trên connector đi ra từ AssignmentShape (nullable cho LOCAL)
    String viewId,                  // FK → ViewDefinition — form hiển thị khi click action (nullable)
    List<ActionProcessing> preProcessing,   // chạy trước khi advance flow
    List<ActionProcessing> postProcessing,  // chạy sau khi advance flow
    boolean validateForm,           // true = validate form trước khi submit
    String confirmMessage,          // nullable — hiển thị confirm dialog
    ActionStyle style,              // PRIMARY, SECONDARY, DANGER, LINK
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum FlowActionType {
    CONNECTOR,  // advance flow theo connector label tương ứng
    LOCAL       // thực hiện action mà KHÔNG advance flow (VD: Save Draft, Add Note)
}

sealed interface ActionProcessing permits
    RunDataTransformProcessing, RunActivityProcessing, SetPropertyProcessing, RefreshSectionProcessing {

    record RunDataTransformProcessing(String dataTransformId) implements ActionProcessing {}
    record RunActivityProcessing(String activityName, Map<String, String> params) implements ActionProcessing {}
    record SetPropertyProcessing(String propertyPath, String value) implements ActionProcessing {}
    record RefreshSectionProcessing(String sectionId) implements ActionProcessing {}
}

enum ActionStyle { PRIMARY, SECONDARY, DANGER, LINK }
```

### 9.2. Quy tắc
- Mỗi `AssignmentShape` có thể tham chiếu nhiều `FlowActionDefinition` qua `flowActionId`.
- **CONNECTOR actions**: Khi user click → validate form (nếu `validateForm=true`) → chạy `preProcessing` → advance flow theo connector có label khớp `connectorLabel` → chạy `postProcessing`.
- **LOCAL actions**: Khi user click → chạy `preProcessing` → KHÔNG advance flow → chạy `postProcessing`. Dùng cho Save Draft, Add Comment, Refresh Data.
- Flow Designer hiển thị Flow Actions dưới dạng danh sách nút bấm trong properties panel của AssignmentShape.

### 9.3. Events

| Event | Khi nào |
|-------|---------|
| `flow.action.invoked` | User click flow action button |
| `flow.action.preprocessing.completed` | Pre-processing hoàn thành |
| `flow.action.postprocessing.completed` | Post-processing hoàn thành |

## 10. Activity Definition

Activity là rule type cơ bản nhất cho xử lý tuần tự (tương đương Pega Rule-Obj-Activity). Mỗi Activity chứa danh sách Steps, mỗi Step gọi một Method hoặc rule khác.

### 10.1. Entity `ActivityDefinition`

```java
record ActivityDefinition(
    UUID id,
    String activityName,
    String appliesTo,               // class name (VD: "Work-Loan")
    String rulesetName,
    int rulesetVersion,
    ActivityType activityType,      // UTILITY, CONNECT, OBJECT, FLOW
    List<ActivityStep> steps,       // danh sách steps tuần tự (max 30)
    List<ActivityParameter> parameters, // input/output parameters
    boolean isTestable,             // cho phép chạy test từ Designer
    String description,
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum ActivityType {
    UTILITY,    // general-purpose processing
    CONNECT,    // integration-related (gọi connector, parse data)
    OBJECT,     // CRUD operations trên data objects
    FLOW        // được gọi từ flow shapes (AutomationShape, RunInBackgroundShape)
}

record ActivityStep(
    int stepNumber,
    String methodName,              // VD: "Property-Set", "Obj-Save", "Call", "Connect-REST"
    String description,
    Map<String, String> methodParams, // parameters cho method
    String whenCondition,           // nullable — chỉ chạy step khi condition = true
    boolean continueOnError,        // true = tiếp tục step tiếp theo nếu step này lỗi
    String jumpToStep               // nullable — jump đến step khác (Branch)
) {}

record ActivityParameter(
    String paramName,
    String paramType,               // TEXT, INTEGER, BOOLEAN, PAGE, PAGE_LIST
    ParameterDirection direction,   // IN, OUT, IN_OUT
    boolean required,
    String defaultValue             // nullable
) {}

enum ParameterDirection { IN, OUT, IN_OUT }
```

### 10.2. Common Methods

| Method | Mô tả |
|--------|-------|
| `Property-Set` | Gán giá trị cho property |
| `Obj-Save` | Lưu object vào database |
| `Obj-Open` | Mở/load object từ database |
| `Obj-Delete` | Xóa object |
| `Obj-Browse` | Tìm kiếm danh sách objects |
| `Call` | Gọi activity khác |
| `Connect-REST` | Gọi REST connector |
| `Connect-SOAP` | Gọi SOAP connector |
| `Apply-DataTransform` | Chạy Data Transform |
| `Show-Page` | Hiển thị page (cho UI activities) |
| `Activity-Set-Status` | Set return status |
| `Branch` | Nhảy đến step khác (conditional) |
| `Exit-Activity` | Kết thúc activity sớm |
| `Java` | Inline Java code (hạn chế sử dụng — guardrail warning) |

### 10.3. Quy tắc
- Mỗi activity tối đa **30 steps** (Pega guardrail).
- Ưu tiên dùng Data Transform, When Rule, Decision Table thay vì Activity khi có thể.
- Activity chứa Java step sẽ bị **guardrail warning** khi save.
- Activity type `FLOW` chỉ được gọi từ flow shapes, không gọi trực tiếp từ UI.

### 10.4. Events

| Event | Khi nào |
|-------|---------|
| `activity.started` | Activity bắt đầu chạy |
| `activity.completed` | Activity hoàn thành |
| `activity.failed` | Activity gặp lỗi |
| `activity.step.executed` | Một step trong activity được thực thi |

## 11. Conversation Shapes (Chatbot/Messaging Flows)

Pega Infinity '25 hỗ trợ Conversation shapes cho chatbot và messaging channels. Các shapes này dùng trong flows phục vụ kênh conversational (web chat, SMS, voice).

```java
// Bổ sung vào sealed interface FlowShape:

    // === Conversation Shapes (4) ===
    record AskQuestionShape(
        String shapeId, String label,
        String questionText,            // câu hỏi hiển thị cho user
        QuestionType questionType,      // TEXT, SINGLE_CHOICE, MULTI_CHOICE, DATE, NUMBER
        List<String> choices,           // nullable — cho SINGLE_CHOICE/MULTI_CHOICE
        String responsePropertyPath     // property path lưu câu trả lời
    ) implements FlowShape {}

    record SendMessageShape(
        String shapeId, String label,
        String messageTemplate,         // template text với {{property}} placeholders
        String channelType              // nullable — "WEB_CHAT", "SMS", "VOICE", null = all
    ) implements FlowShape {}

    record ConversationFlowShape(
        String shapeId, String label,
        String targetConversationFlowId // FK → FlowDefinition (conversation-type flow)
    ) implements FlowShape {}

    record CustomEventShape(
        String shapeId, String label,
        String eventName,               // tên event tùy chỉnh
        Map<String, String> eventData   // data gửi kèm event
    ) implements FlowShape {}

enum QuestionType { TEXT, SINGLE_CHOICE, MULTI_CHOICE, DATE, NUMBER, BOOLEAN }
```

Quy tắc:
- Conversation shapes chỉ dùng trong flows có `flowType = CONVERSATION` (không dùng trong standard case flows).
- `AskQuestionShape` tạm dừng flow chờ user trả lời (tương tự AssignmentShape nhưng cho chatbot).
- `SendMessageShape` gửi message và tự động advance (không chờ).
- `CustomEventShape` phát event cho external systems (webhook, analytics).

## 12. Screen Flow (Wizard/Sequential Forms)

Screen Flow là flow đặc biệt hiển thị chuỗi forms tuần tự cho user (wizard pattern). Tương đương Pega Screen Flow.

```java
record ScreenFlowDefinition(
    UUID id,
    String screenFlowName,
    String caseTypeId,              // FK → CaseTypeDefinition
    List<ScreenFlowStep> steps,     // danh sách screens tuần tự
    boolean allowBackNavigation,    // cho phép user quay lại step trước
    boolean showProgressBar,        // hiển thị progress indicator
    String completionDataTransformId, // nullable — chạy sau khi hoàn thành tất cả screens
    int version,
    String status
) {}

record ScreenFlowStep(
    int stepOrder,
    String stepName,
    String viewId,                  // FK → ViewDefinition
    String validationRuleId,        // nullable — validate trước khi next
    boolean skippable               // cho phép skip step này
) {}
```

Quy tắc:
- Screen Flow hiển thị progress bar/stepper ở trên cùng.
- User có thể navigate Back/Next giữa các steps (nếu `allowBackNavigation = true`).
- Mỗi step validate form trước khi cho phép Next.
- Khi hoàn thành step cuối → chạy `completionDataTransformId` và advance flow.

## 13. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `FlowDefinition` | Table + JSONB | Metadata columns + `shapes`, `connectors` as JSONB |
| `FlowInstance` | Table + JSONB | Metadata + `current_shape_ids`, `flow_data` as JSONB |
| `FlowActionDefinition` | Table + JSONB | Metadata + `preProcessing`, `postProcessing` as JSONB |
| `ActivityDefinition` | Table + JSONB | Metadata + `steps`, `parameters` as JSONB |
| `ScreenFlowDefinition` | Table + JSONB | Metadata + `steps` as JSONB |

# Agentic AI & GenAI Blueprint Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-agentic`, dựa trên mô hình Pega GenAI Blueprint và Agentic Automation của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega Agentic AI cung cấp 2 khả năng chính:
- **GenAI Blueprint™**: Dùng LLM để tự động sinh Case Type definitions (stages, processes, steps, data model) từ mô tả nghiệp vụ bằng ngôn ngữ tự nhiên.
- **Agentic Automation (GenAI Autopilot™)**: AI agents tự động thực hiện các bước trong workflow (phân tích tài liệu, đề xuất quyết định, tóm tắt case).

Ngoài ra, Pega Infinity '25 cung cấp thêm:
- **GenAI Knowledge Buddy™**: AI assistant giúp user tìm kiếm thông tin từ knowledge base nội bộ (tài liệu, policies, FAQs). Trả lời câu hỏi bằng ngôn ngữ tự nhiên với citations.
- **GenAI Coach™**: AI coaching cho case workers — gợi ý next best action, cảnh báo rủi ro, đề xuất cải thiện quy trình.

## 2. GenAI Blueprint

### 2.1. Blueprint Generation

```java
record BlueprintRequest(
    String businessDescription,     // mô tả nghiệp vụ bằng ngôn ngữ tự nhiên
    String industry,                // nullable — VD: "Banking", "Insurance", "Healthcare"
    String complexity,              // SIMPLE, MODERATE, COMPLEX
    List<String> hints              // gợi ý thêm (nullable)
) {}

record BlueprintResult(
    String suggestedCaseTypeName,
    List<BlueprintStage> stages,
    List<BlueprintDataField> dataFields,
    List<String> assumptions,       // giả định AI đã đưa ra
    double confidenceScore          // 0.0 → 1.0
) {}

record BlueprintStage(
    String stageName,
    StageTransitionType transition, // AUTO, MANUAL, CONDITIONAL
    List<BlueprintProcess> processes
) {}

record BlueprintProcess(
    String processName,
    List<BlueprintStep> steps
) {}

record BlueprintStep(
    String stepName,
    StepType stepType,              // COLLECT_INFO, APPROVAL, AUTOMATION, NOTIFICATION, DECISION
    String description
) {}

record BlueprintDataField(
    String fieldName,
    String fieldType,               // TEXT, INTEGER, DATE, BOOLEAN, etc.
    String mode,                    // SINGLE, LIST, PAGE, PAGE_LIST
    boolean required,
    String description
) {}

enum StepType { COLLECT_INFO, APPROVAL, AUTOMATION, NOTIFICATION, DECISION, SUBPROCESS }
```

### 2.2. Blueprint → Case Type Conversion
Sau khi user review và chỉnh sửa blueprint, convert thành `CaseTypeDefinition`:
- Mỗi `BlueprintStage` → Stage trong Case Type.
- Mỗi `BlueprintProcess` → Process + `FlowDefinition`.
- Mỗi `BlueprintStep` → FlowShape tương ứng (AssignmentShape, AutomationShape, DecisionShape...).
- Mỗi `BlueprintDataField` → `PropertyDefinition` trong Data Model.

## 3. Agentic Automation

### 3.1. Agent Definition

```java
record AgentDefinition(
    UUID id,
    String agentName,
    String description,
    AgentType agentType,
    String modelProvider,           // VD: "openai", "anthropic", "google"
    String modelName,               // VD: "gpt-4o", "claude-3.5-sonnet"
    String systemPrompt,
    List<AgentTool> tools,          // tools agent có thể gọi
    AgentTrigger trigger,
    int maxIterations,              // giới hạn vòng lặp agent
    int version,
    String status
) {}

enum AgentType {
    DOCUMENT_ANALYZER,      // phân tích tài liệu đính kèm
    CASE_SUMMARIZER,        // tóm tắt case
    DECISION_ADVISOR,       // đề xuất quyết định
    DATA_EXTRACTOR,         // trích xuất dữ liệu từ text/document
    ROUTING_OPTIMIZER,      // đề xuất routing tối ưu
    CUSTOM                  // agent tùy chỉnh
}
```

### 3.2. Agent Tools

```java
sealed interface AgentTool permits
    CaseDataTool, ConnectorTool, DecisionTool, SearchTool, CustomTool {

    record CaseDataTool(
        String toolName,
        CaseDataAction action   // READ_PROPERTY, SET_PROPERTY, GET_HISTORY
    ) implements AgentTool {}

    record ConnectorTool(
        String toolName,
        String connectorId      // FK → ConnectorDefinition
    ) implements AgentTool {}

    record DecisionTool(
        String toolName,
        String decisionRuleId   // FK → DecisionTable/Tree
    ) implements AgentTool {}

    record SearchTool(
        String toolName,
        String reportId         // FK → ReportDefinition
    ) implements AgentTool {}

    record CustomTool(
        String toolName,
        String activityName,
        String inputSchema,     // JSON Schema
        String outputSchema
    ) implements AgentTool {}
}

enum CaseDataAction { READ_PROPERTY, SET_PROPERTY, GET_HISTORY, GET_ATTACHMENTS }
```

### 3.3. Agent Trigger

```java
sealed interface AgentTrigger permits
    FlowTrigger, EventTrigger, ScheduleTrigger, ManualTrigger {

    record FlowTrigger(String shapeId) implements AgentTrigger {}
    record EventTrigger(String eventName) implements AgentTrigger {}
    record ScheduleTrigger(String cronExpression) implements AgentTrigger {}
    record ManualTrigger() implements AgentTrigger {}
}
```

### 3.4. Agent Execution (Runtime)

```java
record AgentExecution(
    UUID id,
    UUID agentDefinitionId,
    String caseInstanceId,          // nullable
    String flowInstanceId,          // nullable
    Instant startedAt,
    Instant completedAt,
    AgentExecutionStatus status,    // RUNNING, COMPLETED, FAILED, TIMEOUT
    List<AgentStep> steps,          // log từng bước agent thực hiện
    String finalOutput,             // kết quả cuối cùng
    int totalTokensUsed,
    String errorMessage             // nullable
) {}

record AgentStep(
    int stepNumber,
    String thought,                 // reasoning của agent
    String toolUsed,                // nullable — tool đã gọi
    String toolInput,               // nullable
    String toolOutput,              // nullable
    Instant timestamp
) {}

enum AgentExecutionStatus { RUNNING, COMPLETED, FAILED, TIMEOUT }
```

## 4. Human-in-the-Loop

Agent có thể yêu cầu human review trước khi thực hiện action quan trọng:

```java
record HumanReviewRequest(
    UUID id,
    UUID agentExecutionId,
    String question,                // câu hỏi cho user
    List<String> suggestedOptions,  // gợi ý trả lời
    String context,                 // thông tin bổ sung
    HumanReviewStatus status,       // PENDING, APPROVED, REJECTED, MODIFIED
    String userResponse,            // nullable — phản hồi của user
    String respondedBy              // nullable — operator ID
) {}

enum HumanReviewStatus { PENDING, APPROVED, REJECTED, MODIFIED }
```

Khi agent gặp bước cần review → tạo `HumanReviewRequest`, PAUSE execution, chờ user phản hồi.

## 5. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `AgentDefinition` | Table + JSONB | Metadata + `tools`, `trigger`, `systemPrompt` as JSONB |
| `AgentExecution` | Table + JSONB | Metadata + `steps` as JSONB |
| `HumanReviewRequest` | Table | Tất cả columns |
| `BlueprintResult` | Table + JSONB | Cached blueprint results |

## 6. Events phát ra

| Event | Khi nào |
|-------|---------|
| `agent.started` | Agent bắt đầu chạy |
| `agent.step.completed` | Agent hoàn thành 1 bước |
| `agent.review.requested` | Agent yêu cầu human review |
| `agent.completed` | Agent hoàn thành |
| `agent.failed` | Agent gặp lỗi |
| `blueprint.generated` | Blueprint được sinh từ mô tả |
| `blueprint.converted` | Blueprint được convert thành Case Type |

## 7. Agentic AI Designer UI

### 7.1. Blueprint Generator
- **Input:** Text area cho mô tả nghiệp vụ, dropdown chọn industry.
- **Output:** Hiển thị trực quan Case Type preview (stages, processes, data fields).
- **Edit mode:** User chỉnh sửa blueprint trước khi convert.
- **Convert button:** Tạo Case Type từ blueprint.

### 7.2. Agent Builder
- **Agent list:** Danh sách agents, filter theo type/status.
- **Agent editor:** Cấu hình model, system prompt, tools, trigger.
- **Tool picker:** Chọn tools từ danh sách available (case data, connectors, decisions).
- **Test panel:** Chạy thử agent với sample case data.

### 7.3. Execution Monitor
- **Execution log:** Hiển thị từng step (thought → tool → output).
- **Human review queue:** Danh sách review requests đang chờ.
- **Token usage:** Thống kê token consumption.

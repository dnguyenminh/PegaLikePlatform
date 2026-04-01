# Rule-Agentic — AI Agent, GenAI Blueprint, Copilot

## Requirements

### Yêu Cầu A10: Nhóm 9 — AI & Generative Features (2 Rule Types)

**User Story:** Là một AI Engineer, tôi muốn định nghĩa AI Agent và Adaptive Model bằng metadata, để tích hợp AI vào quy trình nghiệp vụ mà không cần deploy model riêng.

> **Tham khảo Pega — GenAI & Adaptive Model:**
![Tool Instance List — Danh sách các AI Tool rules](../../../screenshots/204-tool-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Agentic-Copilot` — Định nghĩa AI Persona với persona type (REVIEWER, ASSISTANT, ADVISOR), llmProvider (OpenAI, Anthropic, Google, Azure, AWS Bedrock), temperature, systemPrompt, availableTools list, và tracingEnabled flag.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-AdaptiveModel` — Mô hình AI học máy với contextClass, predictors (property, type: NUMERIC/SYMBOLIC), outcomes (positive/negative lists), và performanceMetric (AUC, F1, ACCURACY).

---

### Yêu Cầu C14: GenAI Blueprint Designer

**User Story:** Là một Citizen Developer, tôi muốn có màn hình tạo ứng dụng bằng AI, để mô tả nghiệp vụ bằng ngôn ngữ tự nhiên và AI tự động sinh Case Type, Flow, và UI.

#### Tiêu Chí Chấp Nhận

1. THE GenAI_Blueprint_Designer SHALL có text area để nhập mô tả nghiệp vụ bằng ngôn ngữ tự nhiên (tiếng Việt hoặc tiếng Anh).
2. WHEN người dùng submit mô tả, THE GenAI_Blueprint_Designer SHALL gọi LLM để sinh Blueprint bao gồm: Case Type (stages, processes, steps), Data Model (classes, properties), UI Sections, và Decision Rules.
3. THE GenAI_Blueprint_Designer SHALL hiển thị Blueprint preview với khả năng chỉnh sửa trước khi apply.
4. WHEN người dùng click "Apply Blueprint", THE GenAI_Blueprint_Designer SHALL tạo tất cả Rules tương ứng trong hệ thống.
5. THE GenAI_Blueprint_Designer SHALL hỗ trợ cấu hình AI Copilot (Rule-Agentic-Copilot) với persona, LLM provider, temperature, system prompt, và available tools.

---

### Yêu Cầu C15: Predictive Analytics Studio

**User Story:** Là một Data Scientist, tôi muốn có màn hình cấu hình Adaptive Model và xem performance metrics, để tích hợp ML vào quy trình quyết định.

#### Tiêu Chí Chấp Nhận

1. THE Predictive_Analytics_Studio SHALL hiển thị danh sách Adaptive Models với performance metrics (AUC, F1, Accuracy).
2. THE Predictive_Analytics_Studio SHALL cho phép tạo model mới với form: contextClass, predictors (property + type), outcomes (positive/negative), và performanceMetric.
3. THE Predictive_Analytics_Studio SHALL hiển thị predictor importance chart và confusion matrix cho mỗi model.
4. THE Predictive_Analytics_Studio SHALL lưu thành JSON payload tương thích với `Rule-Decision-AdaptiveModel` schema.

---

## Design

# Rule-Agentic — AI Agent, GenAI Blueprint, Copilot

> Extracted from design.md Agentic AI section. Module: `pega-agentic`

## Rule Types
- `Rule-Agentic-Agent` — Agent definition
- `Rule-Agentic-Blueprint` — GenAI Blueprint generation
- `Rule-Agentic-Copilot` — Conversational AI interface

## Agent Definition (from conventions)

```java
public record AgentDefinition(
    UUID id, String agentName, String description, AgentType agentType,
    String modelProvider, String modelName, String systemPrompt,
    List<AgentTool> tools, AgentTrigger trigger,
    int maxIterations, int version, String status
) {}

public enum AgentType {
    DOCUMENT_ANALYZER, CASE_SUMMARIZER, DECISION_ADVISOR,
    DATA_EXTRACTOR, ROUTING_OPTIMIZER, CUSTOM
}
```

## GenAI Blueprint

```java
public record BlueprintRequest(
    String businessDescription, String industry, String complexity, List<String> hints
) {}

public record BlueprintResult(
    String suggestedCaseTypeName, List<BlueprintStage> stages,
    List<BlueprintDataField> dataFields, List<String> assumptions, double confidenceScore
) {}
```

## Copilot Service

```java
public interface CopilotService {
    CopilotResponse chat(CopilotRequest request);
    List<CopilotMessage> getHistory(String sessionId);
}

public enum AgentPersona { CASE_WORKER, ORCHESTRATOR, REVIEWER }
```

## GenConnect — LLM Provider Integration

```java
public interface GenConnectProvider {
    LLMResponse complete(LLMRequest request);
    Flux<String> stream(LLMRequest request);
}
public enum LLMProviderType { OPENAI, AZURE_OPENAI, ANTHROPIC, GOOGLE_VERTEX, LOCAL_OLLAMA }
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/ai/blueprint` | Generate Blueprint from NL description |
| POST | `/api/v1/ai/copilot/chat` | Chat with Agentic Copilot |

## Designer Screen
- Blueprint Generator: text area + industry dropdown → visual Case Type preview
- Agent Builder: model config, system prompt, tool picker, trigger config
- Execution Monitor: step log (thought → tool → output), human review queue
- Token usage statistics


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Activity** | Tool execution — agent calls Activity as tool |
| **Connector** | LLM provider call (OpenAI, Anthropic, Google) |
| **DataPage** | Context loading — load case data for agent |
| **DecisionTable** | Scoring tool — agent evaluates DT |
| **CaseType** | Blueprint generation — create CaseType from NL description |

### Inbound
| Caller | When |
|--------|------|
| **Flow** (AgentShape) | Agent execution during flow |
| **Flow** (GenAIConnectShape) | LLM call during flow |
| **UI** (Copilot panel) | User chat interaction |

### Agent Types
- DOCUMENT_ANALYZER: extract data from attachments
- CASE_SUMMARIZER: summarize case history
- DECISION_ADVISOR: suggest next action
- DATA_EXTRACTOR: extract structured data from text

### Human-in-the-Loop
- Agent can pause for human review (HumanReviewRequest)
- Approval/rejection/modification before agent continues

### E2E Coverage
- `features/agentic/blueprint-copilot.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-agentic-cross-rule.feature`

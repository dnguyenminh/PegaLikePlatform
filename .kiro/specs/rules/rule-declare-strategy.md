# Rule-Declare-Strategy — Decision Strategy (NBA)

## Requirements

### Yêu Cầu A20: Nhóm 19 — Advanced Decision & Campaign (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa ma trận quyết định và chiến lược Next Best Action bằng metadata, để tối ưu hóa quyết định nghiệp vụ.

> **Tham khảo Pega — Strategy & Decision Data:**
![Decision Data Instance List — Danh sách các Decision Data rules](../../../screenshots/192-decision-data-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-MapValue` — Ma trận ra quyết định 1D/2D với rowInput, colInput, matrix (key-value nested), và default value.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-Strategy` — Chiến lược NBA (Next Best Action) với appliesTo, nodes (PropositionData, Filter, Prioritization, ScoreCard), connections, và expression-based prioritization.

---

## Design

# Rule-Declare-Strategy — Strategy (Next Best Action / Adaptive Model)

> Extracted from design.md §30 (A20). Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Declare-Strategy`
- `applies_to`: any class

## JSONB Content Schema

```java
public record StrategyContent(
    List<StrategyNode> nodes, List<StrategyConnection> connections,
    String prioritizationExpression
) {}

public record StrategyNode(String id, String type, JsonNode config) {}
public record StrategyConnection(String fromId, String toId) {}
```

## Adaptive Model

```java
public record AdaptiveModelContent(
    String modelType, String targetOutcome, List<String> predictorProperties,
    String algorithm, Map<String, Object> hyperParameters
) {}
```

## Designer Screen
- Strategy canvas: node-based visual editor
- Node types: filter, prioritize, score, group
- Connection editor
- Prioritization expression builder
- Test panel: evaluate strategy with sample data


---

## Cross-Rule Interactions

### Outbound
| Target | Component | Data Flow |
|--------|-----------|-----------|
| **DataPage** | DataImport | Load candidate actions list |
| **DecisionTable** | Score | Calculate propensity score per candidate |
| **When Rule** | Filter | Remove candidates that don't match criteria |
| **Adaptive Model** | Score | ML-based propensity scoring |

### Inbound
| Caller | When |
|--------|------|
| **Flow** (DecisionShape) | NBA evaluation during case processing |
| **Activity** | Explicit strategy evaluation |
| **Real-time API** | Web banner, next-best-action widget |

### Pipeline
DataImport → Filter → Score → Prioritize → Arbitrate → Output

### Arbitration Types
- HIGHEST_SCORE: deterministic, always picks top score
- WEIGHTED_RANDOM: probabilistic, weighted by score
- ROUND_ROBIN: rotate through top candidates

### E2E Coverage
- `features/cross-rule/decision-composition.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-strategy-cross-rule.feature`

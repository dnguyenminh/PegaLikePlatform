---
name: workflow-engine
description: Expert skill for building a Workflow/Process Engine that mirrors Pega Infinity 25's Flow engine with BPMN-like process orchestration.
version: "1.0"
tags: [core-engine, workflow, flow, bpmn, pega-clone]
---

# Workflow / Process Engine Skill

This skill enables the AI agent to build a **Workflow Engine** replicating **Pega Infinity '25 Flow/Process** capabilities including visual flow design, parallel processing, sub-flows, and connector-based routing.

## 1. Core Concepts (Pega Mapping)

| Pega Concept | Our Implementation | Description |
|---|---|---|
| Flow | `FlowDefinition` | A visual process definition with shapes and connectors |
| Flow Action | `FlowAction` | User-facing action form within a step |
| Shape (Assignment) | `AssignmentShape` | Human task requiring user interaction |
| Shape (Utility) | `UtilityShape` | Automated step (data transform, integration) |
| Shape (Decision) | `DecisionShape` | Conditional branching point |
| Shape (Fork/Join) | `ForkJoinShape` | Parallel processing split/merge |
| Shape (SubProcess) | `SubProcessShape` | Nested flow invocation |
| Shape (Start/End) | `TerminalShape` | Flow entry/exit points |
| Connector | `FlowConnector` | Transition between shapes |
| Ticket | `FlowTicket` | Event-driven interrupt/jump mechanism |

## 2. Flow Shape Types

```
┌─────────────────────────────────────────────────────────────────┐
│                      FLOW DEFINITION                            │
│                                                                 │
│  ⬤ Start                                                       │
│    │                                                            │
│    ▼                                                            │
│  ┌─────────────┐   ┌──────────────┐   ┌─────────────────┐     │
│  │ Assignment   │──>│ Utility      │──>│ Decision        │     │
│  │ (Human Task) │   │ (Auto Step)  │   │ (When Rule)     │     │
│  └─────────────┘   └──────────────┘   └────────┬────────┘     │
│                                            Yes │    │ No       │
│                                                ▼    ▼          │
│                                    ┌──────┐  ┌──────────┐     │
│                                    │ Fork │  │ SubFlow  │     │
│                                    │ ║  ║ │  │ (Nested) │     │
│                                    │ ▼  ▼ │  └──────────┘     │
│                                    │ Join │                     │
│                                    └──┬───┘                     │
│                                       ▼                         │
│                                    ◼ End                        │
└─────────────────────────────────────────────────────────────────┘
```

## 3. Flow Definition Schema

```java
public record FlowDefinition(
    String id,
    String name,
    String appName,
    String rulesetName,
    String rulesetVersion,
    String appliesTo,              // Case/Data class this flow belongs to
    String purpose,                // "Primary" | "Supporting" | "Utility"
    List<FlowShape> shapes,
    List<FlowConnector> connectors,
    Map<String, Object> flowParameters,
    List<TicketDefinition> tickets
) {}

public sealed interface FlowShape permits
    StartShape, EndShape, AssignmentShape, UtilityShape,
    DecisionShape, ForkShape, JoinShape, SubProcessShape,
    NotifyShape, WaitShape {
    
    String id();
    String name();
    Position position();  // x, y for visual designer
}

public record AssignmentShape(
    String id, String name, Position position,
    String assignTo,               // Operator/Queue
    String flowAction,             // Form to display
    String routingType,            // "Worklist" | "Workbasket" | "SkillBased"
    SLAReference sla,
    List<String> whenConditions    // Pre/Post conditions
) implements FlowShape {}

public record UtilityShape(
    String id, String name, Position position,
    String activityName,           // Activity/DataTransform to execute
    String method,                 // Specific method/step
    Map<String, String> parameterMapping
) implements FlowShape {}

public record DecisionShape(
    String id, String name, Position position,
    String whenCondition,          // Expression to evaluate
    String decisionType            // "WhenRule" | "DecisionTable" | "DecisionTree"
) implements FlowShape {}

public record FlowConnector(
    String id,
    String fromShapeId,
    String toShapeId,
    String label,                  // e.g., "Approved", "Rejected"
    String whenCondition,          // Guard expression
    int order                      // Evaluation priority
) {}
```

## 4. Flow Execution Engine

### 4.1 Execution Strategy
- Use **State Machine Pattern** with Virtual Threads
- Each flow instance runs in its own virtual thread
- Support **long-running processes** with state persistence
- Implement **optimistic locking** for concurrent case access

### 4.2 Shape Execution Pipeline
```
For each shape:
  1. Pre-conditions check (When rules)
  2. Execute shape logic:
     - Assignment: Create task, wait for user
     - Utility: Execute activity/data transform
     - Decision: Evaluate condition, choose connector
     - Fork: Spawn parallel virtual threads
     - Join: Wait for all/any parallel paths
  3. Post-conditions check
  4. Determine next shape via connectors
  5. Emit lifecycle event
  6. Persist state
  7. Advance to next shape
```

### 4.3 Parallel Processing (Fork/Join)
```java
// Using Virtual Threads for parallel execution
public record ForkJoinExecution(
    String forkShapeId,
    List<String> parallelPaths,
    String joinType,             // "ALL" | "ANY" | "SOME(n)"
    String joinShapeId
) {
    public void execute(FlowContext context) {
        try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
            for (String pathId : parallelPaths) {
                scope.fork(() -> executeFlowPath(context, pathId));
            }
            scope.join();
            scope.throwIfFailed();
        }
    }
}
```

### 4.4 Ticket (Event-driven Interrupts)
```java
public record TicketDefinition(
    String name,
    String triggerEvent,          // Event that activates the ticket
    String targetShapeId,         // Shape to jump to
    boolean terminatesCurrent,    // Stop current path?
    String scope                  // "Flow" | "Stage" | "Case"
) {}
```

## 5. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/flows` | Create/save a flow definition |
| GET | `/api/v1/flows/{id}` | Get flow definition (design) |
| GET | `/api/v1/flows` | List all flows |
| POST | `/api/v1/flows/{id}/execute` | Start flow execution |
| GET | `/api/v1/flows/{id}/instances` | List running instances |
| GET | `/api/v1/flow-instances/{id}` | Get instance status |
| PUT | `/api/v1/flow-instances/{id}/advance` | Advance past current shape |
| POST | `/api/v1/flow-instances/{id}/ticket/{name}` | Fire a ticket event |
| PUT | `/api/v1/flow-instances/{id}/suspend` | Suspend execution |
| PUT | `/api/v1/flow-instances/{id}/resume` | Resume execution |

## 6. Visual Designer Integration

The frontend Flow Designer should:
- Use **React Flow** library for drag-and-drop canvas
- Support all shape types with custom node renderers
- Allow connector drawing between shapes
- Property panel for shape configuration
- Real-time validation of flow structure
- Export/import flow as JSON

## 7. Database Schema

```sql
CREATE TABLE flow_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    app_name VARCHAR(255),
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    applies_to VARCHAR(255),
    purpose VARCHAR(50) DEFAULT 'Primary',
    shapes_json JSONB NOT NULL,
    connectors_json JSONB NOT NULL,
    tickets_json JSONB,
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE flow_instances (
    id BIGSERIAL PRIMARY KEY,
    flow_definition_id BIGINT REFERENCES flow_definitions(id),
    case_id VARCHAR(50),
    current_shape_id VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Active',
    flow_data JSONB DEFAULT '{}',
    parallel_paths JSONB,
    started_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP,
    error_info TEXT
);

CREATE TABLE flow_history (
    id BIGSERIAL PRIMARY KEY,
    flow_instance_id BIGINT REFERENCES flow_instances(id),
    shape_id VARCHAR(100),
    shape_name VARCHAR(255),
    action VARCHAR(100),
    performed_by VARCHAR(100),
    details JSONB,
    timestamp TIMESTAMP DEFAULT NOW()
);
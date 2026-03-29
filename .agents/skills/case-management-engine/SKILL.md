---
name: case-management-engine
description: Expert skill for building and operating a Case Management Engine that mirrors Pega Infinity 25's case lifecycle, stages, steps, and processes.
version: "1.0"
tags: [core-engine, case, pega-clone, bpm]
---

# Case Management Engine Skill

This skill enables the AI agent to architect, build, and operate a **Case Management Engine** that replicates the core capabilities of **Pega Infinity '25 Case Management**.

## 1. Core Concepts (Pega Mapping)

| Pega Concept | Our Implementation | Description |
|---|---|---|
| Case Type | `CaseType` entity | Blueprint definition for a category of work |
| Case Instance | `CaseInstance` entity | A running instance of a Case Type |
| Stage | `Stage` embedded in CaseType | Major phases (e.g., Create, Review, Resolve) |
| Step | `Step` embedded in Stage | Individual tasks within a stage |
| Process/Flow | `FlowDefinition` | BPMN-like orchestration of steps |
| Assignment | `Assignment` entity | A unit of work assigned to a user/queue |
| SLA | `SLADefinition` entity | Goal/Deadline/Passed-Deadline timers |
| Audit Trail | `CaseHistory` entity | Immutable event log for every case action |

## 2. Case Lifecycle States

```
┌──────────┐    ┌──────────┐    ┌───────────────┐    ┌──────────────┐
│  New      │───>│  Open    │───>│  Pending-     │───>│  Resolved-   │
│           │    │          │    │  Approval     │    │  Completed   │
└──────────┘    └──────────┘    └───────────────┘    └──────────────┘
                     │                │                       │
                     │                ▼                       │
                     │          ┌───────────────┐            │
                     └─────────>│  Resolved-    │<───────────┘
                                │  Withdrawn    │
                                └───────────────┘
```

## 3. Implementation Rules

### 3.1 Case Type Definition (Backend - Java 21)
```java
// Every Case Type MUST include:
public record CaseTypeDefinition(
    String id,
    String name,
    String appName,
    String rulesetName,
    String rulesetVersion,
    List<StageDefinition> stages,
    List<String> primaryKeys,
    SLADefinition sla,
    String startingProcess,    // Flow to execute on creation
    String dataClass,          // Associated data class
    Map<String, Object> defaultValues
) {}
```

### 3.2 Case Instance Persistence
- Store case data as **JSON/JSONB** column (similar to Pega's `pzPVStream`)
- Use **Virtual Threads** for concurrent case processing
- Maintain an **immutable audit trail** for every state transition
- Support **parent-child case hierarchies** (Journeys → Supporting Cases)

### 3.3 Stage Transition Logic
```java
// Pattern Matching for stage transitions
sealed interface StageTransition permits AutoAdvance, ManualAdvance, ConditionalAdvance {
    record AutoAdvance(String nextStage) implements StageTransition {}
    record ManualAdvance(String nextStage, String requiredRole) implements StageTransition {}
    record ConditionalAdvance(String nextStage, String whenExpression) implements StageTransition {}
}
```

### 3.4 Assignment Routing
- **Worklist**: Personal queue for individual users
- **Workbasket**: Shared queue for teams/work groups
- **Skill-based routing**: Match assignment requirements to operator skills
- **Round-robin**: Distribute evenly across available operators
- **Load-based**: Route to least-busy operator

## 4. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/cases` | Create a new case instance |
| GET | `/api/v1/cases/{id}` | Get case details with full data |
| PUT | `/api/v1/cases/{id}/advance` | Advance to next stage/step |
| PUT | `/api/v1/cases/{id}/assign` | Reassign case |
| GET | `/api/v1/cases/{id}/history` | Get audit trail |
| GET | `/api/v1/worklist/{operatorId}` | Get operator's worklist |
| GET | `/api/v1/workbasket/{queueId}` | Get workbasket items |
| POST | `/api/v1/cases/{id}/attachments` | Add attachment |
| PUT | `/api/v1/cases/{id}/resolve` | Resolve/complete case |

## 5. Event Hooks

The case engine emits events at every lifecycle point:
- `case.created` → Trigger starting process
- `case.stage.entered` → Execute stage entry actions
- `case.stage.exited` → Execute stage exit validations
- `case.assigned` → Notify assignee
- `case.sla.goal` → Warning notification
- `case.sla.deadline` → Escalation action
- `case.sla.passed` → Auto-escalate to manager
- `case.resolved` → Trigger post-processing

## 6. Database Schema

```sql
CREATE TABLE case_types (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    app_name VARCHAR(255) NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    stages_json JSONB NOT NULL,
    sla_json JSONB,
    starting_process VARCHAR(255),
    data_class VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE case_instances (
    id VARCHAR(50) PRIMARY KEY,  -- e.g., "C-10001"
    case_type_id BIGINT REFERENCES case_types(id),
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    current_stage VARCHAR(100),
    current_step VARCHAR(100),
    urgency INTEGER DEFAULT 10,
    priority VARCHAR(20) DEFAULT 'Medium',
    assigned_to VARCHAR(100),
    work_queue VARCHAR(100),
    parent_case_id VARCHAR(50),
    case_data JSONB NOT NULL DEFAULT '{}',
    sla_goal_at TIMESTAMP,
    sla_deadline_at TIMESTAMP,
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE case_history (
    id BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(50) REFERENCES case_instances(id),
    action VARCHAR(100) NOT NULL,
    from_status VARCHAR(50),
    to_status VARCHAR(50),
    performed_by VARCHAR(100),
    details JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE assignments (
    id BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(50) REFERENCES case_instances(id),
    step_name VARCHAR(100),
    assigned_to VARCHAR(100),
    work_queue VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Open',
    instructions TEXT,
    urgency INTEGER DEFAULT 10,
    created_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);
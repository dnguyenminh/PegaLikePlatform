# AI Agent System Documentation - Pega Infinity 25 BPM Platform Clone

## Overview

This document describes the complete AI Agent system designed to clone Pega Infinity '25 as a BPM platform. The system is built with:

- **Backend**: Java 21, Spring Boot 3.5
- **Frontend**: Next.js 15 / React 19
- **AI**: Agentic Process Fabric with 8 specialized agents

## Architecture Overview

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                        AGENTIC PROCESS FABRIC                                │
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ Orchestrator  │  │ Case Builder │  │ Flow Designer│  │ Rules Author │    │
│  │    Agent     │  │    Agent     │  │    Agent     │  │    Agent     │    │
│  └──────┬───────┘  └──────────────┘  └──────────────┘  └──────────────┘    │
│         │                                                                    │
│  ┌──────┴───────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  UI Builder  │  │ Integration  │  │  Security    │  │  Analytics   │    │
│  │    Agent     │  │  Architect   │  │  Architect   │  │  Architect   │    │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘    │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │
┌──────────────────────────────────┴───────────────────────────────────────────┐
│                           EVENT BUS (Spring Events)                          │
│                                                                              │
│  case.created → case.assigned → flow.started → rule.evaluated → sla.goal    │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │
┌──────────────────────────────────┴───────────────────────────────────────────┐
│                          CORE ENGINES (Java 21)                              │
│                                                                              │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                 │
│  │ Case Management│  │ Workflow       │  │ Business Rules │                 │
│  │ Engine         │  │ Engine         │  │ Engine         │                 │
│  └────────────────┘  └────────────────┘  └────────────────┘                 │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                 │
│  │ Data/Integration│ │ Security       │  │ AI/ML          │                 │
│  │ Engine         │  │ Engine         │  │ Engine         │                 │
│  └────────────────┘  └────────────────┘  └────────────────┘                 │
└──────────────────────────────────────────────────────────────────────────────┘
```

## Skills Registry

### 1. Case Management Engine (`case-management-engine`)
- Case Type definition and lifecycle management
- Stage/Step orchestration with transitions
- Assignment routing (Worklist/Workbasket/Skill-based)
- SLA timer management
- Parent-child case hierarchies
- Immutable audit trail

### 2. Workflow Engine (`workflow-engine`)
- Visual flow design with shapes and connectors
- Shape types: Assignment, Utility, Decision, Fork/Join, SubProcess
- Virtual Thread-based parallel execution
- Ticket (event-driven interrupt) mechanism
- Flow instance state management

### 3. Business Rules Engine (`business-rules-engine`)
- Decision Tables (FIRST_HIT/ALL_HITS evaluation)
- Decision Trees (hierarchical branching)
- When Rules (boolean conditions)
- Data Transforms (mapping/transformation)
- Activities (procedural steps)
- Declare Expressions/OnChange/Constraints
- Situational Layer Cake rule resolution

### 4. Data Model & Integration (`data-model-integration`)
- Class hierarchy (@baseclass → Work/Data/Embed/Code)
- Property definitions with types and modes
- Data Pages (cached data access layer)
- Connector Framework (REST/SOAP/SQL/Kafka)
- Clipboard (session-scoped data context)
- Resilience4j circuit breakers

### 5. UI Constellation (`ui-constellation`)
- Section/View definitions with JSON schema
- Portal definitions with widget layouts
- Harness definitions (Perform/Review/Confirm/New)
- Dynamic form rendering from JSON
- Design token system (Constellation themes)
- Action system (flow actions, local actions)

### 6. Security RBAC/ABAC (`security-rbac-abac`)
- Operator management
- Access Groups with ruleset stacks
- Access Roles with privileges
- ABAC attribute-based policies
- Row-level and property-level security
- OIDC/LDAP/SSO authentication

### 7. Agentic AI Engine (`agentic-ai-engine`)
- AI Agent definitions with personas and constraints
- Tool definitions with safety ratings
- GenAI Connect (LLM provider integration)
- GenAI Blueprint (AI-generated app architecture)
- Prediction Studio (ML model management)
- Agent Tracer (decision audit trail)
- Agentic Process Fabric orchestration

### 8. Reporting & DevOps (`reporting-devops`)
- Report definitions (List/Summary/Chart)
- Dashboard layouts with widgets
- SLA definitions with goal/deadline/passed-deadline
- Ruleset versioning and lifecycle
- Application deployment management
- Guardrails compliance checking
- Notification service (Email/SMS/Push)

## Event Hooks System

The platform uses **70+ event hooks** across 7 categories:

| Category | Hook Count | Examples |
|---|---|---|
| Case Management | 15 | case.created, case.stage.entered, case.resolved |
| Workflow | 13 | flow.started, flow.shape.entered, flow.completed |
| Business Rules | 10 | rule.evaluated, declare.expression.fired |
| Data & Integration | 10 | datapage.loaded, connector.error |
| Security | 11 | auth.login.success, security.access.denied |
| AI/Agent | 13 | agent.invoked, agent.escalated, prediction.made |
| SLA & Notification | 10 | sla.goal.reached, notification.sent |

## Workflows

### Case Lifecycle Workflow
Complete 8-phase workflow from case type design to AI enhancement:
1. Case Type Design → 2. Process Design → 3. Business Rules →
4. UI Design → 5. Integration → 6. Security → 7. Testing/Deploy → 8. AI

### Full-Stack Build Workflow
5-phase build workflow:
1. Project Bootstrap → 2. Backend Core Engines → 3. Frontend Architecture →
4. Integration & Testing → 5. Financial Consolidation Sample App

## Backend Architecture

### Package Structure
```
backend/src/main/java/com/example/pega_bpm_backend/
├── config/                 # Spring configuration
│   └── AsyncConfig.java    # Virtual thread async executor
├── controller/             # REST API controllers
│   ├── CaseEngineController.java
│   ├── FlowEngineController.java
│   └── (existing controllers)
├── domain/                 # JPA entities
│   ├── casemanagement/
│   │   ├── CaseType.java
│   │   ├── CaseInstance.java
│   │   └── CaseHistory.java
│   ├── workflow/
│   │   ├── FlowDefinition.java
│   │   └── FlowInstance.java
│   ├── ai/
│   │   └── AgentDefinition.java
│   └── (existing domain classes)
├── engine/                 # Core engine services
│   ├── CaseManagementEngine.java
│   ├── WorkflowEngine.java
│   ├── event/              # Event system
│   │   ├── BpmEvent.java (sealed interface)
│   │   ├── BpmEventBus.java
│   │   ├── CaseEvent.java
│   │   ├── WorkflowEvent.java
│   │   ├── RuleEvent.java
│   │   ├── SecurityEvent.java
│   │   ├── DataEvent.java
│   │   ├── AIEvent.java
│   │   ├── SLAEvent.java
│   │   └── NotificationEvent.java
│   └── hooks/              # Event handlers
│       ├── CaseEventHandler.java
│       └── SLAEventHandler.java
├── repository/             # Spring Data JPA repositories
│   ├── CaseTypeRepository.java
│   ├── CaseInstanceRepository.java
│   ├── CaseHistoryRepository.java
│   ├── FlowDefinitionRepository.java
│   ├── FlowInstanceRepository.java
│   └── (existing repositories)
└── service/                # Existing service layer
```

### Key Java 21 Features Used
- **Virtual Threads**: All async event handlers, flow processing
- **Sealed Interfaces**: BpmEvent hierarchy, FlowShape types
- **Records**: Event payloads, API request/response DTOs
- **Pattern Matching**: Event type classification in EventBus

## REST API Endpoints

### Case Management
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/cases/types` | Create case type |
| GET | `/api/v1/cases/types` | List all case types |
| POST | `/api/v1/cases` | Create case instance |
| GET | `/api/v1/cases/{id}` | Get case details |
| PUT | `/api/v1/cases/{id}/advance` | Advance stage |
| PUT | `/api/v1/cases/{id}/assign` | Assign case |
| PUT | `/api/v1/cases/{id}/resolve` | Resolve case |
| PUT | `/api/v1/cases/{id}/escalate` | Escalate case |
| GET | `/api/v1/cases/worklist/{operatorId}` | Get worklist |
| GET | `/api/v1/cases/{id}/history` | Get audit trail |

### Workflow Engine
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/flows` | Save flow definition |
| GET | `/api/v1/flows` | List all flows |
| POST | `/api/v1/flows/{id}/execute` | Start flow execution |
| PUT | `/api/v1/flows/instances/{id}/advance` | Advance flow |
| PUT | `/api/v1/flows/instances/{id}/complete` | Complete flow |

## Getting Started

### Prerequisites
- Java 21+
- Node.js 20+
- Gradle 8+

### Run Backend
```bash
cd backend
../gradlew bootRun
```

### Access
- API: http://localhost:8080
- Swagger: http://localhost:8080/swagger-ui.html
- H2 Console: http://localhost:8080/h2-console

## Pega Infinity 25 Feature Mapping

| Pega Feature | Our Implementation | Status |
|---|---|---|
| Case Management | CaseManagementEngine | ✅ Implemented |
| Flow/Process | WorkflowEngine | ✅ Implemented |
| Decision Tables | Business Rules Skill | 📋 Defined |
| Decision Trees | Business Rules Skill | 📋 Defined |
| Data Transforms | Business Rules Skill | 📋 Defined |
| UI Sections | UI Constellation Skill | 📋 Defined |
| Data Pages | Data Model Skill | 📋 Defined |
| Connectors | Data Model Skill | 📋 Defined |
| RBAC/ABAC | Security Skill | 📋 Defined |
| AI Agents | Agentic AI Skill | 📋 Defined |
| GenAI Blueprint | Agentic AI Skill | 📋 Defined |
| Prediction Studio | Agentic AI Skill | 📋 Defined |
| SLA Management | Reporting Skill | 📋 Defined |
| Reports/Dashboards | Reporting Skill | 📋 Defined |
| Ruleset Versioning | Reporting Skill | 📋 Defined |
| Event Hooks | 70+ hooks registered | ✅ Implemented |
| Situational Layer Cake | Rule resolution | 📋 Defined |
| Constellation UI | Theme/Component system | 📋 Defined |

**Legend**: ✅ = Code implemented | 📋 = Skill/Schema defined (ready for implementation)
---
description: Complete workflow for case lifecycle management from creation to resolution, mapping Pega Infinity 25 case processing patterns.
tags: [case, lifecycle, workflow, bpm]
---

# Case Lifecycle Workflow

This workflow guides the AI agent through the complete case lifecycle, from case type design to case resolution, following Pega Infinity '25 patterns.

## Phase 1: Case Type Design

### 1.1 Define Case Type
- **Skill**: `ba-expert`, `case-management-engine`, `data-model-integration`
- **Actions**:
  1. Create the Case Type definition with name, application, and ruleset
  2. Define the Data Class for the case (e.g., `Work-Cover-LoanApp`)
  3. Create Properties for the data class (customer name, loan amount, etc.)
  4. Set primary keys for the concrete class
  5. Define default values for new case instances

### 1.2 Design Stages & Steps
- **Skill**: `ba-expert`, `case-management-engine`
- **Actions**:
  1. Define stages (e.g., Create → Review → Approval → Fulfillment → Resolution)
  2. For each stage:
     - Define entry conditions (when rules)
     - Define steps within the stage
     - Define exit criteria
     - Configure stage SLA
  3. Set stage transition rules (auto-advance, manual, conditional)

### 1.3 Configure SLA
- **Skill**: `reporting-devops`
- **Actions**:
  1. Create SLA definition with Goal, Deadline, Passed Deadline
  2. Configure service calendar (business hours, holidays)
  3. Define actions for each SLA tier:
     - Goal: Send reminder notification
     - Deadline: Escalate to manager, increase urgency
     - Passed Deadline: Auto-reassign, notify VP

## Phase 2: Process Design

### 2.1 Create Primary Flow
- **Skill**: `workflow-engine`
- **Actions**:
  1. Create flow definition with Start shape
  2. Add Assignment shapes for human tasks
  3. Add Utility shapes for automated steps
  4. Add Decision shapes for routing logic
  5. Connect shapes with labeled connectors
  6. Add End shape(s)
  7. Validate flow structure

### 2.2 Define Flow Actions
- **Skill**: `workflow-engine`, `ui-constellation`
- **Actions**:
  1. For each Assignment shape, create a Flow Action
  2. Design the UI Section (form) for each Flow Action
  3. Map Flow Action to a Harness template
  4. Configure pre-processing (data transforms to run before display)
  5. Configure post-processing (validation, data save)

### 2.3 Create Supporting Flows
- **Skill**: `workflow-engine`
- **Actions**:
  1. Identify reusable sub-processes (approval, document collection, notification)
  2. Create SubProcess shapes in the primary flow
  3. Design each sub-flow independently
  4. Configure parameter passing between flows

## Phase 3: Business Rules Configuration

### 3.1 Decision Logic
- **Skill**: `business-rules-engine`
- **Actions**:
  1. Create Decision Tables for structured logic (loan eligibility, risk scoring)
  2. Create Decision Trees for hierarchical decisions (approval routing)
  3. Create When Rules for conditional expressions
  4. Create Map Values for lookups (country codes, product types)

### 3.2 Data Transforms
- **Skill**: `business-rules-engine`
- **Actions**:
  1. Create data transforms for:
     - Case initialization (default values)
     - Pre-populate from external data
     - Map connector responses to case data
     - Transform data between stages
  2. Configure "Call Superclass" for inherited transforms

### 3.3 Declare Rules
- **Skill**: `business-rules-engine`
- **Actions**:
  1. Create Declare Expressions for auto-computed fields
  2. Create Declare OnChange triggers for reactive updates
  3. Create Declare Constraints for data validation

## Phase 4: UI Design

### 4.1 Portal Configuration
- **Skill**: `ui-constellation`
- **Actions**:
  1. Define Worker Portal with worklist, navigation, user info
  2. Define Manager Portal with dashboards, team views
  3. Define Admin Portal with system configuration

### 4.2 Section/Form Design
- **Skill**: `ui-constellation`
- **Actions**:
  1. Create sections for each case stage view
  2. Configure field layouts (grid, columns, tabs)
  3. Set field properties (required, read-only, conditional visibility)
  4. Add dynamic containers for conditional content
  5. Create repeating layouts for page lists

### 4.3 Harness Design
- **Skill**: `ui-constellation`
- **Actions**:
  1. Design Perform harness (main case work view)
  2. Design Review harness (read-only summary)
  3. Design Confirm harness (completion confirmation)
  4. Design New harness (case creation form)

## Phase 5: Integration

### 5.1 External Data Sources
- **Skill**: `data-model-integration`
- **Actions**:
  1. Define connector for each external system
  2. Configure authentication (OAuth2, API Key, etc.)
  3. Create connector methods for each operation
  4. Set up resilience (circuit breakers, retries)
  5. Create data pages backed by connectors
  6. Map connector data to case data model

### 5.2 Event Publishing
- **Skill**: `data-model-integration`
- **Actions**:
  1. Configure Kafka topics for case events
  2. Set up event serialization (Avro/JSON)
  3. Create event handlers for inbound events

## Phase 6: Security Configuration

### 6.1 Access Control
- **Skill**: `security-rbac-abac`
- **Actions**:
  1. Create Access Roles (CaseWorker, Manager, Admin)
  2. Assign privileges to each role
  3. Configure object-level access (CRUD per class)
  4. Create Access Groups binding roles to application
  5. Create Operators and assign access groups

### 6.2 Data Security
- **Skill**: `security-rbac-abac`
- **Actions**:
  1. Configure ABAC policies for sensitive data
  2. Set row-level security (users see only their division's cases)
  3. Configure property-level masking (SSN, account numbers)

## Phase 7: Testing & Deployment

### 7.1 Testing
- **Skill**: `qa-expert`, `serenity-bdd`
- **Actions**:
  1. Create test cases for each flow path following the Test Pyramid
  2. Implement Serenity BDD scenarios for E2E validation
  3. Verify SLA timer behavior and edge cases
  4. Test security access for each role (RBAC/ABAC)
  5. Run guardrail compliance checks and mutation testing

### 7.2 Deployment
- **Skill**: `reporting-devops`
- **Actions**:
  1. Lock ruleset version
  2. Run pre-deployment checks
  3. Deploy to target environment
  4. Verify health and functionality
  5. Promote ruleset to AVAILABLE

## Phase 8: AI Enhancement

### 8.1 Agent Configuration
- **Skill**: `agentic-ai-engine`
- **Actions**:
  1. Create AI agents for automated case processing
  2. Define tools agents can use (case actions, data lookups)
  3. Configure agent constraints (approval thresholds, escalation rules)
  4. Set up Agent Tracer for decision auditing

### 8.2 Predictive Analytics
- **Skill**: `agentic-ai-engine`
- **Actions**:
  1. Create prediction models for case outcomes
  2. Configure adaptive models for next-best-action
  3. Set up text analytics for document classification

---

## Execution Order

```
Phase 1 (Design) ──► Phase 2 (Process) ──► Phase 3 (Rules)
                                              │
Phase 4 (UI) ◄────────────────────────────────┘
    │
    ▼
Phase 5 (Integration) ──► Phase 6 (Security) ──► Phase 7 (Deploy)
                                                      │
                                                      ▼
                                                Phase 8 (AI)
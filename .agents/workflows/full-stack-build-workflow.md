---
description: End-to-end workflow for building the BPM platform from scratch with Java 21 Spring Boot backend and NextJS frontend.
tags: [build, fullstack, springboot, nextjs]
---

# Full-Stack BPM Platform Build Workflow

This workflow guides the AI agent through building the complete BPM platform clone of Pega Infinity '25 using Spring Boot 3.5 (Java 21) backend and Next.js frontend.

## Phase 1: Project Bootstrap

### 1.1 Backend Setup (Spring Boot 3.5 + Java 21)
- **Skill**: `ba-expert`, `java-architect-expert`, `java21`, `qa-expert`
- **Directory**: `backend/`
- **Actions**:
  1. Update `build.gradle` to Spring Boot 3.5.10
  2. Add dependencies:
     - `spring-boot-starter-web`
     - `spring-boot-starter-data-jpa`
     - `spring-boot-starter-security`
     - `spring-boot-starter-websocket`
     - `spring-boot-starter-actuator`
     - `spring-boot-starter-validation`
     - `spring-boot-starter-cache`
     - `springdoc-openapi-starter-webmvc-ui` (Swagger)
     - `com.github.ben-manes.caffeine:caffeine` (Cache)
     - `io.github.resilience4j:resilience4j-spring-boot3` (Resilience)
     - `org.flywaydb:flyway-core` (DB migrations)
     - `com.h2database:h2` (Dev DB)
     - `org.postgresql:postgresql` (Prod DB)
  3. Configure `application.yml` with virtual threads, JPA, security
  4. Set Java 21 source compatibility

### 1.2 Frontend Setup (Next.js 15)
- **Skill**: `ba-expert`, `nextjs-expert`, `stitch-mcp`, `qa-expert`
- **Directory**: `frontend-nextjs/`
- **Actions**:
  1. Run `npx create-next-app@latest frontend-nextjs --typescript --tailwind --app --src-dir`
  2. Install dependencies:
     - `@xyflow/react` (Flow designer)
     - `lucide-react` (Icons)
     - `zustand` (State management)
     - `zod` (Validation)
     - `react-hook-form` (Forms)
     - `@tanstack/react-query` (Data fetching)
     - `recharts` (Charts)
     - `framer-motion` (Animations)
  3. Configure `tailwind.config.ts` with design tokens
  4. Set up API client and environment variables

## Phase 2: Backend Core Engines

### 2.1 Domain Model Layer
- **Skill**: `ba-expert`, `case-management-engine`, `workflow-engine`, `business-rules-engine`
- **Directory**: `backend/src/main/java/com/example/pega_bpm_backend/`
- **Actions**:
  1. Create package structure:
     ```
     domain/
     ├── casemanagement/
     │   ├── CaseType.java (Entity)
     │   ├── CaseInstance.java (Entity)
     │   ├── CaseHistory.java (Entity)
     │   ├── Assignment.java (Entity)
     │   └── records/ (DTOs using Java Records)
     ├── workflow/
     │   ├── FlowDefinition.java (Entity)
     │   ├── FlowInstance.java (Entity)
     │   ├── FlowShape.java (Sealed interface)
     │   └── FlowConnector.java (Record)
     ├── rules/
     │   ├── DecisionTable.java (Entity)
     │   ├── DecisionTree.java (Entity)
     │   ├── WhenRule.java (Entity)
     │   ├── DataTransform.java (Entity)
     │   └── Activity.java (Entity)
     ├── data/
     │   ├── ClassDefinition.java (Entity - existing ClassRule)
     │   ├── PropertyDefinition.java (Entity - existing PropertyRule)
     │   ├── DataPageDefinition.java (Entity)
     │   └── ConnectorDefinition.java (Entity)
     ├── security/
     │   ├── Operator.java (Entity)
     │   ├── AccessGroup.java (Entity)
     │   ├── AccessRole.java (Entity)
     │   └── Privilege.java (Entity)
     ├── ai/
     │   ├── AgentDefinition.java (Entity)
     │   ├── ToolDefinition.java (Entity)
     │   ├── GenConnectConfig.java (Entity)
     │   ├── AgentTrace.java (Entity)
     │   └── PredictiveModel.java (Entity)
     ├── reporting/
     │   ├── ReportDefinition.java (Entity - existing)
     │   ├── DashboardDefinition.java (Entity)
     │   └── SLADefinition.java (Entity)
     └── ui/
         ├── SectionDefinition.java (Entity)
         ├── PortalDefinition.java (Entity)
         ├── HarnessDefinition.java (Entity)
         └── ThemeDefinition.java (Entity)
     ```

### 2.2 Repository Layer
- **Actions**:
  1. Create Spring Data JPA repositories for all entities
  2. Add custom query methods (e.g., findByStatusAndAssignedTo)
  3. Use `@Query` with JSONB support for complex queries

### 2.3 Service Layer (Core Engines)
- **Actions**:
  1. `CaseManagementEngine` - Case CRUD, lifecycle, assignment
  2. `WorkflowEngine` - Flow execution, shape processing, ticket handling
  3. `RulesEngine` - Decision evaluation, data transforms, rule resolution
  4. `DataEngine` - Class management, clipboard, data pages, connectors
  5. `SecurityEngine` - Authentication, authorization, RBAC/ABAC
  6. `AIEngine` - Agent execution, LLM integration, prediction
  7. `ReportingEngine` - Reports, dashboards, SLA monitoring
  8. `NotificationEngine` - Email, push, SMS delivery

### 2.4 Controller Layer (REST APIs)
- **Actions**:
  1. Create REST controllers for each engine
  2. Use proper HTTP methods and status codes
  3. Add request/response DTOs using Java Records
  4. Configure Swagger/OpenAPI documentation
  5. Add CORS configuration for frontend

### 2.5 Event System
- **Skill**: `java21`, `java-architect-expert`, `qa-expert`
- **Actions**:
  1. Create `EventBus` using Spring's ApplicationEventPublisher
  2. Define all domain events as Records
  3. Create event listeners for hooks (SLA, notifications, audit)
  4. Configure async event processing with virtual threads

## Phase 3: Frontend Architecture

### 3.1 Project Structure
- **Directory**: `frontend-nextjs/src/`
- **Actions**:
  1. Create directory structure:
     ```
     app/
     ├── layout.tsx (Root layout with ThemeProvider)
     ├── page.tsx (Landing page)
     ├── (auth)/
     │   ├── login/page.tsx
     │   └── layout.tsx
     ├── (portal)/
     │   ├── layout.tsx (Portal shell with nav)
     │   ├── worklist/page.tsx
     │   ├── cases/[id]/page.tsx
     │   ├── dashboard/page.tsx
     │   └── manager/page.tsx
     ├── (studio)/
     │   ├── layout.tsx (Dev Studio shell)
     │   ├── explorer/page.tsx (Rule Explorer)
     │   ├── case-designer/page.tsx
     │   ├── flow-designer/page.tsx
     │   ├── data-modeler/page.tsx
     │   ├── ui-designer/page.tsx
     │   ├── rules/
     │   │   ├── decision-table/page.tsx
     │   │   ├── decision-tree/page.tsx
     │   │   └── data-transform/page.tsx
     │   ├── integration/page.tsx
     │   ├── security/page.tsx
     │   ├── reports/page.tsx
     │   └── ai-agents/page.tsx
     └── (admin)/
         ├── layout.tsx
         ├── system/page.tsx
         └── monitoring/page.tsx
     
     components/
     ├── constellation/ (Design system components)
     ├── studio/ (Designer tools)
     ├── portal/ (Case worker UI)
     ├── dashboard/ (Charts, KPIs)
     └── shared/ (Common components)
     
     lib/
     ├── api/ (API client functions)
     ├── hooks/ (Custom React hooks)
     ├── stores/ (Zustand stores)
     ├── types/ (TypeScript interfaces)
     └── utils/ (Helper functions)
     ```

### 3.2 Design System
- **Actions**:
  1. Create Constellation-like design tokens
  2. Build base components (Button, Input, Card, Modal, Table)
  3. Create layout components (Grid, Tabs, SplitPane)
  4. Add theme switching (light/dark/custom)

### 3.3 Core Features
- **Actions**:
  1. **Worklist**: Server-rendered table with filtering/sorting
  2. **Case View**: Dynamic form rendering from section JSON
  3. **Flow Designer**: React Flow canvas with custom nodes
  4. **Report Viewer**: Interactive charts with Recharts
  5. **Rule Designer**: Form-based rule authoring tools
  6. **AI Chat**: Conversational interface with agent

## Phase 4: Integration & Testing

### 4.1 API Integration
- **Actions**:
  1. Create TypeScript API client with fetch
  2. Add React Query hooks for data fetching
  3. Implement optimistic updates for case actions
  4. Set up WebSocket for real-time notifications

### 4.2 Testing
- **Skill**: `qa-expert`, `serenity-bdd`
- **Actions**:
  1. Backend: JUnit 5 + Mockito for service tests
  2. Backend: Integration tests with TestContainers
  3. Frontend: Jest + React Testing Library
  4. E2E: Playwright for critical paths

### 4.3 Docker & Deployment
- **Actions**:
  1. Create Dockerfile for backend (Java 21 + Spring Boot)
  2. Create Dockerfile for frontend (Next.js standalone)
  3. Create docker-compose.yml with PostgreSQL
  4. Configure health checks and monitoring

## Phase 5: Financial Consolidation Application

### 5.1 Build Sample Application
- **Skill**: All skills combined
- **Actions**:
  1. Create "Financial Consolidation" case type
  2. Design data model (entities, accounts, transactions)
  3. Build approval workflow with parallel reviews
  4. Create reporting dashboard with KPIs
  5. Configure AI agent for automated reconciliation
  6. Set up security roles (Analyst, Manager, Auditor)

---

## Quick Reference: File Naming Conventions

| Backend (Java) | Frontend (Next.js) |
|---|---|
| `CaseInstance.java` (Entity) | `case-instance.ts` (Type) |
| `CaseService.java` (Service) | `use-cases.ts` (Hook) |
| `CaseController.java` (Controller) | `cases/[id]/page.tsx` (Page) |
| `CaseDTO.java` (Record DTO) | `CaseView.tsx` (Component) |
| `CaseRepository.java` (Repository) | `case-api.ts` (API client) |
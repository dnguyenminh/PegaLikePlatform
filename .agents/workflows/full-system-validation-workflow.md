# Full System Validation Workflow

Workflow phối hợp BA Expert, QA Expert, Java Architect Expert, và Java 21 Expert để đảm bảo 100% hệ thống BPM Platform hoạt động đúng.

## Mục tiêu

Đảm bảo toàn bộ 14 modules (pega-core → pega-devops) + Shell SPA + 8 Designer Screen modules compile, test, và chạy thành công end-to-end.

---

## Phase 1: Java Architect Expert — Build & Compile Verification

**Skill**: `java-architect-expert`, `java21`

### Bước 1.1: Full Gradle Build
```bash
./gradlew clean build -x test --parallel
```
- Verify tất cả 14 Java modules compile thành công
- Verify Gradle multi-module dependencies đúng
- Verify Java 21 `--enable-preview` hoạt động

### Bước 1.2: Frontend Build
```bash
./gradlew buildFullFrontend
```
- Verify Shell SPA build (pega-app/frontend)
- Verify 8 module frontends build Vite library mode
- Verify `copyFrontendToResources` copy đúng vào JARs

### Bước 1.3: Architecture Compliance
- Verify package naming: `vn.com.fecredit.bpm.*`
- Verify UIModule interface implementation cho tất cả modules có UI
- Verify `@BpmUIModule` annotation
- Verify `META-INF/ui-module.json` descriptors
- Verify `gradle/frontend.gradle` applied đúng

### Output Phase 1:
- `BUILD SUCCESSFUL` cho cả Java và Frontend
- Danh sách modules đã verify

---

## Phase 2: QA Expert — Unit & Property Test Execution

**Skill**: `qa-expert`, `java21`

### Bước 2.1: Unit Tests
```bash
./gradlew test --parallel -x :pega-e2e:test
```
- Chạy tất cả unit tests (trừ E2E)
- Verify `@MockitoBean` (không `@MockBean`)
- Target: 100% tests pass

### Bước 2.2: Property-Based Tests (jqwik)
Verify 30 correctness properties:
1. Property 1-4: Rule JSON Schema, Version Immutability, Version Round-Trip, Content Serialization
2. Property 5-8: Decision Table, When Rule, RBAC Permission, JSON Mapping Round-Trip
3. Property 9-15: Class Hierarchy, Pattern Inheritance, Rule Resolution, Ruleset Lifecycle
4. Property 16-18: Flow Graph Validity, Connectivity, SLA Pause/Resume
5. Property 19-22: Portal URL Enforcement, UI Manifest Filtering, JWT Claims, Semantic Form Coverage![alt text](image.png)
6. Property 23-30: Case Lifecycle, Audit Trail, Tenant Isolation, RBAC/ABAC, Notification, Ruleset Write, DX API

### Bước 2.3: Frontend Tests
```bash
cd pega-app/frontend && npm run test
```
- Verify authStore, tabStore, breadcrumbStore tests
- Verify portal filtering property tests (fast-check)

### Output Phase 2:
- Test report với pass/fail counts
- Property test results (100 iterations each)
- Coverage report

---

## Phase 3: BA Expert — Requirements Traceability

**Skill**: `ba-expert`

### Bước 3.1: Requirements Coverage Matrix
Verify mỗi requirement trong BRD có ít nhất 1 test:
- Phần A (A1-A29): Rule Types Catalog
- Phần B (B1-B7): OOP Design
- Phần C (C1-C16): Designer Screens
- Phần D (D1-D11): BPM Methodology
- Phần E (E1-E6): Portal Architecture
- Phần F (F1-F3): Technical Requirements

### Bước 3.2: Gap Analysis
- Cross-check 140 GAPs (GAP-001 → GAP-140) với implementation
- Verify tasks.md coverage table: 100% Java types, DB tables, API endpoints

### Bước 3.3: User Story Acceptance Criteria
- Verify mỗi task trong tasks.md có requirements reference
- Verify Case Type Conventions compliance (§8.1, §8.2)

### Output Phase 3:
- Requirements traceability matrix
- Gap coverage report
- Acceptance criteria checklist

---

## Phase 4: QA Expert + Serenity BDD — E2E Testing

**Skill**: `qa-expert`, `serenity-bdd`

### Bước 4.1: Infrastructure Setup
```bash
# Start PostgreSQL (hoặc H2 in-memory)
./gradlew :pega-app:bootRun --args="--spring.profiles.active=test"
```

### Bước 4.2: Serenity BDD E2E Tests
```bash
./gradlew :pega-e2e:clean :pega-e2e:test
```
- 64 scenarios across 15 feature files
- Chrome headless WebDriver
- Screenplay pattern step definitions

### Bước 4.3: Serenity Report
```bash
./gradlew :pega-e2e:aggregate
```
- Living documentation report
- Screenshots on failure
- Step-by-step execution narrative

### Feature Files Coverage:
| Feature | Scenarios | Module |
|---------|-----------|--------|
| login.feature | 6 | Authentication |
| portal_redirect.feature | 3 | Portal Routing |
| case_management.feature | 8 | Case Management |
| rule-crud.feature | 5 | Core Engine |
| rule-resolution.feature | 5 | Core Engine |
| class-hierarchy.feature | 5 | Core Engine |
| business_rules.feature | 3 | Decision |
| rbac.feature | 3 | Security |
| tenant-isolation.feature | 2 | Security |
| navigation.feature | 7 | Shell |
| sla_dashboard.feature | 2 | SLA |
| case-type-designer.feature | 5 | UI Designer |
| flow-designer.feature | 4 | UI Designer |
| operator-portal.feature | 3 | UI Designer |
| workflow_management.feature | 3 | Workflow |

### Output Phase 4:
- Serenity HTML report
- 64/64 scenarios PASSED
- Screenshots archive

---

## Phase 5: Java Architect Expert — Integration & Performance

**Skill**: `java-architect-expert`, `java21`

### Bước 5.1: Cross-Module Integration Tests
- Case creation → Flow start → Assignment → Decision → SLA → Resolve
- Rule Resolution qua class hierarchy với multiple rulesets
- Portal routing + JWT authentication flow

### Bước 5.2: API Endpoint Verification
Verify 47 REST API endpoints:
- Core: /api/v1/rules, /api/v1/classes, /api/v1/rulesets
- Case: /api/v1/cases, /api/v1/worklist, /api/v1/workbaskets
- Workflow: /api/v1/flows
- Decision: /api/v1/decisions
- Integration: /api/v1/connectors, /api/v1/services/rest
- Security: /api/v1/auth/login, /api/v1/auth/refresh
- Reporting: /api/v1/reports
- SLA: /api/v1/sla/dashboard
- UI: /api/ui/manifest, /api/v1/ui/schemas
- AI: /api/v1/ai/copilot/chat, /api/v1/ai/blueprint
- DevOps: /api/v1/devops/rap/export, /api/v1/devops/rap/import

### Bước 5.3: Docker Build
```bash
docker build -t bpm-platform:latest .
```
- Multi-stage build: Gradle → eclipse-temurin:21-jre-alpine
- Non-root user (bpm:bpm)
- Health check endpoint

### Output Phase 5:
- Integration test results
- API endpoint verification report
- Docker image built successfully

---

## Phase 6: Final Sign-Off

### Checklist tổng hợp:
- [ ] 14 Java modules compile thành công
- [ ] 8 frontend modules build thành công
- [ ] Shell SPA build thành công
- [ ] Tất cả unit tests pass
- [ ] 30 property-based tests pass (100 iterations each)
- [ ] Frontend tests pass
- [ ] 64 E2E scenarios pass
- [ ] Serenity report generated
- [ ] 47 API endpoints verified
- [ ] 140 GAPs covered
- [ ] Docker image built
- [ ] Requirements traceability 100%

### Lệnh chạy toàn bộ:
```bash
# Phase 1: Build
./gradlew clean build -x test --parallel
./gradlew buildFullFrontend

# Phase 2: Unit + Property Tests
./gradlew test --parallel -x :pega-e2e:test

# Phase 3: BA Review (manual)

# Phase 4: E2E Tests
./gradlew :pega-app:bootRun --args="--spring.profiles.active=test" &
sleep 30
./gradlew :pega-e2e:clean :pega-e2e:test
./gradlew :pega-e2e:aggregate

# Phase 5: Docker
docker build -t bpm-platform:latest .
```

---

## Coordination Rules

1. **BA Expert** owns requirements traceability — mọi code change phải trace về requirement
2. **QA Expert** owns test quality — mọi feature phải có test coverage
3. **Java Architect** owns build & architecture — mọi module phải compile và integrate đúng
4. **Java 21 Expert** owns code quality — Records, Sealed Classes, Virtual Threads, @MockitoBean
5. **Serenity BDD** owns E2E — Screenplay pattern, Gherkin Vietnamese, living documentation

Khi có conflict giữa experts, ưu tiên: **QA > BA > Architect > Java21**
(Quality first, then requirements, then architecture, then code style)

---
description: Workflow phối hợp Java Architect, Next.js Expert, Java 21, BA Expert, QA Expert để review source code, lập task list theo design, viết stories chi tiết (happy/unhappy), và test bằng Serenity BDD.
tags: [implementation-review, source-code, stories, serenity-bdd, multi-skill]
---

# Full-Stack Implementation Review & Story Writing Workflow

## Skills Tham Gia

| Skill | Vai Trò | Trách Nhiệm |
|-------|---------|-------------|
| **Java Architect Expert** | Lead Reviewer | Review kiến trúc backend, module structure, dependency direction |
| **Next.js Expert** | Frontend Reviewer | Review React/Vite architecture, plugin-based UI |
| **Java 21** | Code Quality | Review Java 21 features usage |
| **BA Expert** | Story Writer | Viết User Stories chi tiết (happy + unhappy cases) |
| **QA Expert** | Test Designer | Thiết kế Serenity BDD scenarios |

---

## Phase 1: Source Code Architecture Review

### 1.1 Backend Review (Java Architect + Java 21)

**Input**: Source code `pega-*` modules
**Reference**: `design.md` sections 1-7

**Checklist**:
- Module structure đúng design (pega-core → modules → pega-app)
- Package naming: vn.com.fecredit.bpm.<module>
- No circular dependencies
- Standard module structure: domain/, service/, repository/, api/, ui/, config/
- Rule entity + rules table đúng schema (JSONB, 7 statuses)
- StageTransition sealed interface
- case_history immutable
- Domain Events as Java Records
- @MockitoBean (not @MockBean)
- Virtual Threads, ScopedValue, Caffeine, Resilience4j

**Output**: `architecture-compliance-report.md`

### 1.2 Frontend Review (Next.js Expert)

- Shell SPA tại pega-app/frontend (port 5173 dev, build → static/ui)
- Module frontends: Vite library mode, ES module chunks
- UIModule Spring bean interface đúng contract
- Proxy config: /api → 8080, /ui/modules → 8080
- Lazy-load module chunks theo route
- Dual Portal routing (/studio, /portal)
- Constellation DX patterns (3-column layout, Chevron Stepper)

**Output**: `frontend-compliance-report.md`

---

## Phase 2: Task List Generation (Java Architect + BA Expert)

### 2.1 Gap Analysis: Design vs Implementation

So sánh design.md (31 sections, 140 gaps) với source code hiện tại:

1. Đọc design.md sections 1-31
2. Scan source code cho mỗi module
3. Tạo matrix: Design Feature → Implementation Status

**Output Format**:

```markdown
| # | Module | Feature | Design Section | Status | Priority |
|---|--------|---------|---------------|--------|----------|
| 1 | pega-core | Rule Resolution Engine | §1 | ✅/⚠️/❌ | P0/P1/P2 |
```

### 2.2 Task Breakdown (BA Expert)

Mỗi feature chưa implement → tạo Task với:
- Task ID: TASK-{module}-{number}
- Title: Mô tả ngắn
- Module: pega-* module
- Design Reference: Section number trong design.md
- Dependencies: Tasks phải hoàn thành trước
- Estimated Effort: S/M/L/XL
- Priority: P0 (Critical) / P1 (Important) / P2 (Nice-to-have)

**Output**: `implementation-task-list.md`

---

## Phase 3: User Story Writing (BA Expert)

### 3.1 Story Format (BẮT BUỘC)

Mỗi Task → 1 hoặc nhiều User Stories theo format:

```markdown
### STORY-{id}: {Title}

**As a** {role}
**I want to** {action}
**So that** {benefit}

**Module**: pega-{module}
**Design Ref**: design.md §{section}
**Task Ref**: TASK-{id}

#### Acceptance Criteria

**Happy Cases:**
1. GIVEN {precondition} WHEN {action} THEN {expected result}
2. GIVEN {precondition} WHEN {action} THEN {expected result}

**Unhappy Cases:**
1. GIVEN {precondition} WHEN {invalid action} THEN {error handling}
2. GIVEN {precondition} WHEN {edge case} THEN {graceful behavior}

**Edge Cases:**
1. GIVEN {boundary condition} WHEN {action} THEN {expected behavior}

#### Technical Notes
- Java class: {class name}
- API endpoint: {method} {path}
- JSONB schema: {rule type}
- Dependencies: {other stories}
```

### 3.2 Story Categories

| Category | Mô Tả | Ví Dụ |
|----------|-------|-------|
| **CRUD** | Tạo/Đọc/Sửa/Xóa Rule | Create Class, Update Property |
| **Engine** | Logic xử lý core | Rule Resolution, Flow Execution |
| **UI** | Designer Screens | Case Type Designer, Flow Designer |
| **Integration** | Connector/Service | REST Connector, Kafka Producer |
| **Security** | Auth/RBAC/ABAC | Login, Access Control |
| **Platform** | Infrastructure | Multi-tenancy, Caching, Events |

### 3.3 Unhappy Case Patterns (BẮT BUỘC cho mỗi story)

BA Expert PHẢI viết unhappy cases cho:

1. **Validation Errors**: Input không hợp lệ (null, empty, wrong format, too long)
2. **Not Found**: Resource không tồn tại (404)
3. **Conflict**: Duplicate, optimistic lock conflict (409)
4. **Authorization**: Không có quyền (403)
5. **Dependency Failure**: External system down, timeout (502/504)
6. **Boundary**: Max values, empty lists, circular references
7. **Concurrent**: Race conditions, parallel updates

**Output**: `user-stories.md`

---

## Phase 4: Serenity BDD Test Design (QA Expert)

### 4.1 Test Structure

```
src/test/
├── java/vn/com/fecredit/bpm/
│   ├── serenity/
│   │   ├── steps/          ← Step definitions
│   │   ├── actions/        ← Screenplay actions
│   │   ├── questions/      ← Screenplay questions
│   │   └── runners/        ← Test runners
│   └── features/           ← Feature files (Gherkin)
└── resources/
    └── features/
        ├── core/           ← Rule Resolution, Class Hierarchy
        ├── case_/          ← Case Lifecycle, Assignment
        ├── workflow/       ← Flow Execution
        ├── decision/       ← Decision Table, When Rule
        ├── integration/    ← Connectors
        ├── security/       ← RBAC, ABAC
        └── ui/             ← Designer Screens (E2E)
```

### 4.2 Feature File Format (BẮT BUỘC)

Mỗi User Story → 1 Feature File:

```gherkin
@story:STORY-001 @module:pega-core @priority:P0
Feature: Rule Resolution Engine
  As a Platform Developer
  I want Rule Resolution to find the best matching rule
  So that the correct business logic is applied

  Background:
    Given the system has tenant "test-tenant"
    And the following classes exist:
      | className          | parentClass | patternInheritance |
      | Work-FE-Loan       | Work-       | true               |
      | Work-FE-Loan-Personal | Work-FE-Loan | true            |

  # Happy Cases
  Scenario: Resolve rule by exact class match
    Given a rule "CalculateInterest" applies to "Work-FE-Loan-Personal"
    And the rule status is "AVAILABLE"
    When I resolve rule "CalculateInterest" for class "Work-FE-Loan-Personal"
    Then the resolved rule should apply to "Work-FE-Loan-Personal"

  Scenario: Resolve rule by pattern inheritance
    Given a rule "DefaultHarness" applies to "Work-FE-Loan"
    And no rule "DefaultHarness" applies to "Work-FE-Loan-Personal"
    When I resolve rule "DefaultHarness" for class "Work-FE-Loan-Personal"
    Then the resolved rule should apply to "Work-FE-Loan"

  # Unhappy Cases
  Scenario: Resolve non-existent rule returns empty
    When I resolve rule "NonExistent" for class "Work-FE-Loan"
    Then the resolution should return empty

  Scenario: Resolve rule with BLOCKED status is skipped
    Given a rule "BlockedRule" applies to "Work-FE-Loan" with status "BLOCKED"
    When I resolve rule "BlockedRule" for class "Work-FE-Loan"
    Then the resolution should return empty
```

### 4.3 Serenity BDD Step Definitions Pattern

```java
// vn.com.fecredit.bpm.serenity.steps
public class RuleResolutionSteps {
    @Steps RuleResolutionActions ruleActions;

    @Given("a rule {string} applies to {string}")
    public void createRule(String name, String appliesTo) {
        ruleActions.createRule(name, appliesTo, "AVAILABLE");
    }

    @When("I resolve rule {string} for class {string}")
    public void resolveRule(String name, String className) {
        ruleActions.resolveRule(className, name);
    }

    @Then("the resolved rule should apply to {string}")
    public void verifyResolution(String expectedClass) {
        ruleActions.verifyResolvedAppliesTo(expectedClass);
    }
}
```

### 4.4 Coverage Requirements

| Category | Min Scenarios | Happy:Unhappy Ratio |
|----------|--------------|-------------------|
| Core Engine | 50+ | 60:40 |
| Case Management | 40+ | 50:50 |
| Workflow | 30+ | 60:40 |
| Decision | 20+ | 50:50 |
| Integration | 20+ | 40:60 |
| Security | 30+ | 40:60 |
| UI (E2E) | 20+ | 70:30 |
| **TOTAL** | **210+** | **~55:45** |

**Output**: Feature files trong `src/test/resources/features/`

---

## Phase 5: Cross-Review & Sign-off

### 5.1 Review Matrix

| Artifact | Primary Reviewer | Secondary Reviewer |
|----------|-----------------|-------------------|
| architecture-compliance-report | Java Architect | Java 21 |
| frontend-compliance-report | Next.js Expert | Java Architect |
| implementation-task-list | BA Expert | Java Architect |
| user-stories | BA Expert | QA Expert |
| feature files (Serenity BDD) | QA Expert | BA Expert |

### 5.2 Sign-off Criteria

- [ ] Architecture compliance ≥ 90%
- [ ] Task list covers 100% design features
- [ ] Every story has ≥ 2 happy + ≥ 2 unhappy cases
- [ ] Every story has matching Serenity BDD feature file
- [ ] Feature files compile and parse without errors
- [ ] Total scenarios ≥ 210

---

## Execution Order

```
Phase 1 (Parallel):
  ├── 1.1 Backend Review (Java Architect + Java 21)
  └── 1.2 Frontend Review (Next.js Expert)

Phase 2 (Sequential, after Phase 1):
  ├── 2.1 Gap Analysis (Java Architect)
  └── 2.2 Task Breakdown (BA Expert)

Phase 3 (Sequential, after Phase 2):
  └── 3.1-3.3 Story Writing (BA Expert)

Phase 4 (Sequential, after Phase 3):
  └── 4.1-4.4 Serenity BDD Design (QA Expert)

Phase 5 (After all phases):
  └── Cross-Review & Sign-off (All skills)
```

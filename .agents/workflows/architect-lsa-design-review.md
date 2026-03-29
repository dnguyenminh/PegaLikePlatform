---
description: Workflow phối hợp Java Architect Expert và Pega LSA để review và cập nhật tài liệu thiết kế BPM Platform, đảm bảo 100% feature parity với Pega Infinity '25 và 100% requirements coverage.
tags: [design-review, architecture, pega-lsa, java-architect, iterative-review]
---

# Architect + LSA Design Review Workflow

Workflow này định nghĩa quy trình phối hợp giữa **Java Architect Expert** và **Pega LSA** để review tài liệu thiết kế, đảm bảo kiến trúc Java 21 + Spring Boot 3.5 đạt **100% feature parity** với Pega Infinity '25 và **100% requirements coverage**.

## Nguyên Tắc Cốt Lõi

### Mục Tiêu Bắt Buộc
- **100% Requirements Coverage**: Mọi requirement trong các file `requirements-*.md` phải được address trong design
- **100% Feature Parity**: Tất cả Pega '25 features trong scope phải có Java implementation tương ứng
- **Zero Critical Gaps**: Không còn gap nào ở mức Critical chưa có proposed solution

### Quy Trình Iterative
```
┌─────────────────────────────────────────────────────────────────────┐
│                    ITERATIVE REVIEW LOOP                            │
│                                                                     │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐     │
│  │  Phase 1 │───▶│  Phase 2 │───▶│  Phase 3 │───▶│  Phase 4 │     │
│  │  Prepare │    │ LSA Rev  │    │ Arch Rev │    │ Cross-Rev│     │
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘     │
│                                                        │            │
│                                                        ▼            │
│                                              ┌──────────────────┐   │
│                                              │ Coverage < 100%? │   │
│                                              └────────┬─────────┘   │
│                                                       │             │
│                              ┌────────────────────────┼─────────┐   │
│                              │ YES                    │ NO      │   │
│                              ▼                        ▼         │   │
│                    ┌──────────────────┐    ┌──────────────────┐ │   │
│                    │ Phase 5: Update  │    │ Phase 6: Sign-off│ │   │
│                    │ Design Document  │    │ (100% Achieved)  │ │   │
│                    └────────┬─────────┘    └──────────────────┘ │   │
│                             │                                   │   │
│                             └───────────────────────────────────┘   │
│                                      (Loop back to Phase 2)         │
└─────────────────────────────────────────────────────────────────────┘
```

## Vai Trò & Trách Nhiệm

| Vai Trò | Trách Nhiệm Chính | Expertise |
|---------|-------------------|-----------|
| **Pega LSA** | Feature parity với Pega '25, governance rule engine, class hierarchy, case lifecycle, Constellation UI patterns | Pega Infinity '25, PRPC, Constellation DX |
| **Java Architect** | Kiến trúc Java 21 đúng chuẩn (DDD, Clean Architecture, Virtual Threads, Sealed Classes), Gradle multi-module, plugin-based UI | Java 21, Spring Boot 3.5, PostgreSQL, Kafka |
| **Cả hai** | Cross-review gaps, thảo luận trade-offs, đề xuất cập nhật design document | Collaborative decision making |

---

## Phase 1: Chuẩn Bị (Preparation)

### 1.1 Thu Thập Tài Liệu
- **Skills**: `pega-lsa`, `java-architect-expert`
- **Actions**:
  1. Đọc design document hiện tại: `.kiro/specs/bpm-platform-brd/design.md`
  2. Đọc TẤT CẢ requirements files:
     - `requirements-A-rule-types-catalog.md` (A1-A29)
     - `requirements-B-oop-design.md` (B1-B7)
     - `requirements-C-designer-screens.md` (C1-C16)
     - `requirements-D-bpm-methodology.md` (D1-D11)
     - `requirements-E-portal-architecture.md` (E1-E5)
     - `requirements-F-technical.md` (F1-F3)
     - `requirements-G01-core-data-model.md` đến `requirements-G09-extended-details.md` (G1-G158)
     - `requirements-H-clipboard.md` đến `requirements-N-deployment.md` (H1-N5)
     - `requirements-O1-core-rules.md` đến `requirements-O4-integration-comm.md` (O1-O16)
  3. Đọc codebase hiện tại: `pega-core/`, `pega-case/`, `pega-workflow/`, etc.
  4. Đọc project conventions: `.kiro/steering/` files

### 1.2 Tra Cứu Knowledge Base (BẮT BUỘC)
- **Tools**: `mcp_knowledge_base_kb_search_smart`, `kb_read`, `kb_context`
- **Actions**:
  1. LSA tra cứu Pega '25 docs cho mỗi module đang review
  2. Architect tra cứu Java/Spring patterns tương ứng
  3. Ghi chú document IDs để tham chiếu trong review

### 1.3 Tạo Requirements Traceability Matrix
- **Output**: Bảng mapping mỗi requirement ID → design section → implementation status

```markdown
| Req ID | Requirement Title | Design Section | Status | Notes |
|--------|-------------------|----------------|--------|-------|
| A1.1   | Rule Entity Schema | §2.1 Rule Engine | ✅ Covered | |
| A1.2   | 158 Rule Types | §2.1.1 Rule Types | ⚠️ Partial | Missing 12 types |
| B1.1   | Class Hierarchy | §3.1 OOP Design | ✅ Covered | |
| ... | ... | ... | ... | ... |
```

---

## Phase 2: LSA Review — Pega Feature Parity

### 2.1 Rule Engine & Resolution
- **Skill**: `pega-lsa`
- **Requirements**: A1-A29, B1-B7
- **Checklist**:
  - [ ] Rule Resolution algorithm có đủ 8 Ruleset List Layers không?
  - [ ] Pattern Inheritance + Directed Inheritance đúng thứ tự?
  - [ ] Circumstance-based Rule Specialization (property, date, template) được hỗ trợ?
  - [ ] Shadowing Policy đúng chuẩn Pega?
  - [ ] Cache invalidation strategy cho Rule Resolution?
  - [ ] 158 Rule Types đều có JSONB schema definition?

### 2.2 Case Lifecycle Management
- **Skill**: `pega-lsa`
- **Requirements**: D1-D11, G4-G7
- **Checklist**:
  - [ ] 4 loại Stage: Create, Primary, Alternate, Resolution?
  - [ ] Stage transitions: Auto, Manual, Conditional?
  - [ ] Alternate Stage re-entry về Primary path?
  - [ ] Stage entrance criteria và skip conditions?
  - [ ] Case status mapping theo Pega conventions (New → Open → Pending → Resolved)?
  - [ ] Case Locking Strategy (Optimistic/Pessimistic)?
  - [ ] Pulse/Comments Collaboration?
  - [ ] Attachments Management?

### 2.3 Urgency & SLA Model
- **Skill**: `pega-lsa`
- **Requirements**: D8, G67-G70
- **Checklist**:
  - [ ] Urgency model 0-100 với Declare Expression?
  - [ ] SLA 3 mốc: Goal, Deadline, Passed-Deadline?
  - [ ] SLA multi-level: Case, Stage, Process, Step?
  - [ ] Service Calendar support?
  - [ ] SLA pause khi Pending?

### 2.4 Data Virtualization & Clipboard
- **Skill**: `pega-lsa`
- **Requirements**: H1-H5, G1-G3, G13-G17
- **Checklist**:
  - [ ] Data Page scopes: Thread, Requestor, Node?
  - [ ] Refresh strategies: Reload Once, Reload on Interval, No Cache?
  - [ ] Clipboard dot-notation property access?
  - [ ] Page/PageList/PageGroup operations?
  - [ ] Declare Trigger/OnChange/Index Rules?

### 2.5 Constellation UI Patterns
- **Skill**: `pega-lsa`
- **Requirements**: E1-E5, G18-G22
- **Checklist**:
  - [ ] Metadata-driven UI (DX API pattern)?
  - [ ] Dual Portal: Studio vs Operator?
  - [ ] 3-column Case Worker layout (Summary, Work Area, Utilities)?
  - [ ] Stages Path (Chevron Stepper)?
  - [ ] Semantic Form Engine coverage cho 158 Rule Types?

### 2.6 Security & Governance
- **Skill**: `pega-lsa`
- **Requirements**: G55-G66
- **Checklist**:
  - [ ] RBAC: Access Group → Roles → Privileges?
  - [ ] ABAC: Property-level masking?
  - [ ] Ruleset versioning lifecycle: Open → Locked → Available?
  - [ ] Guardrail compliance checks?

### 2.7 Integration & Connectors
- **Skill**: `pega-lsa`
- **Requirements**: G23-G54
- **Checklist**:
  - [ ] REST Connector với OAuth2/API Key?
  - [ ] SQL Connector với connection pooling?
  - [ ] Kafka Connector với consumer groups?
  - [ ] SOAP/JMS/MQ/File/Email Connectors?
  - [ ] Activity Rule Execution?

---

## Phase 3: Java Architect Review — Technical Architecture

### 3.1 Module Architecture
- **Skill**: `java-architect-expert`
- **Requirements**: F1-F3
- **Checklist**:
  - [ ] Gradle multi-module đúng dependency direction? (`pega-app` → modules → `pega-core`)
  - [ ] Không có circular dependencies?
  - [ ] Mỗi module có cấu trúc chuẩn: domain/, service/, repository/, api/, ui/, config/?
  - [ ] Package naming: `vn.com.fecredit.bpm.<module>`?

### 3.2 Java 21 Features
- **Skill**: `java-architect-expert`, `java21`
- **Requirements**: F1.1-F1.5
- **Checklist**:
  - [ ] Records cho DTOs và Domain Events?
  - [ ] Sealed Classes cho error hierarchy và StageTransition?
  - [ ] Pattern Matching cho instanceof và switch?
  - [ ] Virtual Threads cho concurrent processing?
  - [ ] ScopedValue cho Clipboard và Tenant context?

### 3.3 Spring Boot 3.5 Patterns
- **Skill**: `java-architect-expert`
- **Requirements**: F1.6-F1.10
- **Checklist**:
  - [ ] `@MockitoBean` thay vì `@MockBean` (deprecated)?
  - [ ] ApplicationEvents + Virtual Thread executor cho EventBus?
  - [ ] Caffeine cache cho Rule Resolution và Data Pages?
  - [ ] Resilience4j cho Circuit Breaker, Retry, Timeout?
  - [ ] Flyway cho database migrations?

### 3.4 Plugin-Based UI Architecture
- **Skill**: `java-architect-expert`
- **Requirements**: E3, E4
- **Checklist**:
  - [ ] Single server (`pega-app` port 8080)?
  - [ ] Vite library mode cho mỗi module frontend?
  - [ ] UIModule Spring bean interface đúng contract?
  - [ ] `gradle/frontend.gradle` shared script?
  - [ ] Shell SPA lazy-load module chunks?

### 3.5 Data Persistence
- **Skill**: `java-architect-expert`
- **Requirements**: F2.1-F2.5, J1-J4
- **Checklist**:
  - [ ] PostgreSQL JSONB cho schema-less rule storage?
  - [ ] Exposed columns cho search/routing metadata?
  - [ ] Schema-per-tenant cho multi-tenancy?
  - [ ] Flyway tenant-aware migrations?

### 3.6 Event-Driven Architecture
- **Skill**: `java-architect-expert`
- **Requirements**: I1-I5
- **Checklist**:
  - [ ] Domain Events là Java Records (immutable)?
  - [ ] Transactional Outbox pattern cho Kafka?
  - [ ] Idempotent consumer (eventId dedup)?
  - [ ] Dead Letter Queue cho failed events?

### 3.7 Monitoring & Observability
- **Skill**: `java-architect-expert`
- **Requirements**: K1-K5
- **Checklist**:
  - [ ] Micrometer metrics?
  - [ ] Distributed tracing (OpenTelemetry)?
  - [ ] Structured logging (JSON)?
  - [ ] Health checks?

### 3.8 Error Handling & Resilience
- **Skill**: `java-architect-expert`
- **Requirements**: L1-L6
- **Checklist**:
  - [ ] Global exception handler?
  - [ ] Retry với exponential backoff?
  - [ ] Circuit breaker patterns?
  - [ ] Graceful degradation?

---

## Phase 4: Cross-Review & Thảo Luận

### 4.1 Cuộc Thảo Luận Bắt Buộc (MANDATORY DISCUSSION)

**Format thảo luận:**

```
┌─────────────────────────────────────────────────────────────────────┐
│                    DISCUSSION SESSION                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  🔷 PEGA LSA:                                                       │
│  "Tôi thấy requirement {X} chưa được cover trong design.            │
│   Trong Pega '25, feature này hoạt động như sau: {description}.     │
│   Đề xuất thêm vào design section {Y}."                             │
│                                                                     │
│  🔶 JAVA ARCHITECT:                                                 │
│  "Đồng ý với LSA. Về mặt implementation, tôi đề xuất:               │
│   - Sử dụng {Java pattern} cho feature này                          │
│   - Module chịu trách nhiệm: {module}                               │
│   - Estimated effort: {S/M/L/XL}                                    │
│   Có concern về {trade-off} cần thảo luận thêm."                    │
│                                                                     │
│  🔷 PEGA LSA:                                                       │
│  "Về concern {trade-off}, trong Pega họ giải quyết bằng {approach}. │
│   Tôi nghĩ chúng ta có thể áp dụng tương tự."                       │
│                                                                     │
│  🔶 JAVA ARCHITECT:                                                 │
│  "Đồng ý. Tôi sẽ document proposed solution vào GAP-{N}."           │
│                                                                     │
│  ✅ CONSENSUS REACHED: GAP-{N} với proposed solution {summary}      │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.2 Mapping Table: Pega Concept → Java Implementation

| Pega Concept | Java Implementation | Module | Req IDs | Status |
|-------------|-------------------|--------|---------|--------|
| Rule Resolution (Situational Layer Cake) | `RuleResolutionService` + Caffeine cache | `pega-core` | A1-A5, B2-B6 | ☐ Review |
| Class Hierarchy (@baseclass → Work- → ...) | `ClassDefinition` entity + Pattern Inheritance algo | `pega-core` | B1 | ☐ Review |
| Circumstance Rules | `CircumstanceEvaluator` sealed interface | `pega-core` | B7 | ☐ Review |
| Case Lifecycle (Stages/Processes/Steps) | `CaseTypeDefinition` + `CaseInstance` + sealed `StageTransition` | `pega-case` | D1-D11 | ☐ Review |
| Flow (BPMN shapes + connectors) | `FlowDefinition` JSONB + `FlowExecutionService` | `pega-workflow` | G5-G7 | ☐ Review |
| Decision Table/Tree/When | `DecisionService` + evaluators | `pega-decision` | G8-G12 | ☐ Review |
| Data Page (Data Virtualization) | `DataPageService` + Caffeine scope-based cache | `pega-data` | H1-H5, G1-G3 | ☐ Review |
| Clipboard (ScopedValue) | `TenantContext` + ScopedValue | `pega-data` | H1 | ☐ Review |
| Declare Trigger/OnChange/Index | `DeclarativeRuleService` | `pega-data` | G13-G17 | ☐ Review |
| Constellation UI (DX API) | Semantic Form Engine + UIModule plugins | `pega-ui` | E1-E5, G18-G22 | ☐ Review |
| SLA Engine (Goal/Deadline/Passed) | `SLAService` + `sla_instances` table | `pega-sla` | D8, G67-G70 | ☐ Review |
| RBAC/ABAC | Spring Security + `AccessControlService` | `pega-security` | G55-G66 | ☐ Review |
| Connectors (REST/SQL/Kafka) | `ConnectorService` + Resilience4j | `pega-integration` | G23-G54 | ☐ Review |
| Activity Rule Execution | `ActivityExecutionService` | `pega-workflow` | G7 | ☐ Review |
| EventBus | Spring ApplicationEvents + Virtual Threads | `pega-core` | I1-I5 | ☐ Review |
| Pulse/Comments | `PulseService` + `case_comments` table | `pega-case` | G71 | ☐ Review |
| Attachments | `AttachmentService` + `case_attachments` table | `pega-case` | G72 | ☐ Review |
| Case Locking | `CaseLockingService` | `pega-case` | D9 | ☐ Review |

### 4.3 Gap Identification Process

1. **LSA** xác định feature Pega '25 chưa có trong design, trích dẫn requirement ID
2. **Architect** đánh giá feasibility và đề xuất Java implementation
3. **Thảo luận** trade-offs và alternatives
4. Cả hai thống nhất priority: Critical / Important / Nice-to-have
5. Ghi gaps vào design document với format:

```markdown
### GAP-{number}: {Tên gap}
- **Pega Feature**: {Mô tả feature trong Pega '25}
- **KB Reference**: doc #{id} - {title}
- **Requirement IDs**: {A1.1, B2.3, ...}
- **Current State**: {Trạng thái hiện tại trong design}
- **Proposed Solution**: {Đề xuất implementation chi tiết}
- **Module**: {Module chịu trách nhiệm}
- **Priority**: Critical / Important / Nice-to-have
- **Estimated Effort**: S / M / L / XL
- **Discussion Notes**: {Tóm tắt thảo luận giữa LSA và Architect}
```

### 4.4 Coverage Calculation

```
Requirements Coverage = (Covered Requirements / Total Requirements) × 100%

Covered = ✅ (fully addressed in design)
Partial = ⚠️ (partially addressed, needs gap)
Missing = ❌ (not addressed, needs gap)

Target: 100% Coverage (all ✅)
```

---

## Phase 5: Cập Nhật Design Document

### 5.1 Update Process
- **Actions**:
  1. LSA cập nhật các section liên quan đến Pega feature parity
  2. Architect cập nhật các section liên quan đến Java architecture
  3. Cả hai review cross-changes
  4. Cập nhật design.md với:
     - Tham chiếu KB document IDs
     - Requirement IDs cho mỗi section
     - Proposed solutions cho tất cả gaps

### 5.2 Design Document Sections to Review

| Section | LSA Review | Architect Review | Req IDs |
|---------|-----------|-----------------|---------|
| System Architecture Overview | ✅ Feature completeness | ✅ Module structure | F1-F3 |
| Rule Engine Design | ✅ Resolution algorithm | ✅ Java implementation | A1-A29, B1-B7 |
| Case Management Design | ✅ Lifecycle, Stages | ✅ Entity model, sealed classes | D1-D11 |
| Workflow Engine Design | ✅ BPMN shapes, routing | ✅ Flow execution engine | G5-G7 |
| Data Model Design | ✅ Class hierarchy, Data Pages | ✅ JSONB schema, caching | G1-G3, H1-H5 |
| UI Architecture | ✅ Constellation patterns | ✅ Plugin-based UI, Vite | E1-E5, G18-G22 |
| Security Design | ✅ RBAC/ABAC, Access Groups | ✅ Spring Security config | G55-G66 |
| Integration Design | ✅ Connector types | ✅ Resilience4j patterns | G23-G54 |
| Event Architecture | ✅ Domain events catalog | ✅ Spring Events, Kafka | I1-I5 |
| Performance Design | ✅ SLA targets | ✅ Virtual Threads, caching | K1-K5 |

### 5.3 Output Artifacts
Sau khi hoàn thành mỗi iteration, các artifacts sau phải được cập nhật:
1. `design.md` — Tài liệu thiết kế chính (cập nhật gaps + proposed solutions)
2. `architecture-review-report.md` — Báo cáo review chi tiết với thảo luận
3. Requirements Traceability Matrix — Cập nhật coverage status

---

## Phase 6: Sign-off (Chỉ khi đạt 100%)

### 6.1 Approval Criteria (TẤT CẢ phải đạt)

| Criteria | Target | Current |
|----------|--------|---------|
| Requirements Coverage | 100% | ☐ Calculate |
| Feature Parity với Pega '25 | 100% | ☐ Calculate |
| Critical Gaps | 0 | ☐ Count |
| Important Gaps với Proposed Solution | 100% | ☐ Calculate |
| Design có tham chiếu KB document IDs | ✅ | ☐ Verify |
| Codebase conventions tuân thủ `.kiro/steering/` | ✅ | ☐ Verify |

### 6.2 Iteration Decision

```
IF Requirements Coverage < 100% OR Feature Parity < 100% OR Critical Gaps > 0:
    → Loop back to Phase 2 (LSA Review)
    → Continue iterating until all criteria met
ELSE:
    → Proceed to Sign-off
    → Generate final report
```

### 6.3 Final Sign-off Format

```markdown
## Architecture Review Sign-off

**Review Date**: {date}
**Iteration**: {N}
**Reviewers**: Pega LSA + Java Architect Expert

### Coverage Summary
- Requirements Coverage: 100% ({X}/{X} requirements)
- Feature Parity: 100%
- Critical Gaps: 0
- Important Gaps: {Y} (all with proposed solutions)
- Nice-to-have Gaps: {Z} (deferred to backlog)

### Approval
- [x] LSA xác nhận feature parity 100% với Pega '25
- [x] Architect xác nhận Java architecture đúng chuẩn
- [x] Không còn Critical gaps
- [x] Tất cả Important gaps có proposed solution
- [x] Design document có tham chiếu KB document IDs
- [x] Codebase conventions tuân thủ

**VERDICT: APPROVED FOR IMPLEMENTATION**
```

### 6.4 Escalation
- Nếu LSA và Architect không đồng ý sau 3 iterations → escalate lên BA Expert để arbitrate
- Nếu gap quá lớn (XL effort) → tạo spec mới thay vì patch design document

---

## Appendix: Requirements Files Reference

| File | Req Range | Count |
|------|-----------|-------|
| requirements-A-rule-types-catalog.md | A1-A29 | 29 |
| requirements-B-oop-design.md | B1-B7 | 7 |
| requirements-C-designer-screens.md | C1-C16 | 16 |
| requirements-D-bpm-methodology.md | D1-D11 | 11 |
| requirements-E-portal-architecture.md | E1-E5 | 5 |
| requirements-F-technical.md | F1-F3 | 3 |
| requirements-G01 to G09 | G1-G158 | 158 |
| requirements-H-clipboard.md | H1-H5 | 5 |
| requirements-I-events.md | I1-I5 | 5 |
| requirements-J-multi-tenancy.md | J1-J4 | 4 |
| requirements-K-monitoring.md | K1-K5 | 5 |
| requirements-L-error-handling.md | L1-L6 | 6 |
| requirements-M-testing.md | M1-M5 | 5 |
| requirements-N-deployment.md | N1-N5 | 5 |
| requirements-O1 to O4 | O1-O16 | 16 |
| **TOTAL** | | **~280** |

---

## Appendix: Discussion Template

```markdown
## Discussion Session #{N} — {Date}

### Topic: {Gap/Feature being discussed}

**🔷 PEGA LSA:**
> {LSA's analysis and Pega '25 reference}

**🔶 JAVA ARCHITECT:**
> {Architect's technical assessment and Java implementation proposal}

**🔷 PEGA LSA:**
> {LSA's response to technical proposal}

**🔶 JAVA ARCHITECT:**
> {Architect's final recommendation}

### Consensus
- **Decision**: {Agreed approach}
- **Gap ID**: GAP-{N}
- **Priority**: {Critical/Important/Nice-to-have}
- **Effort**: {S/M/L/XL}
- **Action Items**:
  1. {Action 1}
  2. {Action 2}
```

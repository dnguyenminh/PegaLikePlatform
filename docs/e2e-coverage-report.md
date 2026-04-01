# E2E Test Coverage — Live Document

**Platform:** AntiGravity BPM Platform
**Date:** 2026-03-30
**Reviewers:** 2 BA Experts + 2 QA Experts (parallel review)
**Baseline:** 56 feature files · 335 scenarios · 927 unit tests (0 failures)

---

## Executive Summary

| Dimension | Total | Covered | Coverage |
|-----------|-------|---------|----------|
| API Endpoints | 38 | 32 | **84%** |
| Main Tasks (48) | 48 | 45 | **94%** |
| Critical GAPs (4) | 4 | 3.5 | **88%** |
| Correctness Properties (30) | 30 | 22 explicit + 6 implicit | **93%** |
| DB Tables (14) | 14 | 14 | **100%** |
| BRD Section B (OOP) | 7 | 7 | **100%** |
| BRD Section D (BPM) | 11 | 10.5 | **95%** |
| BRD Section C (Designers) | 16 | 3 | **9%** 🔴 |
| BRD Section G (Rule Props) | 158 | ~55 | **35%** 🔴 |

---

## 1. BRD Requirements Coverage (BA Expert #1)

### Section Coverage Summary

| Section | Reqs | Coverage | Risk |
|---------|------|----------|------|
| A: Rule Types (A1-A29) | 29 | ~55% | 🟡 MEDIUM |
| B: OOP Design (B1-B7) | 7 | 100% | 🟢 LOW |
| C: Designer Screens (C1-C16) | 16 | ~9% | 🔴 HIGH |
| D: BPM Methodology (D1-D11) | 11 | ~95% | 🟢 LOW |
| E: Portal Architecture (E1-E7) | 7 | ~57% | 🟡 MEDIUM |
| F: Technical (F1-F3) | 3 | ~67% | 🟡 MEDIUM |
| G: Rule Properties (G1-G158) | 158 | ~35% | 🔴 HIGH |
| H: Clipboard (H1-H5) | 5 | 100% | 🟢 LOW |
| I: Events (I1-I5) | 5 | 100% | 🟢 LOW |
| J: Multi-Tenancy (J1-J4) | 4 | 100% | 🟢 LOW |
| K: Monitoring (K1-K5) | 5 | 100% | 🟢 LOW |
| L: Error Handling (L1-L6) | 6 | ~50% | 🟡 MEDIUM |
| M: Testing (M1-M5) | 5 | META | 🟢 LOW |
| N: Deployment (N1-N6) | 6 | ~33% | 🟡 MEDIUM |
| O: Production-Ready (O1-O16) | 16 | ~69% | 🟡 MEDIUM |

### Correctness Property Coverage (30 Properties)

| Status | Properties | Count |
|--------|-----------|-------|
| ✅ Explicit E2E | P1-7, P9-14, P16-17, P19, P21, P23-26, P29 | 22 |
| ⚠️ Implicit E2E | P8, P18, P27, P28, P30 | 5 |
| ⚠️ Weak | P15, P20 | 2 |
| ❌ Missing | P22 (Semantic Form Engine) | 1 |

---

## 2. User Journey & Integration Gaps (BA Expert #2)

### Persona Coverage

| Persona | Journeys Tested | Journeys Missing | Coverage |
|---------|----------------|-----------------|----------|
| System Architect | 16/20 | App creation wizard, full ruleset lifecycle, import/export, guardrail review | 80% |
| Case Worker | 7/14 | Claim/release/delegate/transfer, notifications UI, search, bulk actions | 50% 🟡 |
| Manager | 2/9 | Supervision dashboard, reassignment, SLA monitoring, team metrics | 22% 🔴 |
| Admin | 1/11 | Operator/role/org management, tenant config, system health, backup | 9% 🔴 |

### Top 12 Cross-Module Integration Gaps (No E2E)

| # | Integration Path | Priority |
|---|-----------------|----------|
| 1 | workflow → notification (SendEmailShape in flow) | P0 |
| 2 | workflow → integration (IntegratorShape calls connector) | P0 |
| 3 | sla → notification (escalation triggers notification) | P0 |
| 4 | workflow → sla (assignment SLA linked to flow) | P1 |
| 5 | agentic → case (blueprint converts to CaseType) | P1 |
| 6 | integration → case (inbound service creates case) | P1 |
| 7 | workflow → agentic (AgentShape/GenAIConnectShape) | P1 |
| 8 | case → integration (case data sync to external) | P2 |
| 9 | sla → workflow (SLA breach triggers flow action) | P2 |
| 10 | reporting → case (dashboard real-time data) | P2 |
| 11 | security → workflow (RBAC in flow routing) | P2 |
| 12 | data → integration (DataPage loads from connector) | P2 |

---

## 3. Test Quality Audit (QA Expert #1)

### Overall Scorecard

| Dimension | Score | Grade |
|-----------|-------|-------|
| Step Definition Health | 3/10 | 🔴 POOR |
| Scenario Quality (Gherkin) | 7/10 | 🟢 GOOD |
| Coverage Depth | 5/10 | 🟡 NEEDS IMPROVEMENT |
| Test Data Strategy | 2/10 | 🔴 POOR |
| Automation Readiness | 4/10 | 🟡 NEEDS IMPROVEMENT |
| Infrastructure | 6/10 | 🟡 NEEDS IMPROVEMENT |
| **Overall** | **4.5/10** | **Gherkin is good; implementation behind it is the problem** |

### Critical Issues Found

| Issue | Count | Impact |
|-------|-------|--------|
| Stub step implementations (no-op `/* verified */`) | 145 | False confidence — tests pass without verifying |
| Loose assertions (`isIn(200, 403, 500)`) | 93 | Masks real failures |
| Duplicate step patterns | 44 | Cucumber ambiguity errors |
| Dead code (`DUP-REMOVED` comments) | 140 | Maintenance burden |
| `Thread.sleep()` calls | 21 | Flaky tests |
| QA-round named files (not domain-aligned) | 10 | Undiscoverable steps |

### Domain Quality Ratings

| Domain | Scenarios | Rating |
|--------|-----------|--------|
| Core | 46 | GOOD ✅ |
| Case | 49 | GOOD ✅ |
| Workflow | 21 | GOOD ✅ |
| Decision | 18 | GOOD ✅ |
| Data | 20 | GOOD ✅ |
| Journey | 50 | GOOD ✅ |
| DevOps | 6 | GOOD ✅ |
| SLA | 18 | NEEDS IMPROVEMENT ⚠️ |
| Security | 25 | NEEDS IMPROVEMENT ⚠️ |
| Auth | 7 | NEEDS IMPROVEMENT ⚠️ |
| Integration | 9 | NEEDS IMPROVEMENT ⚠️ |
| Notification | 11 | NEEDS IMPROVEMENT ⚠️ |
| Reporting | 5 | NEEDS IMPROVEMENT ⚠️ |
| Agentic | 4 | NEEDS IMPROVEMENT ⚠️ |
| Monitoring | 5 | NEEDS IMPROVEMENT ⚠️ |
| UI | 24 | POOR 🔴 |

---

## 4. Traceability Report (QA Expert #2)

### Uncovered API Endpoints (6 of 38)

| Endpoint | Method | Risk |
|----------|--------|------|
| `/api/v1/rulesets` | GET | Medium |
| `/api/v1/rulesets` | POST | Medium |
| `/api/v1/rulesets/{name}/versions` | GET | Medium |
| `/api/v1/rulesets/{name}/versions` | POST | Medium |
| `/api/v1/auth/refresh` | POST | **High** |
| `/api/v1/ui/schemas/{ruleType}` | GET | Low |

### Critical GAP E2E Status

| GAP | Name | E2E Status |
|-----|------|-----------|
| GAP-001 | Circumstance Rules | ✅ 5 scenarios |
| GAP-003 | Stage Types | ✅ 6 scenarios |
| GAP-004 | Stage Entrance/Skip | ✅ 2 scenarios |
| GAP-017 | Activity Execution | ⚠️ 1 scenario (partial) |

### DB Table Coverage: 14/14 (100%) ✅

---

## 5. Prioritized Action Plan

### 🔴 P0 — Do Immediately (3 days)

| # | Action | New Scenarios | Impact |
|---|--------|--------------|--------|
| 1 | **Fix 145 stub step implementations** — implement real assertions or mark `@skip` | 0 (fix existing) | Eliminates false confidence |
| 2 | **Fix 93 loose assertions** — exact status codes | 0 (fix existing) | Catches masked regressions |
| 3 | **Add sla→notification escalation chain E2E** | ~5 | Covers P0 integration gap |

### 🟡 P1 — Next Sprint (5 days)

| # | Action | New Scenarios | Impact |
|---|--------|--------------|--------|
| 4 | **Consolidate 33 step def files → ~15 domain-aligned** | 0 (refactor) | Eliminates 44 duplicates + 140 dead code |
| 5 | **Add token refresh E2E** (`/auth/refresh`) | ~3 | Covers HIGH risk endpoint gap |
| 6 | **Add ruleset CRUD E2E** (4 endpoints) | ~6 | Covers 4 Medium risk endpoints |
| 7 | **Add workflow→integration E2E** (IntegratorShape) | ~4 | Covers P0 integration gap |
| 8 | **Add activity execution E2E** (GAP-017 full) | ~5 | Completes Critical GAP coverage |
| 9 | **Replace 21 Thread.sleep with Awaitility** | 0 (fix existing) | Eliminates flakiness |

### 🟢 P2 — This Quarter (12 days)

| # | Action | New Scenarios | Impact |
|---|--------|--------------|--------|
| 10 | **Add Designer Screen E2E** (C3-C15, 13 designers) | ~40 | Closes biggest BRD gap (9%→60%) |
| 11 | **Add Manager persona journeys** | ~10 | Closes 22%→60% persona gap |
| 12 | **Add Admin Console E2E** | ~8 | Closes 9%→40% persona gap |
| 13 | **Add Property 22 validation** (Semantic Form Engine) | ~1 (parameterized) | Closes last Property gap |
| 14 | **Implement test data factory + cleanup** | 0 (infrastructure) | Enables parallel execution |
| 15 | **Add SSO/OIDC E2E flow** | ~5 | Enterprise SSO validation |

### After All Actions

| Metric | Current | Target |
|--------|---------|--------|
| Feature files | 56 | ~70 |
| Scenarios | 335 | ~420 |
| Stub implementations | 145 | 0 |
| Loose assertions | 93 | 0 |
| Step def files | 33 | ~15 |
| Quality score | 4.5/10 | 7/10 |

---

*Generated by parallel review: 2 BA Experts + 2 QA Experts*
*Next review scheduled: After P0+P1 actions complete*


---

## 6. Rule Type → Feature File Plan (Added 2026-03-30)

**Xem chi tiết:** [`docs/e2e-rule-types-plan.md`](e2e-rule-types-plan.md)

**Nguyên tắc:** 1 Rule Type = 1 Feature File (BDD Living Document)

| Metric | Count |
|--------|-------|
| Total Rule Types | 100 (unique, excl. variants) |
| ✅ Already covered | 25 (25%) |
| ⚠️ Partial coverage | 10 (10%) |
| 🔴 Need new feature file | 65 (65%) |

**Directory:** `pega-e2e/src/test/resources/features/rules/{group}/`

**Implementation Batches:**
1. Batch 1: 16 Production-Ready types (O1-O16) — **START HERE**
2. Batch 2: 10 Core Engine types (B1-B7)
3. Batch 3: 12 Case & Workflow types (D1-D11)
4. Batch 4: 8 Decision & Data types (A4-A5)
5. Batch 5: 24 Integration types (A6, A25)
6. Batch 6: 12 Security types (A8, A21, A27)
7. Batch 7: 76 Remaining types

# Pega Feature Parity Validation Workflow

Workflow kiểm chứng toàn diện rằng BPM Platform đã implement đúng và đầy đủ các feature của Pega Infinity '25.
Mỗi Phase do một Expert chịu trách nhiệm, sử dụng Playwright (UI) + API calls + Knowledge Base.

**Nguyên tắc:** Không chỉ "nhìn" mà phải "làm" — tạo, sửa, xóa, tìm kiếm, thực thi từng loại rule.

---

## Phase 1: BA Expert — Kiểm Chứng Rule CRUD & Designer Screens

**Skill**: `ba-expert`, `pega-lsa`
**Tool**: Playwright + REST API + Knowledge Base

### 1.1 Case Management (pega-case module)

#### 1.1.1 Case Type CRUD
- [ ] **Tạo Case Type mới** qua UI: Click "+ New Case Type" → Nhập name, icon, description → Save
- [ ] **Verify Case Type lưu đúng** qua API: `GET /api/v1/cases` → verify JSON response chứa case type mới
- [ ] **Mở Case Type Designer** → Verify 4 tabs: Workflow, Data Model, Views, Settings
- [ ] **Sửa Case Type**: Thêm Stage mới → Save → Reload → Verify Stage vẫn còn
- [ ] **Xóa Case Type**: Delete → Verify không còn trong list

#### 1.1.2 Stage/Process/Step CRUD (trong Case Type Designer)
- [ ] **Thêm Stage**: Click "+ Add stage" → Nhập tên "Verification" → Verify hiển thị trên canvas
- [ ] **Thêm Process**: Click "+ Add process" (sequential hoặc parallel) trong Stage → Nhập tên → Verify
- [ ] **Thêm Step**: Trong Process, click "Step" → Chọn Step type từ dropdown menu:
  - **Collect information**: Tạo form thu thập dữ liệu từ user → Verify form builder mở
  - **Approve/Reject**: Tạo step phê duyệt → Verify tự động tạo Alternate Stage
  - **Multi-step Form**: Chia form dài thành nhiều màn hình → Verify multiple screens
  - **More > Processes**: Gọi Process khác (Subprocess) → Verify subprocess link
  - **More > User action**: Hành động thủ công (predefined task) → Verify
  - **More > Automations**: Hành động tự động — chọn từ danh sách:
    - Send email, Create child/Remote Case, Attach content, Create PDF
    - Run Agent, Post message (Pulse), Populate Data Transform
    - Move to Stage, Pause/Resume Process, Find duplicates, v.v.
  - **(Ref: KB #5848 — Step types, KB #5642 — Adding Steps to Processes)**
- [ ] **Cấu hình Step**: Click Step → Verify Context Panel mở → Cấu hình Routing (assign to user/Work Queue), View (chọn form), SLA → Save
- [ ] **Cấu hình Stage Transition**: Click Stage → Verify có thể chọn Auto/Manual/Conditional
- [ ] **Xóa Step/Process/Stage**: Verify xóa hoạt động, canvas cập nhật

#### 1.1.3 Data Model Tab
- [ ] **Thêm Field**: Click "+ Add Field" → Nhập name, chọn type (Text/Integer/Date/Page/PageList...) → Verify
- [ ] **Verify 12 data types** có trong dropdown: TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PICKLIST, PAGE, PAGE_LIST, TEXT_LIST (tối thiểu)
- [ ] **Sửa Field**: Đổi type, đổi Required/Optional → Save → Verify
- [ ] **Xóa Field**: Delete → Verify

#### 1.1.4 Views Tab
- [ ] **Tạo View mới**: Click "+ Add View" → Verify form builder hiển thị
- [ ] **Kéo thả fields** vào view (nếu có drag-drop) hoặc chọn fields
- [ ] **Cấu hình field visibility**: Required / Optional / Read-only

#### 1.1.5 Settings Tab
- [ ] **Verify General section**: Case Type Name, Display Label, Case Prefix, Category, Starting Process
- [ ] **Verify SLA section**: Goal/Deadline/Passed-Deadline với color coding (xanh/vàng/đỏ)
- [ ] **Verify Security section**: Enable Audit Trail toggle, Enable Case Locking toggle
- [ ] **Sửa settings** → Save → Reload → Verify giá trị persist

#### 1.1.6 Case Instance Lifecycle (API)
- [ ] **Tạo Case Instance**: `POST /api/v1/cases` → Verify response có ID dạng `C-xxxxx`, status `New`
- [ ] **Advance Case**: `PUT /api/v1/cases/{id}/advance` → Verify status chuyển sang `Open`
- [ ] **Assign Case**: `PUT /api/v1/cases/{id}/assign` → Verify assigned_to cập nhật
- [ ] **Get Worklist**: `GET /api/v1/worklist/{operatorId}` → Verify case xuất hiện
- [ ] **Get Case History**: `GET /api/v1/cases/{id}/history` → Verify audit trail ghi nhận
- [ ] **Resolve Case**: `PUT /api/v1/cases/{id}/resolve` → Verify status `Resolved-Completed`

### 1.2 Workflow / Flow (pega-workflow module)

#### 1.2.1 Flow CRUD
- [ ] **Xem danh sách Flows**: Navigate to Flows → Verify list hiển thị
- [ ] **Tạo Flow mới**: Click "+ Tạo Flow" → Nhập name, appliesTo → Save
- [ ] **Mở Flow Designer**: Click vào Flow → Verify canvas BPMN hiển thị (hoặc placeholder)
- [ ] **Verify Flow lưu đúng** qua API: `GET /api/v1/flows` → verify JSON

#### 1.2.2 Flow Designer Canvas (C2)
- [ ] **Verify Start Shape** có sẵn trên canvas
- [ ] **Thêm Shape**: Kéo từ palette hoặc click add → Verify 10 loại Shape
- [ ] **Vẽ Connector**: Nối 2 shapes → Verify connector hiển thị
- [ ] **Cấu hình Shape**: Click shape → Verify Properties Panel mở
- [ ] **Zoom/Pan**: Verify zoom in/out hoạt động
- [ ] **Save Flow**: Save → Verify JSON payload đúng schema

### 1.3 Decision Rules (pega-decision module)

#### 1.3.1 Decision Table CRUD (C3)
- [ ] **Xem danh sách**: Navigate to Decision Tables → Verify list
- [ ] **Tạo Decision Table mới**: Nhập name, appliesTo, conditions, results → Save
- [ ] **Verify bảng hiển thị**: Condition columns + Result column + rows
- [ ] **Thêm/xóa row**: Verify CRUD trên rows
- [ ] **Chọn Evaluation Strategy**: First Hit / All Hits / Weighted
- [ ] **Evaluate Decision Table** qua API: `POST /api/v1/rules/decision-tables/{id}/evaluate` → Verify kết quả

#### 1.3.2 Decision Tree CRUD (C4)
- [ ] **Xem danh sách**: Navigate to Decision Trees → Verify list
- [ ] **Tạo Decision Tree mới**: Nhập name, root condition → Save
- [ ] **Thêm nhánh**: Click "+ Add Branch" → Verify cây mở rộng
- [ ] **Evaluate Decision Tree** qua API: `POST /api/v1/rules/decision-trees/{id}/evaluate`

#### 1.3.3 When Rule CRUD
- [ ] **Xem danh sách**: Navigate to When Rules → Verify list
- [ ] **Tạo When Rule mới**: Nhập name, logic expression (A AND B OR C) → Save
- [ ] **Evaluate When Rule** qua API: `POST /api/v1/rules/when/{id}/evaluate`

### 1.4 Data Model (pega-data module)

#### 1.4.1 Class Inventory (C12)
- [ ] **Navigate to Class Inventory**: Verify tree view hiển thị class hierarchy
- [ ] **Chọn class**: Verify bên phải hiển thị Properties, Rules, Inheritance tabs
- [ ] **Tạo class mới**: Nhập className, classType, inheritsFrom → Save
- [ ] **Tạo property mới**: Nhập propertyName, dataType, uiControl → Save
- [ ] **Verify inherited properties** hiển thị khác biệt so với local properties

#### 1.4.2 Data Transform (C6)
- [ ] **Navigate to Data Transforms**: Verify list
- [ ] **Tạo Data Transform mới**: Nhập actions (Set, Append, Remove) → Save
- [ ] **Execute Data Transform** qua API: `POST /api/v1/rules/data-transforms/{id}/execute`

#### 1.4.3 Data Pages
- [ ] **Navigate to Data Pages**: Verify list
- [ ] **Tạo Data Page mới**: Nhập name, scope, refresh strategy, data source → Save

### 1.5 Integration (pega-integration module)

#### 1.5.1 Integration Hub (C8)
- [ ] **Navigate to Integration**: Verify danh sách connectors
- [ ] **Tạo Connector mới**: Chọn loại (REST/SQL/Kafka) → Wizard steps → Save
- [ ] **Test Connection**: Click "Test Connection" → Verify kết quả
- [ ] **Verify health status** hiển thị cho mỗi connector

### 1.6 SLA (pega-sla module)

#### 1.6.1 SLA Designer (C11)
- [ ] **Navigate to SLA**: Verify danh sách SLA definitions
- [ ] **Tạo SLA mới**: Cấu hình Goal/Deadline/Passed-Deadline → Save
- [ ] **Verify timeline visual**: 3 mốc với color coding (xanh/vàng/đỏ)
- [ ] **Verify SLA lưu đúng** qua API: `GET /api/v1/sla/definitions`

### 1.7 Security (pega-security module)

#### 1.7.1 Security Designer (C9)
- [ ] **Navigate to Security**: Verify 2 sections (Access Roles, Privileges)
- [ ] **Tạo Access Role mới**: Nhập name, permissions matrix → Save
- [ ] **Tạo Privilege mới**: Nhập name, description → Save
- [ ] **Verify RBAC enforcement** qua API: Gọi API với/không có quyền → Verify 403

### 1.8 Reports (pega-reporting module)

#### 1.8.1 Report Designer (C10)
- [ ] **Navigate to Reports**: Verify danh sách reports
- [ ] **Tạo Report mới**: Chọn columns, filters, sorting → Save
- [ ] **Preview Report**: Verify dữ liệu hiển thị

---

## Phase 2: QA Expert — Kiểm Chứng UI/UX & Error Handling

**Skill**: `qa-expert`, `serenity-bdd`
**Tool**: Playwright

### 2.1 Portal Architecture (E1-E7)

#### 2.1.1 Login Flow
- [ ] **Truy cập /**: Verify redirect đến /login
- [ ] **Login sai password**: Verify error message hiển thị
- [ ] **Login đúng** (admin/password123): Verify redirect đến /studio
- [ ] **Verify JWT token** trong localStorage/cookie
- [ ] **Logout**: Click Logout → Verify redirect đến /login
- [ ] **Truy cập /studio sau logout**: Verify redirect đến /login

#### 2.1.2 Dev Studio Navigation (E1)
- [ ] **Sidebar có đủ items**: Dashboard, Case Types, Flows, Decision Tables, Decision Trees, When Rules, Data, Integration, SLA, Security, Reports + 14 Designer screens
- [ ] **Sidebar collapsible groups** (E1.1): Verify có nhóm phân cấp (App, Rules, Data Model, Integration, Security, Configure)
- [ ] **Search bar** hoạt động: Nhập text → Verify kết quả
- [ ] **"+ Create" button**: Click → Verify dialog/wizard mở
- [ ] **User Menu**: Click → Verify dropdown (admin, portal info, Switch Portal, Logout)
- [ ] **Breadcrumb navigation** (E1.4): Verify hiển thị path

#### 2.1.3 Operator Portal (E3)
- [ ] **Switch to Operator**: Click "Switch to Operator" → Verify URL /portal
- [ ] **Sidebar đúng**: Dashboard, My Worklist, My Cases, Manager Dashboard, Workbaskets, Create Case, Notifications
- [ ] **My Worklist**: Verify bảng với columns: Case ID, Case Type, Status, Urgency, SLA Deadline
- [ ] **Case Worker UI** (E3.3): Click vào Assignment → Verify layout 3 cột Constellation
  - Trên: Case Header + Stages Path (Chevron Stepper)
  - Trái (25%): Summary Panel (Key-Value)
  - Giữa (50%): Work Area (Form + Action Buttons)
  - Phải (25%): Utilities (Pulse, Attachments, History)
- [ ] **Create Case**: Click "Create Case" → Chọn Case Type → Verify case tạo thành công

#### 2.1.4 Portal Enforcement (E5)
- [ ] **STUDIO user truy cập /portal**: Verify behavior (redirect hoặc cho phép)
- [ ] **OPERATOR user truy cập /studio**: Verify behavior
- [ ] **Module filtering**: Verify Operator Portal không hiển thị STUDIO modules

### 2.2 Designer Screen Validation (C1-C16)

#### 2.2.1 Mỗi Designer Screen — Verify Load + Basic Interaction
- [ ] **Case Type Designer** (C1): Load → 4 tabs → Workflow canvas → Context Panel
- [ ] **Flow Designer** (C2): Load → BPMN canvas → Shape palette (3 categories: General 11, Automations 22, Conversation 4 = 37 total) → Connectors → Properties Panel with shape-specific fields
- [ ] **Decision Table Designer** (C3): Load → Table grid → Add/remove rows → Evaluation strategy
- [ ] **Decision Tree Designer** (C4): Load → Tree view → Add branches → Configure nodes
- [ ] **Activity Designer** (C5): Load → Steps table → Add/remove steps → Method dropdown
- [ ] **Data Transform Designer** (C6): Load → Actions table → Set/Append/Remove
- [ ] **UI Section Designer** (C7): Load → Canvas → Palette → Drag-drop controls
- [ ] **Integration Hub** (C8): Load → Connector list → Create wizard → Test connection
- [ ] **Security Designer** (C9): Load → Roles tab → Privileges tab → Permissions matrix
- [ ] **Report Designer** (C10): Load → Columns → Filters → Preview
- [ ] **SLA Designer** (C11): Load → Timeline visual → Goal/Deadline/Passed-Deadline
- [ ] **Class Inventory** (C12): Load → Tree view → Properties → Rules → Inheritance
- [ ] **Admin Console** (C13): Load → System Health → Jobs → Queues → Logs
- [ ] **GenAI Blueprint** (C14): Load → Text area → Submit → Preview
- [ ] **Predictive Analytics** (C15): Load → Model list → Create model → Metrics

### 2.3 Error Handling & Edge Cases
- [ ] **Empty states**: Verify mỗi list page hiển thị "No items" message khi trống
- [ ] **API errors**: Verify error messages hiển thị đúng (không crash)
- [ ] **Form validation**: Submit form trống → Verify validation errors
- [ ] **Concurrent access**: Mở 2 tabs cùng Case Type → Verify locking behavior
- [ ] **Large data**: Tạo Case Type với 20+ stages → Verify canvas scroll hoạt động

---

## Phase 3: Java Architect Expert — Kiểm Chứng API & Backend

**Skill**: `java-architect-expert`, `java21`
**Tool**: REST API calls (curl/fetch)

### 3.1 Core Engine APIs

#### 3.1.1 Rule CRUD APIs
- [ ] `POST /api/v1/rules` — Tạo rule mới (Decision Table, When Rule, etc.)
- [ ] `GET /api/v1/rules?ruleType=Rule-Declare-DecisionTable` — List rules by type
- [ ] `GET /api/v1/rules/{id}` — Get rule detail
- [ ] `PUT /api/v1/rules/{id}` — Update rule
- [ ] `DELETE /api/v1/rules/{id}` — Delete rule
- [ ] `POST /api/v1/rules/resolve/{name}` — Rule Resolution (Situational Layer Cake)

#### 3.1.2 Class Hierarchy APIs
- [ ] `GET /api/v1/classes` — List all classes
- [ ] `POST /api/v1/classes` — Create class
- [ ] `GET /api/v1/classes/{name}/properties` — Get class properties
- [ ] `GET /api/v1/classes/{name}/inheritance` — Get inheritance chain
- [ ] `GET /api/v1/classes/{name}/rules` — Get rules for class

#### 3.1.3 Ruleset APIs
- [ ] `GET /api/v1/rulesets` — List rulesets
- [ ] `POST /api/v1/rulesets` — Create ruleset
- [ ] `PUT /api/v1/rulesets/{name}/lock` — Lock ruleset version
- [ ] `PUT /api/v1/rulesets/{name}/promote` — Promote to AVAILABLE

#### 3.1.4 Case APIs
- [ ] `POST /api/v1/cases` — Create case (verify ID format C-xxxxx)
- [ ] `GET /api/v1/cases/{id}` — Get case with JSONB data
- [ ] `PUT /api/v1/cases/{id}/advance` — Advance stage
- [ ] `GET /api/v1/cases/{id}/history` — Audit trail (immutable)
- [ ] `GET /api/v1/worklist/{operatorId}` — Worklist
- [ ] `GET /api/v1/workbaskets` — Workbaskets

#### 3.1.5 Decision Engine APIs
- [ ] `POST /api/v1/rules/decision-tables/{id}/evaluate` — Evaluate with input data
- [ ] `POST /api/v1/rules/decision-trees/{id}/evaluate` — Evaluate tree
- [ ] `POST /api/v1/rules/when/{id}/evaluate` — Evaluate boolean condition
- [ ] `POST /api/v1/rules/data-transforms/{id}/execute` — Execute transform

### 3.2 UI Manifest & Module Loading
- [ ] `GET /api/ui/manifest` — Verify all modules listed with correct assetPath/entryPoint
- [ ] Verify portalType filtering (STUDIO vs OPERATOR modules)
- [ ] Verify module JS chunks load correctly (no 404s)

### 3.3 Authentication & Security
- [ ] `POST /api/v1/auth/login` — Login → Verify JWT token response
- [ ] `POST /api/v1/auth/refresh` — Refresh token
- [ ] Verify protected endpoints return 401 without token
- [ ] Verify RBAC: operator without ADMIN role cannot access admin endpoints

### 3.4 Data Integrity
- [ ] Verify Case data stored as JSONB (not relational columns)
- [ ] Verify audit trail is immutable (no UPDATE/DELETE on case_history)
- [ ] Verify rule versioning (multiple versions of same rule)
- [ ] Verify tenant isolation (if multi-tenant enabled)

---

## Phase 4: Cross-Expert — End-to-End Scenario

**All experts collaborate**

### 4.1 Scenario: "Loan Application" End-to-End
1. **BA**: Tạo Case Type "Loan Application" với 4 stages: Application → Verification → Approval → Disbursement
2. **BA**: Thêm Data Model: applicantName (Text), loanAmount (Decimal), creditScore (Integer), riskCategory (Text)
3. **BA**: Tạo Decision Table "DetermineRisk": creditScore > 700 → Low, 500-700 → Medium, < 500 → High
4. **BA**: Tạo When Rule "IsHighValueLoan": loanAmount > 100000
5. **BA**: Tạo SLA: Goal 24h, Deadline 48h, Passed-Deadline 72h
6. **QA**: Tạo Case Instance qua Operator Portal → Verify status "New"
7. **QA**: Fill form → Submit → Verify advance to "Verification" stage
8. **QA**: Verify Decision Table evaluated → riskCategory populated
9. **QA**: Approve → Verify advance to "Approval" stage
10. **QA**: Approve → Verify advance to "Disbursement" stage
11. **QA**: Complete → Verify status "Resolved-Completed"
12. **Architect**: Verify audit trail has all 11 events
13. **Architect**: Verify JSONB data contains all fields
14. **Architect**: Verify SLA timers were set correctly

### 4.2 Scenario: "Rule Resolution" (Situational Layer Cake)
1. **BA**: Tạo class hierarchy: @baseclass → Work- → Work-Loan
2. **BA**: Tạo Decision Table "RiskAssessment" ở Work- (general)
3. **BA**: Tạo Decision Table "RiskAssessment" ở Work-Loan (specific, override)
4. **Architect**: Call resolve API → Verify Work-Loan version wins (Pattern Inheritance)
5. **Architect**: Verify shadowing policy: closest class wins

### 4.3 Scenario: "Security Enforcement"
1. **BA**: Tạo Access Role "LoanOfficer" với Read/Write trên Work-Loan
2. **BA**: Tạo Access Role "Auditor" với Read-only trên Work-Loan
3. **QA**: Login as LoanOfficer → Verify can create/edit cases
4. **QA**: Login as Auditor → Verify can only view, cannot edit
5. **Architect**: Verify API returns 403 for unauthorized operations

---

## Execution Rules

1. **Mỗi test case phải có screenshot** (Playwright) hoặc API response log
2. **PASS/FAIL** phải ghi rõ: expected vs actual
3. **FAIL items** phải có severity: CRITICAL / HIGH / MEDIUM / LOW
4. **Knowledge Base**: BA Expert PHẢI tra cứu `mcp_knowledge_base_kb_search_smart` cho mỗi rule type trước khi test
5. **Không skip**: Mọi test case phải được thực thi, không được skip
6. **API verification**: Mỗi UI action phải verify bằng API call tương ứng

## Priority Order
Phase 1.1 (Case CRUD) → Phase 3.1 (API) → Phase 2.1 (Login) → Phase 1.3 (Decision Rules) → Phase 4.1 (E2E) → còn lại

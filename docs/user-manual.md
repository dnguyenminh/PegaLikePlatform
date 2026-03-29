# User Manual — BPM Platform
# Hướng Dẫn Sử Dụng — BPM Platform

> **Audience / Đối tượng:**
> - **Case Worker / Nhân viên xử lý:** Worklist, Cases
> - **Manager / Supervisor:** SLA Dashboard, Analytics, Performance
> - **System Architect / Developer / BA:** Dev Studio — Flow Designer, Decision Table, Data Model, v.v.

---

## 1. Đăng Nhập / Login

Truy cập: **http://localhost:8080** (hoặc URL production của tổ chức)

![Login Page](screenshots/01-login.png)

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant BPM as BPM Platform (8080)
    participant DB as PostgreSQL

    User->>Browser: Mở http://localhost:8080
    Browser->>BPM: GET /ui/
    BPM-->>Browser: Shell SPA (React)
    Browser-->>User: Hiển thị trang Login

    User->>Browser: Nhập username + password → Sign In
    Browser->>BPM: POST /api/auth/login
    BPM->>DB: Xác thực credentials
    DB-->>BPM: Operator + AccessGroup info
    BPM-->>Browser: { token, defaultPortal, redirectTo }

    alt defaultPortal = STUDIO
        Browser-->>User: Redirect → /studio (Dev Studio)
    else defaultPortal = OPERATOR
        Browser-->>User: Redirect → /portal (Operator Portal)
    end
```

> **Lưu ý:** Portal được xác định bởi Access Group của tài khoản. Liên hệ System Administrator nếu bị redirect sai portal.

---

## 2. Operator Portal — Dành Cho Case Worker & Manager

### 2.1 Tổng Quan Giao Diện

![Operator Portal](screenshots/02-portal-home.png)

```mermaid
graph LR
    subgraph "Operator Portal — /portal"
        NAV["🧭 Sidebar Navigation"]
        MAIN["📋 Main Content Area"]

        NAV --> W["📥 Worklist"]
        NAV --> WB["🗂 Workbasket"]
        NAV --> SLA["⏱ SLA Dashboard"]
        NAV --> PERF["📊 Manager Performance"]
        NAV --> ANA["🔬 Advanced Analytics"]

        W --> MAIN
        WB --> MAIN
        SLA --> MAIN
        PERF --> MAIN
        ANA --> MAIN
    end
```

### 2.2 Worklist — Danh Sách Công Việc

**Truy cập:** Sidebar → **Worklist** | **URL:** `/portal/worklist`

![Worklist](screenshots/03-worklist.png)

```mermaid
graph TD
    WL["📥 Worklist Page"]
    WL --> F["🔍 Filter Bar\n(Status / Priority / Date)"]
    WL --> T["📋 Assignment Table"]

    T --> A1["LOAN-0001 | Review Application\n🔴 HIGH | Hạn: 14:00 | Open"]
    T --> A2["LOAN-0002 | Credit Check\n🟡 MEDIUM | Hạn: 17:00 | New"]
    T --> A3["LOAN-0003 | Final Approval\n🟢 LOW | Hạn: Tomorrow | Pending"]

    A1 --> CV["📄 Mở Case View"]
```

| Cột | Mô tả |
|-----|-------|
| Case ID | ID duy nhất (ví dụ: `LOAN-0001`) |
| Tiêu đề | Mô tả ngắn của Assignment |
| Ưu tiên | 🔴 High / 🟡 Medium / 🟢 Low |
| Hạn SLA | Thời hạn hoàn thành |
| Trạng thái | New / Open / Pending |

### 2.3 Xử Lý Case / Processing a Case

```mermaid
stateDiagram-v2
    [*] --> New : Case được tạo
    New --> Open : Case Worker nhận việc
    Open --> Pending : Chờ thông tin bổ sung
    Pending --> Open : Thông tin đã cung cấp
    Open --> Resolved_Completed : Advance → Resolve ✅
    Open --> Resolved_Withdrawn : Withdraw ❌
    Resolved_Completed --> [*]
    Resolved_Withdrawn --> [*]
```

**Các bước xử lý:**
1. Click vào Assignment trong Worklist
2. Màn hình Case mở ra với form động (DynamicForm)
3. Điền thông tin theo các field yêu cầu
4. Nhấn **Advance** để chuyển sang bước tiếp theo
5. Hoặc nhấn **Resolve** để hoàn thành Case

### 2.4 Workbasket — Hàng Đợi Nhóm

**Truy cập:** Sidebar → **Workbasket**

```mermaid
graph LR
    WB["🗂 Workbasket\n(Group Queue)"]
    WB --> U1["👤 Unassigned Cases"]
    WB --> STATS["📈 Team Workload Stats"]

    U1 --> BTN["[Assign to Me]"]
    BTN --> MY_WL["📥 My Worklist"]
```

### 2.5 SLA Dashboard

**Truy cập:** Sidebar → **SLA Dashboard** | **URL:** `/portal/sla-dashboard`

![SLA Dashboard](screenshots/05-sla-dashboard.png)

```mermaid
graph TD
    DASH["⏱ SLA Dashboard"]

    DASH --> KPI["📊 KPI Cards"]
    KPI --> K1["✅ On Track\n85%"]
    KPI --> K2["⚠️ Warning\n10%"]
    KPI --> K3["🔴 Breached\n5%"]

    DASH --> CHART["📈 Compliance Trend Chart\n(Daily / Weekly / Monthly)"]
    DASH --> TABLE["📋 Cases Near Breach\n(Sorted by remaining time)"]

    TABLE --> C1["LOAN-0042 | 🔴 Breached 2h ago"]
    TABLE --> C2["LOAN-0055 | ⚠️ 45 min remaining"]
    TABLE --> C3["LOAN-0061 | ⚠️ 2h remaining"]
```

### 2.6 Manager Performance Hub

**Truy cập:** Sidebar → **Manager Performance** | **URL:** `/portal/manager-performance`

```mermaid
graph LR
    HUB["📊 Manager Performance Hub"]

    HUB --> TEAM["👥 Team Overview"]
    TEAM --> EMP1["👤 Nguyen Van A\n✅ 12 done | ⏳ 3 in-progress | ❌ 1 overdue\nAvg: 2.5h"]
    TEAM --> EMP2["👤 Tran Thi B\n✅ 8 done | ⏳ 5 in-progress | ❌ 0 overdue\nAvg: 3.1h"]

    HUB --> PERIOD["📅 Period Selector\nWeek / Month / Quarter"]
    HUB --> EXPORT["📥 Export Report"]
```

### 2.7 Advanced Analytics

**Truy cập:** Sidebar → **Advanced Analytics** | **URL:** `/portal/advanced-analytics`

```mermaid
graph TD
    ANA["🔬 Advanced Analytics"]

    ANA --> TREND["📈 Case Volume Trend\n(Time series chart)"]
    ANA --> BOTTLE["🔍 Bottleneck Analysis\nWhich step takes longest?"]
    ANA --> PRED["🤖 Workload Forecast\n(Prediction Studio)"]
    ANA --> EXP["📥 Export PDF Report"]

    BOTTLE --> B1["Step: Credit Check → Avg 4.2h ⚠️"]
    BOTTLE --> B2["Step: Document Review → Avg 1.1h ✅"]
    BOTTLE --> B3["Step: Final Approval → Avg 0.8h ✅"]
```

---

## 3. Dev Studio — Dành Cho System Architect / Developer / BA

### 3.1 Tổng Quan Giao Diện

```mermaid
graph LR
    subgraph "Dev Studio — /studio"
        NAV2["🧭 Sidebar Navigation"]
        CANVAS["🖥 Designer Canvas / Editor"]

        NAV2 --> FD["🔀 Flow Designer"]
        NAV2 --> DT["📊 Decision Table"]
        NAV2 --> DTR["🌳 Decision Tree"]
        NAV2 --> DTRN["🔄 Data Transform"]
        NAV2 --> CI["🗃 Class Inventory"]
        NAV2 --> UI["🎨 UI Section Designer"]
        NAV2 --> SLAD["⏱ SLA Designer"]
        NAV2 --> IH["🔌 Integration Hub"]
        NAV2 --> SD["🔐 Security Designer"]
        NAV2 --> RD["📋 Report Designer"]
        NAV2 --> AC["⚙️ Admin Console"]
        NAV2 --> GAI["🤖 GenAI Blueprint"]
        NAV2 --> PA["📈 Predictive Analytics"]

        FD --> CANVAS
        DT --> CANVAS
    end
```

### 3.2 Flow Designer — Thiết Kế Quy Trình

**Truy cập:** Sidebar → **Flow Designer** | **URL:** `/studio/flow-designer`

![Flow Designer](screenshots/06-flow-designer.png)

```mermaid
graph LR
    subgraph "Flow Designer Canvas"
        S["⬤ Start"] --> A1["□ Assignment\nReview Application"]
        A1 --> D{"◇ Decision\nApproved?"}
        D -->|Yes| A2["□ Assignment\nDisburse Loan"]
        D -->|No| N["✉ Notify\nRejection Email"]
        A2 --> E1["⬤ End"]
        N --> E2["⬤ End"]
    end

    subgraph "Shape Palette"
        P1["⬤ Start/End"]
        P2["□ Assignment"]
        P3["◇ Decision"]
        P4["⊕ Fork"]
        P5["⊗ Join"]
        P6["▣ SubProcess"]
        P7["✉ Notify"]
        P8["⏸ Wait"]
    end
```

**Tạo Flow mới:**
1. Click **New Flow**
2. Kéo shapes từ palette vào canvas
3. Kết nối shapes bằng cách kéo từ output port sang input port
4. Double-click shape để cấu hình properties
5. Click **Save** → **Validate** → **Publish**

### 3.3 Decision Table Designer

**Truy cập:** Sidebar → **Decision Table** | **URL:** `/studio/decision-table`

![Decision Table](screenshots/07-decision-table.png)

```mermaid
graph TD
    DT["📊 Decision Table: Loan Eligibility"]

    DT --> HEADER["Conditions → Actions"]
    HEADER --> R1["Age > 18 AND Income > 5M → APPROVE | Rate = 8%"]
    HEADER --> R2["Age > 18 AND Income ≤ 5M → REVIEW  | Rate = 12%"]
    HEADER --> R3["Age ≤ 18 AND *           → REJECT  | —"]

    DT --> STRAT["⚙️ Strategy: FIRST_HIT / ALL_HITS / WEIGHTED"]
```

### 3.4 Decision Tree Designer

**Truy cập:** Sidebar → **Decision Tree** | **URL:** `/studio/decision-tree`

```mermaid
graph TD
    ROOT{"Credit Score ≥ 700?"}
    ROOT -->|Yes| N1{"Income ≥ 10M?"}
    ROOT -->|No| REJECT["❌ REJECT"]

    N1 -->|Yes| APPROVE_A["✅ APPROVE\nRate: 7.5%"]
    N1 -->|No| N2{"Employment = Permanent?"}

    N2 -->|Yes| APPROVE_B["✅ APPROVE\nRate: 9%"]
    N2 -->|No| REVIEW["🔍 REVIEW"]
```

### 3.5 Data Transform Designer

**Truy cập:** Sidebar → **Data Transform** | **URL:** `/studio/data-transform`

```mermaid
graph LR
    SRC["📥 Source Data\n{ firstName, lastName, birthDate }"]

    SRC --> T1["Set: fullName = firstName + ' ' + lastName"]
    SRC --> T2["Set: age = today - birthDate (years)"]
    T2 --> T3["Set: isAdult = age >= 18"]

    T1 --> OUT["📤 Result\n{ fullName, age, isAdult }"]
    T3 --> OUT
```

| Action | Mô tả |
|--------|-------|
| `Set` | Gán giá trị cho property |
| `Append` | Thêm vào list |
| `Remove` | Xóa khỏi list |
| `ForEach` | Lặp qua collection |
| `Conditional` | Điều kiện if/else |
| `ApplyDataTransform` | Gọi transform khác |

### 3.6 Class Inventory — Quản Lý Data Model

**Truy cập:** Sidebar → **Class Inventory** | **URL:** `/studio/class-inventory`

```mermaid
graph TD
    BASE["📦 Work-\n(Base Class)"]
    BASE --> LOAN["📦 FECredit-Lending-LoanApplication"]
    BASE --> CUST["📦 FECredit-Customer-Profile"]

    LOAN --> PROP1["📝 Properties"]
    PROP1 --> P1["applicantName: Text"]
    PROP1 --> P2["loanAmount: Decimal"]
    PROP1 --> P3["loanTerm: Integer"]
    PROP1 --> P4["status: Text"]
    PROP1 --> SYS["🔒 System Properties (auto-added)"]
    SYS --> S1["pxCreateDateTime"]
    SYS --> S2["pxCreateOperator"]
    SYS --> S3["pxUpdateDateTime"]
    SYS --> S4["pxUpdateOperator"]
```

**Tạo Class mới:**
1. Click **New Class**
2. Nhập Class Name (format: `Org-Division-ClassName`)
3. Chọn Parent Class (Directed Inheritance)
4. Thêm Properties (12 loại: Text, Integer, Decimal, Date, DateTime, Boolean, Page, PageList, PageGroup, Embed, File, AutoGenerated)
5. Click **Save**

### 3.7 UI Section Designer

**Truy cập:** Sidebar → **UI Section Designer** | **URL:** `/studio/ui-section-designer`

```mermaid
graph TD
    SEC["🎨 Section: Loan Application Form"]

    SEC --> COL["📐 Column Layout (2 cols)"]
    COL --> F1["📝 Text Field: Applicant Name\n[Required] [Visible: always]"]
    COL --> F2["🔢 Number Field: Loan Amount\n[Required] [Min: 1M, Max: 500M]"]

    SEC --> ROW["📐 Row Layout"]
    ROW --> F3["📅 Date Field: Birth Date"]
    ROW --> F4["📋 Dropdown: Loan Term\n[12, 24, 36, 48, 60 months]"]

    SEC --> COND["👁 Visibility Condition\nShow 'Co-borrower' section\nIF loanAmount > 200M"]
```

### 3.8 SLA Designer

**Truy cập:** Sidebar → **SLA Designer** | **URL:** `/studio/sla-designer`

```mermaid
graph LR
    SLA_DEF["⏱ SLA: Loan Review"]

    SLA_DEF --> GOAL["🎯 Goal: 4 hours\n→ Action: Notify Supervisor"]
    SLA_DEF --> DEAD["⚠️ Deadline: 8 hours\n→ Action: Escalate to Manager"]
    SLA_DEF --> PASSED["🔴 Passed Deadline: 12 hours\n→ Action: Reassign + Alert"]

    SLA_DEF --> CAL["📅 Service Calendar\nMon-Fri: 08:00–17:00\nExclude: Public Holidays"]
```

### 3.9 Integration Hub

**Truy cập:** Sidebar → **Integration Hub** | **URL:** `/studio/integration-hub`

```mermaid
graph LR
    IH["🔌 Integration Hub"]

    IH --> REST["🌐 REST Connector\nCRM System API"]
    IH --> SOAP["📨 SOAP Connector\nLegacy Core Banking"]
    IH --> SQL["🗄 SQL Connector\nData Warehouse"]
    IH --> KAFKA["📡 Kafka Connector\nEvent Streaming"]
    IH --> EMAIL["✉️ Email Connector\nSMTP/IMAP"]

    REST --> AUTH["🔐 Auth: OAuth2 / API Key\n/ Basic / Certificate"]
    REST --> MAP["🔄 Request/Response Mapping"]
    REST --> TEST["✅ Test Connection"]
```

### 3.10 Security Designer

**Truy cập:** Sidebar → **Security Designer** | **URL:** `/studio/security-designer`

```mermaid
graph TD
    SD["🔐 Security Designer"]

    SD --> ROLES["👑 Access Roles"]
    ROLES --> R1["ROLE_ARCHITECT\n(Full Studio access)"]
    ROLES --> R2["ROLE_CASE_WORKER\n(Portal: create/process cases)"]
    ROLES --> R3["ROLE_VIEWER\n(Read-only)"]

    SD --> GROUPS["👥 Access Groups"]
    GROUPS --> G1["AG-ARCHITECTS\nPortal: STUDIO\nRoles: ROLE_ARCHITECT"]
    GROUPS --> G2["AG-LOAN-OFFICERS\nPortal: OPERATOR\nRoles: ROLE_CASE_WORKER"]

    SD --> ABAC["⚡ ABAC Expressions\n(Dynamic conditions based on data)"]
```

### 3.11 Report Designer

**Truy cập:** Sidebar → **Report Designer** | **URL:** `/studio/report-designer`

```mermaid
graph TD
    RD["📋 Report Designer"]

    RD --> WIDGETS["🧩 Widget Palette"]
    WIDGETS --> W1["📊 Chart (Bar/Line/Pie)"]
    WIDGETS --> W2["📋 Data Table"]
    WIDGETS --> W3["🔢 KPI Card"]

    RD --> DS["🗄 Data Source"]
    DS --> DS1["Cases data"]
    DS --> DS2["SLA metrics"]
    DS --> DS3["Flow instances"]

    RD --> SCHED["📅 Schedule\nDaily/Weekly email delivery"]
```

### 3.12 Admin Console

**Truy cập:** Sidebar → **Admin Console** | **URL:** `/studio/admin-console`

```mermaid
graph LR
    AC["⚙️ Admin Console"]

    AC --> TENANT["🏢 Tenant Management\n(Multi-tenancy)"]
    AC --> OPS["👤 Operators\n(Create / Disable / Reset Password)"]
    AC --> AUDIT["📜 Audit Logs\n(Who did what, when)"]
    AC --> SYS["⚙️ System Settings\n(JWT expiry, thread pool, etc.)"]
    AC --> HEALTH["💚 Health Monitor\n/actuator/health"]
```

### 3.13 GenAI Blueprint

**Truy cập:** Sidebar → **GenAI Blueprint** | **URL:** `/studio/gen-ai-blueprint`

```mermaid
sequenceDiagram
    actor Architect
    participant Studio as GenAI Blueprint
    participant LLM as LLM Provider
    participant BPM as BPM Platform

    Architect->>Studio: Mô tả nghiệp vụ bằng ngôn ngữ tự nhiên
    Note over Studio: "Tôi cần quy trình duyệt vay tiêu dùng\nvới 3 bước: tiếp nhận, thẩm định, phê duyệt"

    Studio->>LLM: Gửi prompt + context
    LLM-->>Studio: Blueprint JSON (Case Types, Flows, Data Model)

    Studio-->>Architect: Preview Blueprint
    Architect->>Studio: Review + chỉnh sửa

    Architect->>Studio: Click [Generate]
    Studio->>BPM: Tạo CaseType + FlowDefinition + ClassDefinition
    BPM-->>Architect: ✅ Artifacts created
```

**Hỗ trợ LLM providers:** OpenAI, Anthropic, Google Gemini, Azure OpenAI, AWS Bedrock

### 3.14 Predictive Analytics

**Truy cập:** Sidebar → **Predictive Analytics** | **URL:** `/studio/predictive-analytics`

```mermaid
graph LR
    PA["📈 Predictive Analytics"]

    PA --> MODELS["🤖 Adaptive Models"]
    MODELS --> M1["Credit Risk Model\nAccuracy: 87% | Drift: Low ✅"]
    MODELS --> M2["Churn Prediction Model\nAccuracy: 79% | Drift: Medium ⚠️"]

    PA --> AB["🔬 A/B Testing\nModel v1 vs v2"]
    PA --> FEAT["⚙️ Feature Configuration\nInput variables, weights"]
```

---

## 4. Notifications / Thông Báo

```mermaid
graph LR
    NOTIF["🔔 Notification System"]

    NOTIF --> INAPP["📱 In-App\n(Bell icon — real-time)"]
    NOTIF --> EMAIL2["✉️ Email\n(Immediate / Daily Digest / Weekly)"]

    INAPP --> N1["📥 New Assignment: LOAN-0042"]
    INAPP --> N2["⚠️ SLA Warning: LOAN-0055 — 45 min left"]
    INAPP --> N3["🔺 Escalation: LOAN-0031 escalated to you"]
```

Cấu hình trong **Admin Console → Notification Preferences**.

---

## 5. Keyboard Shortcuts / Phím Tắt

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` | Save current work |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Ctrl+F` | Search / Find |
| `Esc` | Close dialog / Cancel |
| `F5` | Refresh data |

---

## 6. Troubleshooting / Xử Lý Sự Cố

```mermaid
flowchart TD
    ISSUE["❓ Vấn đề gặp phải"]

    ISSUE --> L1{"Không thể đăng nhập?"}
    L1 -->|Yes| FIX1["✅ Kiểm tra Caps Lock\n✅ Liên hệ Admin reset password\n✅ Kiểm tra tài khoản bị khóa"]

    ISSUE --> L2{"Bị redirect sai portal?"}
    L2 -->|Yes| FIX2["✅ Liên hệ Admin kiểm tra\ndefaultPortal của Access Group\n✅ Xóa browser cache"]

    ISSUE --> L3{"Module hiển thị 'Đang phát triển'?"}
    L3 -->|Yes| FIX3["✅ Module chưa deploy\n✅ Liên hệ Developer team"]

    ISSUE --> L4{"SLA Dashboard không load?"}
    L4 -->|Yes| FIX4["✅ Kiểm tra kết nối mạng\n✅ Refresh (F5)\n✅ Kiểm tra /actuator/health"]
```

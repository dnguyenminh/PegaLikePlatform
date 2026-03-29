## PHẦN E: KIẾN TRÚC PORTAL (Dev Studio, App Studio, Operator Portal, Admin Console)

> **Tham khảo Pega Infinity '25:** Kiến trúc Portal được mô phỏng từ giao diện thực tế của Pega, bao gồm Dev Studio (cho Developer), App Studio (cho Citizen Developer), và Work Portal (cho Case Worker).

### Yêu Cầu E1: Dev Studio Portal — Trải Nghiệm Developer Đầy Đủ

**User Story:** Là một System Architect, tôi muốn Dev Studio cung cấp đầy đủ công cụ thiết kế cho Pro Developer, để xây dựng và cấu hình ứng dụng BPM phức tạp.

> **Tham khảo Pega — Dev Studio Home:**

![Dev Studio Home — Trang chủ với Guardrail warnings và navigation](../../../screenshots/07-dev-studio-home.png)

*Hình: Dev Studio Home — Trang chủ hiển thị Guardrail Compliance Score, Recent Rules, và sidebar navigation với các mục: App, Records, Data Model, Integration, Security, Configure*


> **Tham khảo Pega — Dev Studio Records Panel:**


![Dev Studio — Records Panel với 16 nhóm Rule Categories](../../../screenshots/06-dev-studio-records-panel.png)


*Hình: Dev Studio Records Panel — Sidebar hiển thị 16 nhóm Rule chính: Application Definition, Data Model, Decision, Generative AI, Integration (Connectors/Mapping/Resources/Services), Organization, Process, Reports, Security, Survey, SysAdmin, Technical, User Interface*


> **Tham khảo Pega — Records Panel Categories (tất cả mở rộng):**


![Records Panel — Technical category mở rộng](../../../screenshots/115-records-technical-expanded.png)


*Hình: Dev Studio Records — Nhóm Technical mở rộng hiển thị 17 loại Rule Types kỹ thuật*


![Records Panel — SysAdmin, Survey, Generative AI categories](../../../screenshots/122-records-security-survey-sysadmin.png)


*Hình: Dev Studio Records — Nhóm Security, Survey, SysAdmin, và Generative AI mở rộng*

#### Tiêu Chí Chấp Nhận

1. THE Dev_Studio SHALL có sidebar navigation với các mục chính: App (Application Overview), Blueprints (GenAI), Rules (Rule Browser), Data Model (Class Inventory), Data (Data Pages), Integration (Connectors & Services), Insights (Reports & Analytics), Security (Roles, Privileges, Policies), Configure (System Settings, Admin Console).
2. THE Dev_Studio SHALL có top bar với: Search (tìm kiếm Rule theo tên, type, class), Create (tạo Rule mới), và User Menu (profile, switch portal, logout).
3. THE Dev_Studio SHALL hỗ trợ mở nhiều Rule editor cùng lúc dạng tabs (tương tự IDE).
4. THE Dev_Studio SHALL hiển thị breadcrumb navigation: Application → Ruleset → Class → Rule.
5. THE Dev_Studio SHALL có Explorer panel (bên trái) hiển thị cây: Application → Rulesets → Classes → Rules, với filter theo rule type.
6. WHEN người dùng double-click vào Rule trong Explorer, THE Dev_Studio SHALL mở Designer Screen tương ứng trong tab mới.
7. THE Dev_Studio SHALL có Tracer tool để debug Rule execution real-time.
8. THE Dev_Studio SHALL có Clipboard Viewer để xem dữ liệu trên Clipboard trong phiên làm việc.
9. THE Dev_Studio SHALL chỉ accessible cho user có `defaultPortal = STUDIO` trong AccessGroup.

#### Cấu Trúc Navigation Dev Studio

```
Dev Studio Sidebar:
├── 📱 App
│   ├── Application Overview
│   ├── Case Types
│   └── Rulesets
├── 🤖 Blueprints
│   └── GenAI Blueprint Designer
├── 📋 Rules
│   ├── Rule Browser (tìm kiếm tất cả rules)
│   ├── Flow Designer
│   ├── Activity Designer
│   ├── Decision Table Designer
│   ├── Decision Tree Designer
│   ├── Data Transform Designer
│   └── When Rule Editor
├── 🗂️ Data Model
│   ├── Class Inventory
│   ├── Property Editor
│   └── Data Page Designer
├── 🔗 Integration
│   ├── Connectors (REST, SQL, Kafka, SAP...)
│   ├── Services (REST, SOAP, JMS, MQ...)
│   └── Mapping & Parsing
├── 📊 Insights
│   ├── Report Designer
│   └── Predictive Analytics Studio
├── 🔒 Security
│   ├── Access Roles
│   ├── Privileges
│   ├── Access Policies (ABAC)
│   └── SSO Profiles
├── ⚙️ Configure
│   ├── System Settings (DSS)
│   ├── Feature Toggles
│   ├── Job Schedulers
│   ├── Queue Processors
│   └── Admin Console
└── 🎨 UI
    ├── Section Designer (Form Builder)
    ├── Harness Editor
    ├── Theme Designer
    └── Navigation Editor
```

### Yêu Cầu E2: App Studio Portal — Trải Nghiệm Low-Code Cho Citizen Developer

**User Story:** Là một Citizen Developer (Business Analyst), tôi muốn App Studio cung cấp giao diện đơn giản hóa, để tạo và cấu hình ứng dụng BPM mà không cần kiến thức kỹ thuật sâu.


> **Tham khảo Pega — App Studio Home:**


![App Studio — Trang Overview quay lại](../../../screenshots/13-app-studio-back-overview.png)


*Hình: App Studio — Trang Overview hiển thị Application info, Case Types, Data Objects, và navigation sidebar*

> **Tham khảo Pega — App Studio Overview:**

![App Studio — Trang Overview với Application info và Development progress](../../../screenshots/14-app-studio-development-overview.png)

*Hình: App Studio Overview — Hiển thị thông tin ứng dụng "Financial Consolidation" (Pega Infinity '25.1.2), Development Overview với User Stories progress (12% Needs review, 88% To do), và các nhóm: Case Types, Data & Interfaces, Personas & Channels, Organization & Security*

> **Tham khảo Pega — App Studio Case Types List:**

![App Studio — Danh sách 5 Case Types](../../../screenshots/02-app-studio-case-types-list.png)

*Hình: App Studio Case Types — Danh sách 5 Case Types (Audit Management, Data Reconciliation, Financial Data Collection, Financial Statement Reporting, Intercompany Eliminations) với Type và Referenced Data Objects*

> **Tham khảo Pega — App Studio Data Objects:**

![App Studio — Data Objects and Integrations](../../../screenshots/15-app-studio-data-objects.png)

*Hình: App Studio Data — 5 Data Objects (Consolidation Rule, Financial Statement, Intercompany Transaction, Reconciliation Record, Reporting Period) với Data Pages, Referenced By, và Systems of Record*

> **Tham khảo Pega — App Studio Channels:**

![App Studio — Channels (Work Portal, API, User Mobile App)](../../../screenshots/16-app-studio-channels.png)

*Hình: App Studio Channels — 3 Channel interfaces: Work Portal (cho employee workflows), API (REST services), User Mobile App*

> **Tham khảo Pega — App Studio Settings:**

![App Studio — Settings panel](../../../screenshots/20-app-studio-settings-dialog.png)

*Hình: App Studio Settings — Panel cấu hình với các mục: Mobile certificates, Email accounts, Themes, Configurations, Localization, Traditional UI in Constellation*

#### Tiêu Chí Chấp Nhận

1. THE App_Studio SHALL là góc nhìn đơn giản hóa trong STUDIO portal, ẩn các công cụ kỹ thuật phức tạp (Activity Designer, Integration Hub, Security Designer).
2. THE App_Studio SHALL có sidebar navigation đơn giản: Case Types (tạo/sửa Case Type), Data (quản lý Data Objects), Channels (cấu hình UI), Personas (quản lý user roles và access), và Explore (duyệt ứng dụng).
3. THE App_Studio SHALL sử dụng Case Type Designer làm công cụ chính, với Workflow tab hiển thị Stages/Processes/Steps trực quan.
4. THE App_Studio SHALL ẩn các khái niệm kỹ thuật: Ruleset versioning, Class hierarchy, Pattern Inheritance, Activity steps.
5. THE App_Studio SHALL hỗ trợ tạo Decision Table và When Rule bằng giao diện đơn giản (không cần biết logic string).
6. THE App_Studio SHALL hỗ trợ GenAI Blueprint để tạo ứng dụng từ mô tả ngôn ngữ tự nhiên.
7. WHEN Citizen Developer cần chức năng nâng cao, THE App_Studio SHALL hiển thị nút "Open in Dev Studio" để chuyển sang Dev Studio.

#### Cấu Trúc Navigation App Studio

```
App Studio Sidebar:
├── 🏠 Home (Dashboard)
├── 📋 Case Types
│   ├── Case Type Designer (Workflow/Data/Views/Settings)
│   └── Create New Case Type
├── 🗂️ Data
│   ├── Data Objects (simplified Class Inventory)
│   └── Data Pages
├── 👤 Personas
│   ├── Persona Management (create/edit personas)
│   ├── Associate Personas with Case Types
│   └── Access Configuration
├── 📱 Channels
│   ├── UI Sections (Form Builder)
│   ├── Theme
│   └── Web/Mobile/API Channel config
├── 🤖 AI
│   └── GenAI Blueprint
└── 🔍 Explore
    ├── My Applications
    └── Shared Applications
```

### Yêu Cầu E3: Operator Portal — Trải Nghiệm Case Worker và Manager

**User Story:** Là một Case Worker, tôi muốn Operator Portal cung cấp giao diện xử lý công việc hiệu quả, để hoàn thành Assignments và theo dõi Cases.

> **Tham khảo Pega — Work Portal Home (Operator Portal):**

![Work Portal Home — Trang chủ với Tasks, Announcements, Pulse](../../../screenshots/18-work-portal-home.png)

*Hình: Work Portal Home — Trang chủ Constellation hiển thị: Announcements widget, Tasks list (20 results) với "Go" button cho mỗi Assignment, My Followed Items table, và Pulse panel bên phải. Navigation sidebar gồm: Home, My Work, Explore Data, Dashboards, và các Case Type links.*

> **Tham khảo Pega — Case Worker UI (Constellation 3-Column Layout):**

![Case Worker UI — Layout 3 cột Constellation với Stages Path, Summary, Form, Utilities](../../../screenshots/19-case-worker-ui-constellation.png)

*Hình: Case Worker UI — Layout 3 cột Constellation cho Case "Financial Data Collection" (F-27):*
- *Trên cùng: Stages Path (Chevron Stepper) — Data Request (active, xanh) → Data Acquisition → Data Validation → Data Reconciliation → Final Review*
- *Trái (Summary Panel): Case header "Financial Data Collection F-27", Urgency 10, Work Status NEW, Created/Updated by, Label, Financial Data Title, Reporting Entity, Reporting Period. Tabs: Details, Intercompany Transaction, Pulse, History*
- *Giữa (Work Area): Form "Define Collection Scope" với fields Reporting Period, Reporting Entity, Financial Data Title. Action buttons: Cancel, Fill form with AI, Advance this case*
- *Phải (Utilities): Attachments, Followers*


> **Tham khảo Pega — Portal Instance List & Designer:**


![Dev Studio — Danh sách Portal instances](../../../screenshots/105-portal-instance-list.png)


*Hình: Portal Instance List — Danh sách các Portal rules*


![Portal Designer — Detail](../../../screenshots/106-portal-designer-detail.png)


*Hình: Portal Designer — Hiển thị cấu hình Portal: layout, navigation, default landing page*
#### Tiêu Chí Chấp Nhận

1. THE Operator_Portal SHALL có trang chủ hiển thị: My Worklist (danh sách Assignments được gán), My Cases (danh sách Cases đang xử lý), và Quick Actions (tạo Case mới).
2. THE Operator_Portal SHALL hiển thị Worklist dạng bảng với các cột: Case ID, Case Type, Status, Urgency, SLA Deadline, Assigned Date, với khả năng sort và filter.
3. WHEN người dùng click vào một Assignment trong Worklist, THE Operator_Portal SHALL mở Case Worker UI với layout 3 cột Constellation:
   - Trên cùng: Case Header (Icon, ID, Title, Status) + Stages Path (Chevron Stepper)
   - Trái (25%): Summary Panel (Key-Value: Status, Urgency, SLA, Creator) — sticky
   - Giữa (50%): Work Area (Form hiện tại + Action Buttons: Submit, Approve, Reject, Cancel)
   - Phải (25%): Utilities (Pulse/Comments, Attachments, Audit/History tabs)
4. THE Operator_Portal SHALL hỗ trợ Manager Dashboard với: Team Worklist, SLA Compliance Chart, Case Volume Chart, Assignment Throughput.
5. THE Operator_Portal SHALL hỗ trợ Workbasket view để Manager xem và phân công công việc trong hàng đợi nhóm.
6. THE Operator_Portal SHALL chỉ accessible cho user có `defaultPortal = OPERATOR` trong AccessGroup.
7. THE Operator_Portal SHALL hỗ trợ tạo Case mới từ danh sách Case Types được phép (dựa trên Access Role).

#### Cấu Trúc Navigation Operator Portal

```
Operator Portal Sidebar:
├── 🏠 Home (Dashboard)
├── 📋 My Worklist
├── 📁 My Cases
├── 📊 Manager Dashboard (chỉ hiển thị cho Manager role)
│   ├── Team Worklist
│   ├── SLA Dashboard
│   └── Performance Analytics
├── 📬 Workbaskets (hàng đợi nhóm)
├── ➕ Create Case
└── 🔔 Notifications
```

### Yêu Cầu E4: Admin Console — Quản Trị Hệ Thống

**User Story:** Là một System Administrator, tôi muốn Admin Console cung cấp đầy đủ công cụ monitoring và cấu hình, để quản lý vận hành hệ thống BPM.

#### Tiêu Chí Chấp Nhận

1. THE Admin_Console SHALL có dashboard tổng quan: System Health (CPU, Memory, DB Connections, Active Virtual Threads), Active Cases count, Active Flows count, Pending Assignments count.
2. THE Admin_Console SHALL có section Tenant Management: tạo/sửa/xóa Tenant, cấu hình schema-per-tenant, quản lý Operator accounts.
3. THE Admin_Console SHALL có section Requestor Management: xem danh sách sessions đang hoạt động, force logout, xem Clipboard data.
4. THE Admin_Console SHALL có section Job Scheduler: danh sách scheduled jobs, trạng thái (Running, Completed, Failed), lịch sử thực thi, nút Run Now.
5. THE Admin_Console SHALL có section Queue Processors: danh sách queues, pending items count, DLQ items, nút Retry/Purge.
6. THE Admin_Console SHALL có section Database: DB Table mappings, connection pool stats, slow query log.
7. THE Admin_Console SHALL có section Logs: log viewer với filter theo level, module, time range, và full-text search.
8. THE Admin_Console SHALL có section Import/Export: import/export RAP packages, bulk import Rules từ JSON/ZIP.

#### Cấu Trúc Navigation Admin Console

```
Admin Console Sidebar:
├── 📊 Dashboard (System Health)
├── 🏢 Tenants
│   ├── Tenant List
│   └── Create Tenant
├── 👤 Requestors (Sessions)
├── ⏰ Job Schedulers
├── 📬 Queue Processors
├── 🗄️ Database
│   ├── DB Table Mappings
│   ├── Connection Pool
│   └── Slow Queries
├── 🔧 System Settings (DSS)
├── 🚩 Feature Toggles
├── 🔐 Auth Profiles
├── 📦 Import/Export
│   ├── RAP Packages
│   └── Bulk Import
├── 📝 Logs
└── 🩹 Patches
```

### Yêu Cầu E5: Dual Portal Architecture — Phân Tách và Bảo Mật

**User Story:** Là một Security Architect, tôi muốn đảm bảo phân tách nghiêm ngặt giữa các Portal, để user không thể truy cập chức năng ngoài phạm vi được phép.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL phân tách URL namespace: `/studio/*` cho Dev Studio/App Studio, `/portal/*` cho Operator Portal.
2. THE BPM_Platform SHALL enforce RBAC tại Spring Security level: `/studio/**` yêu cầu JWT claim `defaultPortal = STUDIO`, `/portal/**` yêu cầu JWT claim `defaultPortal = OPERATOR`.
3. WHEN user có `defaultPortal = OPERATOR` truy cập `/studio/*`, THE Shell_SPA SHALL redirect về `/portal`.
4. WHEN user có `defaultPortal = STUDIO` truy cập `/portal/*`, THE Shell_SPA SHALL redirect về `/studio`.
5. THE Shell_SPA SHALL filter UIManifest modules theo `portalType` của active portal, chỉ render navigation và routes cho portal đúng.
6. THE Shell_SPA SHALL lazy-load ModuleChunk chỉ khi module thuộc đúng portal đang active.
7. WHEN user đăng nhập, THE LoginController SHALL trả về `redirectTo` field (`/studio` hoặc `/portal`) dựa trên `defaultPortal` của AccessGroup.
8. THE UIManifestController SHALL trả về tất cả modules (không filter theo user) — Shell_SPA tự filter client-side.

### Yêu Cầu E6: Luồng Đăng Nhập và Chuyển Portal

**User Story:** Là một người dùng, tôi muốn đăng nhập một lần và được đưa đến đúng portal, để trải nghiệm liền mạch.

#### Tiêu Chí Chấp Nhận

1. WHEN user truy cập `http://localhost:8080/`, THE Shell_SPA SHALL kiểm tra auth token: nếu có → redirect đến portal mặc định, nếu không → redirect đến `/login`.
2. WHEN user submit credentials tại `/login`, THE AuthService SHALL xác thực, load AccessGroup, đọc `defaultPortal`, và trả về LoginResponse với token, refreshToken, defaultPortal, và redirectTo.
3. THE Shell_SPA SHALL lưu token và defaultPortal vào auth store (Zustand) và navigate đến redirectTo.
4. THE JWT token SHALL chứa claims: sub (operatorId), tenantId, roles, defaultPortal, exp.
5. IF JWT token hết hạn, THEN THE Shell_SPA SHALL thử refresh bằng refreshToken, nếu thất bại → redirect đến `/login`.
6. THE Shell_SPA SHALL hỗ trợ nút "Switch Portal" trong User Menu cho user có quyền truy cập cả hai portal (Admin users).

### Yêu Cầu E7: Responsive và Accessibility

**User Story:** Là một người dùng, tôi muốn tất cả Portal đều responsive và accessible, để sử dụng trên nhiều thiết bị và hỗ trợ người khuyết tật.

#### Tiêu Chí Chấp Nhận

1. THE Operator_Portal SHALL responsive trên desktop (1920px), laptop (1366px), và tablet (768px).
2. THE Dev_Studio SHALL tối ưu cho desktop (1920px) và laptop (1366px) — không yêu cầu mobile responsive.
3. THE BPM_Platform SHALL tuân thủ WCAG 2.1 Level AA cho tất cả Portal: keyboard navigation, screen reader support, color contrast ratio tối thiểu 4.5:1, focus indicators.
4. THE BPM_Platform SHALL hỗ trợ dark mode và light mode cho tất cả Portal.
5. THE BPM_Platform SHALL sử dụng Constellation Design System tokens cho consistent styling across portals.

---

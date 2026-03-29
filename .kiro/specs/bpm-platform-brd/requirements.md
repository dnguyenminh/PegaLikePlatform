# Tài Liệu Yêu Cầu Nghiệp Vụ (BRD) — BPM Platform Infinity 25

## Giới Thiệu

Tài liệu này là Business Requirements Document (BRD) mô tả đầy đủ kiến trúc và chức năng của BPM Platform — nền tảng quản lý quy trình nghiệp vụ cấp doanh nghiệp, lấy cảm hứng từ Pega Infinity 25. Nền tảng được xây dựng trên Java 21 + Spring Boot 3.5 (backend) và React 19 + Vite (frontend), áp dụng kiến trúc Situational Layer Cake, mô hình Case-centric workflow, và Metadata-Driven UI.

Nền tảng vận hành theo kiến trúc Meta-model và Schema-less: các thực thể nghiệp vụ được lưu trữ dưới dạng Siêu dữ liệu (Rules) với JSONB trong PostgreSQL, thay vì bảng/cột vật lý cứng. Kiến trúc UI phân tách thành Dual Portal: Dev Studio (cho Architect/Developer/BA) và Operator Portal (cho Case Worker/Manager).

Tài liệu bao gồm 7 phần chính:
- **Phần A**: Danh mục đầy đủ 158 loại Rule (28 nhóm)
- **Phần B**: Thiết kế OOP của Pega Engine (Class Hierarchy, Rule Resolution)
- **Phần C**: Màn hình thiết kế (Designer Screens) cho tất cả Rule Types
- **Phần D**: Phương pháp thiết kế BPM (từng bước tạo quy trình hoàn chỉnh)
- **Phần E**: Kiến trúc Portal (Dev Studio, App Studio, Operator Portal, Admin Console)
- **Phần F**: Yêu cầu kỹ thuật nền tảng (Technology Stack, Module Architecture, Performance)
- **Phần G**: Chi tiết Rule Properties & Designer Screens cho 158 Rule Types (JSONB schema + UI layout)

Package naming chuẩn: `vn.com.fecredit.bpm.*`

> **Tham khảo Pega Infinity '25:** Tài liệu này sử dụng screenshots chụp trực tiếp từ Pega Infinity '25.1.2 Community Edition (ứng dụng Financial Consolidation) làm tài liệu tham khảo thiết kế.

![App Studio Overview — Pega Infinity '25](../../../screenshots/01-app-studio-overview.png)

*Hình: Pega Infinity '25 App Studio — Tổng quan ứng dụng Financial Consolidation, nền tảng tham khảo cho BPM Platform*

---

## Bảng Thuật Ngữ

- **BPM_Platform**: Toàn bộ hệ thống BPM Platform chạy trên Spring Boot + React, port 8080.
- **Rule**: Đơn vị metadata cơ bản trong hệ thống, lưu trữ dưới dạng JSONB. Mỗi Rule có ruleType, name, appliesTo, version, status.
- **Rule_Resolution**: Thuật toán tìm quy tắc phù hợp nhất theo ngữ cảnh (Situational Layer Cake).
- **Layer_Cake**: Kiến trúc phân lớp quy tắc: Global → Application → Division → Unit → Case.
- **Class_Hierarchy**: Cây kế thừa class: @baseclass → Work- → Data- → Embed- → Code-.
- **Pattern_Inheritance**: Kế thừa bằng cách strip name segments: A-B-C → A-B → A → @baseclass.
- **Directed_Inheritance**: Kế thừa chỉ định trực tiếp qua trường `directedInheritance` hoặc `parentClass`.
- **Shadowing_Policy**: Chính sách dừng tìm kiếm tại class đầu tiên chứa ruleKey tương ứng.
- **Ruleset**: Tập hợp các quy tắc nghiệp vụ có phiên bản. Lifecycle: OPEN → LOCKED → AVAILABLE.
- **CaseType**: Định nghĩa blueprint cho một loại Case, bao gồm Stages, Processes, Steps.
- **Case**: Một đơn vị công việc (work item) trong hệ thống với vòng đời: New → Open → Pending → Resolved.
- **Stage**: Giai đoạn chính trong vòng đời Case.
- **Process**: Quy trình con trong một Stage, có thể chạy tuần tự hoặc song song.
- **Step**: Bước công việc trong một Process.
- **Assignment**: Đơn vị công việc được giao cho người dùng hoặc hàng đợi.
- **Flow**: Sơ đồ luồng BPMN định nghĩa trình tự thực thi các Shape.
- **Shape**: Phần tử trong Flow, tổ chức thành 3 nhóm (37 loại theo Pega Infinity '25 KB #5773): General (Start, End, Assignment, Decision, Sub-Process, Utility, Split Join, Split for Each, Integrator, Swimlane, Annotation), Automations (Approval, Send Email, Send Notification, Create Case, Run Data Transform, Change to Stage/Next/Prev, Wait, Post to Pulse, Attach Content, Create PDF, Generate Document, Search Duplicates, Update Case, Push Notification, Load/Save Data Page, Run in Background, Agent, GenAI Connect, Questionnaire), Conversation (Ask Question, Send Message, Conversation Flow, Custom Event).
- **Dev_Studio**: Portal dành cho System Architect, Developer, BA — thiết kế rules và cấu hình hệ thống.
- **App_Studio**: Góc nhìn low-code trong STUDIO portal cho Citizen Developer.
- **Operator_Portal**: Portal dành cho Case Worker, Manager, Supervisor — xử lý công việc hàng ngày.
- **Admin_Console**: Giao diện quản trị hệ thống: monitoring, cấu hình, quản lý tenant.
- **Designer_Screen**: Màn hình nhập liệu trực quan để tạo/chỉnh sửa Rule metadata.
- **Semantic_Form_Engine**: Engine tự động sinh UI Form từ JSON Schema metadata (Metadata-Driven UI).
- **Constellation_DX**: Kiến trúc UI tách biệt logic render khỏi data, sử dụng JSON metadata.
- **AccessGroup**: Nhóm quyền truy cập của user, có cờ `defaultPortal` (STUDIO hoặc OPERATOR).
- **PortalType**: Enum với hai giá trị: STUDIO và OPERATOR.
- **Clipboard**: Bộ nhớ dữ liệu trong phiên làm việc, triển khai bằng ScopedValue (Java 21).
- **Data_Page**: Lớp truy cập dữ liệu có cache (Data Virtualization).
- **SLA**: Service Level Agreement — thỏa thuận mức dịch vụ với Goal, Deadline, Passed-Deadline.
- **Connector**: Định nghĩa kết nối tới hệ thống bên ngoài (REST, SOAP, SQL, Kafka, File, Email...).
- **Service**: Định nghĩa API được expose ra bên ngoài (REST, SOAP, JMS, MQ, File, Email...).
- **DecisionTable**: Bảng quyết định với chiến lược FIRST_HIT, ALL_HITS, WEIGHTED.
- **DecisionTree**: Cây quyết định với các nhánh điều kiện lồng nhau.
- **When_Rule**: Quy tắc Boolean với logic string (A AND B OR C).
- **Data_Transform**: Quy tắc biến đổi dữ liệu giữa các Page trên Clipboard.
- **Activity**: Mã xử lý tuần tự với các Step gọi method (Property-Set, Obj-Save, Connect-...).
- **Harness**: Container UI cho một màn hình (PERFORM/REVIEW/CONFIRM/NEW).
- **Section**: Đơn vị UI tái sử dụng được, chứa layout và field controls.
- **Theme**: Bộ design token cho giao diện (colors, fonts, spacing).
- **Worklist**: Hàng đợi cá nhân của một Operator.
- **Workbasket**: Hàng đợi chia sẻ của một nhóm.
- **GenAI_Blueprint**: Module tạo ứng dụng bằng AI từ mô tả nghiệp vụ.
- **Prediction_Studio**: Module phân tích dự đoán và ML (Adaptive Models).
- **Agentic_Copilot**: AI Agent tự động thực hiện công việc trong quy trình.
- **Virtual_Thread**: Luồng ảo Java 21 (Project Loom) cho xử lý đồng thời hiệu quả.
- **Scoped_Value**: Cơ chế truyền context an toàn qua Virtual Threads (Java 21).

---

## Yêu Cầu

---

---

## Mục Lục Tài Liệu Yêu Cầu

Tài liệu BRD đã được tách thành các file nhỏ hơn để dễ quản lý:

### Phần A-F: Yêu Cầu Chính

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-A-rule-types-catalog.md](requirements-A-rule-types-catalog.md) | Danh mục 158 Rule Types (28 nhóm) | A1-A29 |
| [requirements-B-oop-design.md](requirements-B-oop-design.md) | Thiết kế OOP: Class Hierarchy, Rule Resolution, Circumstance Rules | B1-B7 |
| [requirements-C-designer-screens.md](requirements-C-designer-screens.md) | Màn hình thiết kế (Designer Screens) | C1-C16 |
| [requirements-D-bpm-methodology.md](requirements-D-bpm-methodology.md) | Phương pháp thiết kế BPM (Create/Primary/Alternate/Resolution Stages) | D1-D11 |
| [requirements-E-portal-architecture.md](requirements-E-portal-architecture.md) | Kiến trúc Portal | E1-E5 |
| [requirements-F-technical.md](requirements-F-technical.md) | Yêu cầu kỹ thuật nền tảng | F1-F3 |

### Phần G: Chi Tiết Rule Properties & Designer Screens (158 Rule Types)

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-G01-core-data-model.md](requirements-G01-core-data-model.md) | Core Data Model: Class, Property, Data Page | G1-G3 |
| [requirements-G02-process-workflow.md](requirements-G02-process-workflow.md) | Process & Workflow: CaseType, Flow, FlowAction, Activity | G4-G7 |
| [requirements-G03-decision-logic.md](requirements-G03-decision-logic.md) | Decision & Logic: DecisionTable, DecisionTree, When, Expression, MapValue | G8-G12 |
| [requirements-G04-data-transformation.md](requirements-G04-data-transformation.md) | Data Transformation: DataTransform, Trigger, OnChange, Index, CaseMatch | G13-G17 |
| [requirements-G05-user-interface.md](requirements-G05-user-interface.md) | User Interface: Section, Harness, Theme, Control, Navigation | G18-G22 |
| [requirements-G06-integration.md](requirements-G06-integration.md) | Integration: Connectors, Services, Mapping, Parsing | G23-G54 |
| [requirements-G07-security.md](requirements-G07-security.md) | Security: RBAC, ABAC, OIDC, OAuth, SAML | G55-G66 |
| [requirements-G08-remaining.md](requirements-G08-remaining.md) | Org, Admin, Background, UX, Reporting, AI, Case Mgmt | G67-G125 |
| [requirements-G09-extended-details.md](requirements-G09-extended-details.md) | Chi tiết mở rộng 33 Rule Types | G126-G158 |

### Phần H-N: Yêu Cầu Nền Tảng

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-H-clipboard.md](requirements-H-clipboard.md) | Clipboard & Data Virtualization | H1-H5 |
| [requirements-I-events.md](requirements-I-events.md) | Event-Driven Architecture | I1-I5 |
| [requirements-J-multi-tenancy.md](requirements-J-multi-tenancy.md) | Multi-Tenancy & Tenant Isolation | J1-J4 |
| [requirements-K-monitoring.md](requirements-K-monitoring.md) | Monitoring, Observability & Logging | K1-K5 |
| [requirements-L-error-handling.md](requirements-L-error-handling.md) | Error Handling & Resilience | L1-L6 |
| [requirements-M-testing.md](requirements-M-testing.md) | Testing Strategy | M1-M5 |
| [requirements-N-deployment.md](requirements-N-deployment.md) | Deployment & DevOps | N1-N5 |

### Phần O: Đặc Tả Production-Ready (20 Rule Types Quan Trọng Nhất)

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-O1-core-rules.md](requirements-O1-core-rules.md) | Class, Property, CaseType, Flow, DataPage | O1-O5 |
| [requirements-O2-decision-activity.md](requirements-O2-decision-activity.md) | DecisionTable, Activity, DataTransform, DecisionTree, When | O6-O10 |
| [requirements-O3-ui-process.md](requirements-O3-ui-process.md) | Section, Harness, FlowAction, SLA | O11-O14 |
| [requirements-O4-integration-comm.md](requirements-O4-integration-comm.md) | Correspondence, REST Connector, Property | O15-O16 |

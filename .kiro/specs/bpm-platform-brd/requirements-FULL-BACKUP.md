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
- **Shape**: Phần tử trong Flow: Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait.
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

## PHẦN A: DANH MỤC ĐẦY ĐỦ CÁC LOẠI RULE (Rule Types Catalog)


![Dev Studio — Records Panel — SysAdmin and Technical categories mở rộng](../../../screenshots/125-records-sysadmin-technical-expanded.png)


> **Tham khảo Pega Infinity '25:** Dev Studio Records Panel hiển thị 16 nhóm Rule chính, mỗi nhóm mở rộng ra danh sách Rule Types chi tiết.

![Dev Studio — Records Panel hiển thị 16 nhóm Rule Categories](../../../screenshots/08-dev-studio-records-panel.png)

*Hình: Dev Studio Records Panel — Danh mục 16 nhóm Rule chính trong Pega Infinity '25*

### Yêu Cầu A1: Kiến Trúc Rule Meta-Model Tổng Quát

**User Story:** Là một Platform Architect, tôi muốn hệ thống lưu trữ tất cả Rule dưới dạng JSONB schema-less trong một bảng duy nhất, để có thể mở rộng loại Rule mới mà không cần thay đổi schema database.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL lưu trữ tất cả 158 loại Rule trong một bảng `rules` với cấu trúc: `id` (UUID), `rule_type` (VARCHAR), `name` (VARCHAR), `applies_to` (VARCHAR), `version` (VARCHAR), `status` (VARCHAR), `content` (JSONB), `tenant_id` (UUID), `created_by` (VARCHAR), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).
2. THE BPM_Platform SHALL phân loại 158 loại Rule thành 28 nhóm chủ đề kỹ thuật theo cấu trúc được định nghĩa trong tài liệu Rule Meta-Models.
3. WHEN một Rule mới được tạo, THE BPM_Platform SHALL validate JSON payload của trường `content` theo schema tương ứng với `rule_type` trước khi lưu.
4. THE BPM_Platform SHALL hỗ trợ versioning cho mỗi Rule với format `MM.mm.pp` (Major.Minor.Patch).
5. WHEN một Rule được cập nhật, THE BPM_Platform SHALL tạo version mới thay vì ghi đè version cũ.
6. THE BPM_Platform SHALL hỗ trợ 4 trạng thái Rule: `DRAFT`, `CHECKED_IN`, `LOCKED`, `AVAILABLE`.

### Yêu Cầu A2: Nhóm 1 — Process & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa luồng xử lý nghiệp vụ bằng các Rule về Process, để tự động hóa quy trình từ đầu đến cuối.

> **Tham khảo Pega:** Nhóm Process trong Dev Studio chứa 15 loại Rule con (Flow, FlowAction, Activity...).

![Dev Studio — Process category mở rộng hiển thị 15 sub-types](../../../screenshots/09-dev-studio-records-process-expanded.png)

*Hình: Dev Studio Records — Nhóm Process mở rộng với 15 loại Rule con*

> **Tham khảo Pega — Flow Instance List & Designer:**


> **Tham khảo Pega — Flow Designer Canvas:**


![Flow Designer — Sơ đồ BPMN với các Shape và Connectors](../../../screenshots/75-flow-designer-detail.png)


*Hình: Flow Designer — Sơ đồ luồng BPMN hiển thị các Shape (Start, Assignment, Decision, End) với Connectors trên canvas kéo thả*
![Dev Studio — Danh sách Flow instances (8 trang)](../../../screenshots/35-flow-instance-list.png)

*Hình: Flow Instance List — Danh sách các Flow rules với cột Applies To, Purpose, RuleSet:Version*

### Yêu Cầu A3: Nhóm 2 — User Interface / Constellation DX (2 Rule Types)

**User Story:** Là một UI Designer, tôi muốn định nghĩa giao diện người dùng bằng metadata, để tạo form và layout mà không cần viết code React thủ công.

> **Tham khảo Pega — Section Instance List & Designer:**

![Dev Studio — Danh sách Section instances (188 trang)](../../../screenshots/38-section-instance-list.png)


> **Tham khảo Pega — Section Designer:**


![Section Designer — Design tab với layout và field controls](../../../screenshots/73-section-designer-design-tab.png)


*Hình: Section Designer — Tab Design hiển thị layout editor với các field controls, cho phép kéo thả để tạo form UI*


> **Tham khảo Pega — Harness Instance List:**


![Dev Studio — Danh sách Harness instances (14 trang)](../../../screenshots/46-harness-instance-list.png)


*Hình: Harness Instance List — 14 trang Harness rules với các loại Purpose: Perform, Review, pyCreate. Harness là container UI bao bọc Section để tạo thành màn hình hoàn chỉnh*

*Hình: Section Instance List — 188 trang Section rules, bao gồm các Section cho form layout, review screens, và UI components*
### Yêu Cầu A4: Nhóm 3 — Core Data Model (3 Rule Types)

**User Story:** Là một Data Architect, tôi muốn định nghĩa mô hình dữ liệu bằng metadata, để quản lý class hierarchy và property definitions một cách linh hoạt.

> **Tham khảo Pega — Class Instance List & Definition:**

![Dev Studio — Danh sách Class instances](../../../screenshots/21-class-instance-list.png)


> **Tham khảo Pega — Class Definition General Tab:**


![Class Definition — General tab với className, classType, inheritance](../../../screenshots/22-class-definition-general.png)


*Hình: Class Definition — Tab General hiển thị: Class Name, Description, Class Type, Directed Inheritance, Pattern Inheritance*


> **Tham khảo Pega — Property Instance List & Editor:**


![Dev Studio — Danh sách Property instances](../../../screenshots/23-property-instance-list.png)


*Hình: Property Instance List — Danh sách các Property definitions với cột Applies To, Property Name, Data Type*


![Property Editor — ReportingDeadline](../../../screenshots/24-property-editor.png)


*Hình: Property Editor — Rule "ReportingDeadline" hiển thị: Property Name, Applies To, Data Type, UI Control, Max Length, Default Value*


> **Tham khảo Pega — Data Page Instance List & Designer:**


![Dev Studio — Danh sách Data Page instances](../../../screenshots/25-data-page-instance-list.png)


*Hình: Data Page Instance List — Danh sách các Data Page (Declare Pages) rules với cột Applies To, Data Page Name, Structure, Scope*


![Data Page Designer — D_ReportingPeriodList](../../../screenshots/26-data-page-designer.png)


*Hình: Data Page Designer — Rule "D_ReportingPeriodList" hiển thị: Structure (Page/Page List), Object Class, Scope (Thread/Requestor/Node), Refresh Strategy, và Data Source configuration*

*Hình: Class Instance List — Danh sách các Class definitions với cột Class Name, Description, Pattern, Directed Inheritance*

### Yêu Cầu A5: Nhóm 4 — Decision & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa logic quyết định bằng bảng, cây, và biểu thức, để tách biệt business rules khỏi code.

> **Tham khảo Pega:** Nhóm Decision trong Dev Studio chứa 18 loại Rule con (DecisionTable, DecisionTree, When, Expressions...).

![Dev Studio — Decision category mở rộng hiển thị 18 decision rule types](../../../screenshots/12-dev-studio-records-decision-expanded.png)

*Hình: Dev Studio Records — Nhóm Decision mở rộng với 18 loại Rule con*

> **Tham khảo Pega — Decision Table Instance List & Designer:**

![Dev Studio — Danh sách Decision Table instances](../../../screenshots/29-decision-table-instance-list.png)


> **Tham khảo Pega — Decision Table Designer:**


![Decision Table Designer — Bảng quyết định với conditions và results](../../../screenshots/30-decision-table-designer.png)


*Hình: Decision Table Designer — Bảng quyết định hiển thị: Evaluation Strategy, Condition columns (property, operator), Result column, và Default Return value*


> **Tham khảo Pega — Decision Tree Instance List & Designer:**


![Dev Studio — Danh sách Decision Tree instances](../../../screenshots/31-decision-tree-instance-list.png)


*Hình: Decision Tree Instance List — Danh sách các Decision Tree rules với cấu trúc cây quyết định lồng nhau*


![Decision Tree Designer — Cây quyết định với các nhánh điều kiện](../../../screenshots/32-decision-tree-designer.png)


*Hình: Decision Tree Designer — Cây quyết định hiển thị các nhánh điều kiện lồng nhau với property, operator, value, và result*


> **Tham khảo Pega — When Rule Instance List & Designer:**


![Dev Studio — Danh sách When Rule instances (79 trang)](../../../screenshots/33-when-rule-instance-list.png)


*Hình: When Rule Instance List — 79 trang When rules, quy tắc Boolean dùng trong điều kiện rẽ nhánh*


![When Rule Designer — Logic String và Conditions](../../../screenshots/34-when-rule-designer.png)


*Hình: When Rule Designer — Hiển thị Advanced tab với Logic String (A AND B OR C) và Conditions map (property, operator, value)*


> **Tham khảo Pega — Data Transform Instance List & Designer:**


![Dev Studio — Danh sách Data Transform instances](../../../screenshots/27-data-transform-instance-list.png)


*Hình: Data Transform Instance List — Danh sách các Data Transform rules*


![Data Transform Designer — Actions table](../../../screenshots/28-data-transform-designer.png)


*Hình: Data Transform Designer — Danh sách Actions (Set, Append, Remove, Apply-DataTransform), Target property, Source/Expression, và Conditions*

*Hình: Decision Table Instance List — Danh sách các Decision Table rules*

### Yêu Cầu A6: Nhóm 5 — Integration Connectors (2 Rule Types cốt lõi + 12 mở rộng)

**User Story:** Là một Integration Architect, tôi muốn định nghĩa kết nối tới hệ thống bên ngoài bằng metadata, để cấu hình tích hợp mà không cần viết code Java cho mỗi endpoint.

> **Tham khảo Pega — Connect REST Instance List:**

![Dev Studio — Danh sách Connect REST instances](../../../screenshots/40-connect-rest-instance-list.png)

*Hình: Connect REST Instance List — Danh sách các Connect REST rules với cột Applies To, Connector Name, Service URL, Method (GET/POST/PUT/DELETE)*ogic quyết định*


> **Tham khảo Pega — Connect REST Designer:**


![Connect REST Designer — Service tab với URL, Method, Authentication](../../../screenshots/69-connect-rest-service-tab-v2.png)


*Hình: Connect REST Designer — Tab Service hiển thị: Service URL, HTTP Method (GET/POST/PUT/DELETE), Authentication Profile, Request/Response mapping*

> **Tham khảo Pega — Decision Tree Instance List:**


*Hình: Decision Tree Instance List — Danh sách các Decision Tree rules với cấu trúc cây quyết định lồng nhau*

> **Tham khảo Pega — When Rule Instance List & Designer:**


*Hình: When Rule Instance List — 79 trang When rules, quy tắc Boolean dùng trong điều kiện rẽ nhánh*

![When Rule Designer — pyEnableSendButton (Advanced tab)](../../../screenshots/34-when-rule-designer.png)

*Hình: When Rule Designer — Rule "pyEnableSendButton" hiển thị Advanced tab với Logic String (A AND B OR C) và Conditions map (property, operator, value)*

> **Tham khảo Pega — Data Transform Instance List & Designer:**


### Yêu Cầu A9: Nhóm 8 — Reporting & Analytics (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa báo cáo bằng metadata, để tạo report mà không cần viết SQL thủ công.

> **Tham khảo Pega — Report Definition Instance List & Designer:**

![Dev Studio — Danh sách Report Definition instances (20 trang)](../../../screenshots/42-report-definition-instance-list.png)

*Hình: Report Definition Instance List — 20 trang Report Definition rules với cột Applies To, Report Name, Category*

![Report Definition Designer — pyDefaultSummaryReport (Query tab)](../../../screenshots/43-report-definition-designer.png)

*Hình: Report Definition Designer — Rule "pyDefaultSummaryReport" hiển thị Query tab với: Edit columns (chọn property hiển thị), Edit filters (điều kiện lọc), Sorting, Max rows. Cho phép thiết kế báo cáo bằng metadata mà không cần viết SQL*

*Hình: Data Transform Designer — Rule "AllowedStartingFields" hiển thị: danh sách Actions (Set, Append, Remove, Apply-DataTransform), Target property, Source/Expression, và Conditions*cột Applies To, Property Name, Data Type*

![Property Editor — ReportingDeadline](../../../screenshots/24-property-editor.png)

*Hình: Property Editor — Rule "ReportingDeadline" hiển thị: Property Name, Applies To, Data Type (Date/DateTime/Text/Integer...), UI Control, Max Length, Default Value*

> **Tham khảo Pega — Data Page Instance List & Designer:**


*Hình: Data Page Instance List — Danh sách các Data Page (Declare Pages) rules với cột Applies To, Data Page Name, Structure, Scope*

![Data Page Designer — D_ReportingPeriodList](../../../screenshots/26-data-page-designer.png)

*Hình: Data Page Designer — Rule "D_ReportingPeriodList" hiển thị: Structure (Page/Page List), Object Class, Scope (Thread/Requestor/Node), Refresh Strategy, và Data Source configuration*
*Hình: Section Designer — Rule "pyReplyMessageBody" hiển thị HTML tab với source code editor, cho phép chỉnh sửa trực tiếp HTML/CSS của Section*

> **Tham khảo Pega — Harness Instance List:**


*Hình: Harness Instance List — 14 trang Harness rules với các loại Purpose: Perform, Review, pyCreate, TabbedScreenFlow7, RuleForm, RecordManager. Harness là container UI bao bọc Section để tạo thành màn hình hoàn chỉnh*

*Hình: Activity Instance List — 258 trang Activity rules, bao gồm cả system activities (pxExecuteAgent, pxRetrieveSubscription...) và application activities*

![Activity Designer — pxExecuteAgent (Pega-GenAI) với Parameters table](../../../screenshots/45-activity-designer-forced.png)

*Hình: Activity Designer — Rule "pxExecuteAgent" (class Pega-GenAI:08-25-03) hiển thị: Description (Rich Text Editor), Parameters table (Name, ID, Description, Data type, Options/Page class, Required). Parameter "agentID" kiểu Text, Required*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Flow` — Sơ đồ luồng BPMN với các Shape (Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait) và Connector, lưu trữ tọa độ canvas để hiển thị trực quan trên Flow Designer.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-FlowAction` — Hành động trong Assignment, bao gồm Section hiển thị, pre/post processing (Data Transform, Activity), và danh sách Action Buttons (Submit, Reject, Save).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Activity` — Mã xử lý tuần tự với danh sách Steps, mỗi Step gọi một method (Property-Set, Obj-Save, Connect-REST...) với tham số, điều kiện When Rule, và Jump Condition khi có exception.
### Yêu Cầu A14: Nhóm 13 — Core Case Management (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa cấu trúc vòng đời Case và SLA bằng metadata, để quản lý quy trình xử lý công việc từ đầu đến cuối.

> **Tham khảo Pega — SLA Instance List & Designer:**

![Dev Studio — Danh sách SLA instances](../../../screenshots/36-sla-instance-list.png)

*Hình: SLA Instance List — Danh sách các Service Level Agreement rules*

![SLA Designer — pyCaseTypeDefault](../../../screenshots/37-sla-designer.png)

*Hình: SLA Designer — Rule "pyCaseTypeDefault" hiển thị: Goal (days/hours + action), Deadline (days/hours + action + urgency increase), Passed Deadline (repeats, interval, action, urgency increase). Ba mức escalation: Goal → Deadline → Passed Deadline*
**User Story:** Là một UI Designer, tôi muốn định nghĩa giao diện người dùng bằng metadata, để tạo form và layout mà không cần viết code React thủ công.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Section` — Cấu trúc Form/Layout với rootLayout chứa các children (Field, Group, Layout), mỗi Field có control type (TextInput, DatePicker, Dropdown...), propertyReference, label, required, readOnly, và validationRule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Harness` — Khung bao bọc màn hình View với type (PERFORM, REVIEW, CONFIRM, NEW), scripts, stylesheets, và content trỏ đến Section chính.

### Yêu Cầu A4: Nhóm 3 — Core Data Model (3 Rule Types)

**User Story:** Là một Data Architect, tôi muốn định nghĩa mô hình dữ liệu bằng metadata, để quản lý class hierarchy và property definitions một cách linh hoạt.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Class` — Khai báo thực thể với className, classType (ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE), inheritsFrom, directedInheritance, keys, và description.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Property` — Trường dữ liệu với propertyName, appliesTo, dataType (TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE, PAGE_LIST, PAGE_GROUP, IDENTIFIER, PASSWORD, BINARY), uiControl, tableType, maxLength, và defaultValue.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Pages` — Data Virtualization (Data Pages) với structure (PAGE, PAGE_LIST), objectClass, scope (THREAD, REQUESTOR, NODE), refreshStrategy, và dataSource (REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION).

### Yêu Cầu A5: Nhóm 4 — Decision & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa logic quyết định bằng bảng, cây, và biểu thức, để tách biệt business rules khỏi code.

> **Tham khảo Pega:** Nhóm Decision trong Dev Studio chứa 18 loại Rule con (DecisionTable, DecisionTree, When, Expressions...).


*Hình: Dev Studio Records — Nhóm Decision mở rộng với 18 loại Rule con*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-DecisionTable` — Bảng quyết định với evaluationStrategy (FIRST_HIT, ALL_HITS, WEIGHTED), conditions (column, operator, type), resultsColumn, rows, và defaultReturn.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-When` — Quy tắc Boolean với logicString (A AND B OR C) và conditions map, mỗi condition có property, operator, và value.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Expressions` — Tính toán tự động với targetProperty, calculationContext (FORWARD_CHAINING, BACKWARD_CHAINING), và expression string.

### Yêu Cầu A6: Nhóm 5 — Integration Connectors (2 Rule Types cốt lõi + 12 mở rộng)

**User Story:** Là một Integration Architect, tôi muốn định nghĩa kết nối tới hệ thống bên ngoài bằng metadata, để cấu hình tích hợp mà không cần viết code Java cho mỗi endpoint.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-REST` — Kết nối REST API với serviceURL, method (GET/POST/PUT/DELETE), authenticationProfile, request mapping (headers, bodyType, mapFrom), response mapping (mapTo, errorHandling với timeout và fallback).


> **Tham khảo Pega — Records Panel Integration Categories:**


![Dev Studio — Records Panel Integration Connectors category](../../../screenshots/116-records-integration-connectors-expanded.png)


*Hình: Dev Studio Records — Nhóm Integration Connectors mở rộng hiển thị 12 loại Connector*


![Dev Studio — Records Panel Integration Mapping & Resources](../../../screenshots/117-records-integration-all-expanded-top.png)


*Hình: Dev Studio Records — Nhóm Integration Mapping và Resources mở rộng*


> **Tham khảo Pega — Service REST Instance List & Designer:**


![Dev Studio — Danh sách Service REST instances](../../../screenshots/97-service-rest-instance-list.png)


*Hình: Service REST Instance List — Danh sách các Service REST rules*


![Service REST Designer — Detail](../../../screenshots/98-service-rest-designer-detail.png)


*Hình: Service REST Designer — Hiển thị: Service Package, Version, Method, Primary Page Class, Execution Activity*


> **Tham khảo Pega — Map Value Instance List & Designer:**


![Dev Studio — Danh sách Map Value instances](../../../screenshots/95-map-value-instance-list.png)


*Hình: Map Value Instance List — Danh sách các Map Value rules*


![Map Value Designer — Detail](../../../screenshots/96-map-value-designer-detail.png)


*Hình: Map Value Designer — Ma trận quyết định 1D/2D với mapping values*
2. THE BPM_Platform SHALL hỗ trợ `Rule-Service-REST` — Expose REST API ra bên ngoài với servicePackage, serviceVersion, serviceName, method, primaryPageClass, executionActivity, và requestHeaders mapping.
3. THE BPM_Platform SHALL hỗ trợ 12 loại Connector mở rộng: `Rule-Connect-SQL` (truy vấn DB ngoài), `Rule-Connect-SAP` (BAPI call), `Rule-Connect-File` (đọc/ghi file), `Rule-Connect-HTTP` (HTTP generic), `Rule-Connect-CMIS` (Content Management), `Rule-Connect-EJB` (Enterprise JavaBeans), `Rule-Connect-Java` (gọi Java class trực tiếp), `Rule-Connect-HBase`, `Rule-Connect-Cassandra`, `Rule-Connect-OData`, `Rule-Connect-JMS` (Java Message Service), `Rule-Connect-MQ` (IBM MQ), `Rule-Connect-dotNet` (gọi .NET assembly), `Rule-Connect-Kafka` (Kafka producer).
4. WHEN một Connector được thực thi, THE BPM_Platform SHALL áp dụng Resilience4j patterns: Circuit Breaker (failureRateThreshold 50%), Retry (maxAttempts 3), và TimeLimiter (timeout 10s) theo cấu hình của từng Connector.

### Yêu Cầu A7: Nhóm 6 — Background Processing & DevOps (2 Rule Types)

**User Story:** Là một System Administrator, tôi muốn lên lịch và quản lý các tác vụ nền, để tự động hóa các công việc định kỳ và xử lý hàng đợi bất đồng bộ.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Async-JobScheduler` — Định tuyến định kỳ với schedule (CRON expression), executionContext (accessGroup), activity tham chiếu, và nodeClassification để chỉ định node xử lý.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Async-QueueProcessor` — Hàng đợi bất đồng bộ với queueType (STANDARD, PRIORITY), maxRetries, delayBetweenRetries (FIXED, EXPONENTIAL), activity xử lý, và dlqActivity (Dead Letter Queue handler).

### Yêu Cầu A8: Nhóm 7 — Security & System Policies (3 Rule Types)

**User Story:** Là một Security Administrator, tôi muốn định nghĩa chính sách bảo mật và cấu hình hệ thống bằng metadata, để quản lý quyền truy cập và tham số hệ thống tập trung.


> **Tham khảo Pega — Access Group Instance List & Designer:**


![Dev Studio — Danh sách Access Group instances](../../../screenshots/83-access-group-instance-list.png)


*Hình: Access Group Instance List — Danh sách các Access Group definitions*


![Access Group Designer — Definition tab](../../../screenshots/84-access-group-designer-definition-tab.png)


*Hình: Access Group Designer — Tab Definition hiển thị: Group Name, Application, Default Portal, Roles list, Ruleset Name*


> **Tham khảo Pega — Access Role to Object & Privilege:**


![Dev Studio — Danh sách Access Role to Object instances](../../../screenshots/85-access-role-to-object-instance-list.png)


*Hình: Access Role to Object Instance List — Danh sách các Access Role to Object rules*


![Access Role to Object Designer — Security tab](../../../screenshots/86-access-role-to-object-designer-security-tab.png)


*Hình: Access Role to Object Designer — Tab Security hiển thị permissions matrix (Read, Write, Delete, Execute) cho mỗi class*


![Dev Studio — Danh sách Privilege instances](../../../screenshots/87-privilege-instance-list.png)


*Hình: Privilege Instance List — Danh sách các Privilege tokens*


![Privilege Designer — Roles tab](../../../screenshots/88-privilege-designer-roles-tab.png)


*Hình: Privilege Designer — Tab Roles hiển thị danh sách Roles được gán Privilege*


> **Tham khảo Pega — Validate Rule Instance List & Designer:**


![Dev Studio — Danh sách Validate instances](../../../screenshots/79-validate-instance-list.png)


*Hình: Validate Instance List — Danh sách các Validate rules*


![Validate Designer — Validation conditions](../../../screenshots/80-validate-designer-detail.png)


*Hình: Validate Designer — Danh sách validations với property, required flag, format (REGEX, WHEN_RULE), pattern, và errorMessage*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Role-Obj` — Bảo mật mức đối tượng (RBAC) với accessRole, appliesToClass, và permissions map (read, write, delete, executeActivities, executeReports) với giá trị từ 0-5.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-System-Settings` — Dynamic System Settings (DSS) với rulesetName, settingPurpose, valueType (STRING, INTEGER, DECIMAL, BOOLEAN), và value.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Validate` — Quy tắc kiểm tra hợp lệ với danh sách validations, mỗi validation có property, required flag, format (REGEX, WHEN_RULE), pattern, và errorMessage reference.

### Yêu Cầu A9: Nhóm 8 — Reporting & Analytics (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa báo cáo bằng metadata, để tạo report mà không cần viết SQL thủ công.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Report-Definition` — Định nghĩa báo cáo với appliesTo, columns (property, heading), summaries (property, function: COUNT/SUM/AVG/MIN/MAX), filters (logicString, conditions), sorting (property, direction), và maxRows.

### Yêu Cầu A10: Nhóm 9 — AI & Generative Features (2 Rule Types)

**User Story:** Là một AI Engineer, tôi muốn định nghĩa AI Agent và Adaptive Model bằng metadata, để tích hợp AI vào quy trình nghiệp vụ mà không cần deploy model riêng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Agentic-Copilot` — Định nghĩa AI Persona với persona type (REVIEWER, ASSISTANT, ADVISOR), llmProvider (OpenAI, Anthropic, Google, Azure, AWS Bedrock), temperature, systemPrompt, availableTools list, và tracingEnabled flag.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-AdaptiveModel` — Mô hình AI học máy với contextClass, predictors (property, type: NUMERIC/SYMBOLIC), outcomes (positive/negative lists), và performanceMetric (AUC, F1, ACCURACY).

### Yêu Cầu A11: Nhóm 10 — Organization & Application (4 Rule Types)

**User Story:** Là một Application Architect, tôi muốn định nghĩa cấu trúc ứng dụng, ruleset, và phiên bản bằng metadata, để quản lý vòng đời phát triển và triển khai ứng dụng.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Records Panel Organization Category:**


![Dev Studio — Records Panel Organization category mở rộng](../../../screenshots/111-records-organization-expanded.png)


*Hình: Dev Studio Records — Nhóm Organization mở rộng hiển thị các Rule Types: Application, Ruleset, Ruleset Version, Product*


> **Tham khảo Pega — Records Panel Application Definition:**


![Dev Studio — Records Panel Application Definition category](../../../screenshots/120-records-app-definition-expanded.png)


*Hình: Dev Studio Records — Nhóm Application Definition mở rộng*

1. THE BPM_Platform SHALL hỗ trợ `Rule-Application` — Định nghĩa ứng dụng với name, version (MM.mm.pp), builtOn (danh sách application dependencies), applicationRulesets (name + version), và associatedClasses.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Name` — Tập luật với name, type (APPLICATION, FRAMEWORK, SYSTEM), và description.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Version` — Phiên bản tập luật với rulesetName, version, isLocked flag, và prerequisiteRulesets.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Product` — Đóng gói triển khai (RAP - Rule Application Package) với name, version, applications list, includeDataTypes, includeOperators, và includeAccessGroups flags.

### Yêu Cầu A12: Nhóm 11 — UX & Localization (3 Rule Types)

**User Story:** Là một UX Designer, tôi muốn quản lý giá trị hiển thị, văn bản đa ngôn ngữ, và menu hệ thống bằng metadata, để hỗ trợ bản địa hóa và tùy chỉnh giao diện.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Records Panel User Interface Category:**


![Dev Studio — Records Panel User Interface category mở rộng](../../../screenshots/112-records-ui-expanded.png)


*Hình: Dev Studio Records — Nhóm User Interface mở rộng hiển thị các Rule Types: Section, Harness, Navigation, Portal, Skin, View, Theme...*


![Dev Studio — Records Panel User Interface (cuộn xuống)](../../../screenshots/113-records-ui-expanded-scrolled.png)


![Dev Studio — Records Panel User Interface (phần dưới)](../../../screenshots/114-records-ui-expanded-bottom.png)


*Hình: Dev Studio Records — Nhóm User Interface (phần dưới) hiển thị các Rule Types UI còn lại*

*Hình: Dev Studio Records — Nhóm User Interface (tiếp) hiển thị thêm các Rule Types UI*


> **Tham khảo Pega — Navigation Instance List & Designer:**


![Dev Studio — Danh sách Navigation instances](../../../screenshots/103-navigation-instance-list.png)


*Hình: Navigation Instance List — Danh sách các Navigation rules*


![Navigation Designer — Editor tab](../../../screenshots/104-navigation-designer-editor-tab.png)


*Hình: Navigation Designer — Tab Editor hiển thị menu items tree (label, icon, action, children)*

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-FieldValue` — Giá trị hiển thị đa ngôn ngữ với appliesTo, fieldName, fieldValue, localizedValue, và language code (vi_VN, en_US...).
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Paragraph` — Văn bản Rich-text tái sử dụng với name, content (HTML), và category (Legal, Marketing, System).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Navigation` — Menu hệ thống với name và items tree (label, icon, action: OPEN_URL/CREATE_CASE/RUN_ACTIVITY, children).

### Yêu Cầu A13: Nhóm 12 — Advanced Logic & Declarative (3 Rule Types)

**User Story:** Là một Platform Developer, tôi muốn định nghĩa các trigger tự động và index bằng metadata, để hệ thống phản ứng tự động khi dữ liệu thay đổi.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Declare Expression Instance List & Designer:**


![Dev Studio — Danh sách Declare Expression instances](../../../screenshots/89-declare-expression-instance-list.png)


*Hình: Declare Expression Instance List — Danh sách các Declare Expression rules*


![Declare Expression Designer — Detail](../../../screenshots/90-declare-expression-designer-detail.png)


*Hình: Declare Expression Designer — Hiển thị targetProperty, calculationContext (Forward/Backward Chaining), và expression*


> **Tham khảo Pega — Declare OnChange Instance List & Designer:**


![Dev Studio — Danh sách Declare OnChange instances](../../../screenshots/91-declare-onchange-instance-list.png)


*Hình: Declare OnChange Instance List — Danh sách các Declare OnChange rules*


![Declare OnChange Designer — Detail](../../../screenshots/92-declare-onchange-designer-detail.png)


*Hình: Declare OnChange Designer — Hiển thị propertiesToWatch list và action (activity reference)*

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Trigger` — Kích hoạt khi dữ liệu thay đổi trên DB với appliesTo, triggerWhen (SAVED, DELETED), condition (property, hasChanged), và action (activity reference).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Onchange` — Kích hoạt khi Property thay đổi trên Clipboard với propertiesToWatch list và action (activity reference).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Index` — Tự động đánh chỉ mục sang bảng con với appliesTo, sourcePageOrList, indexClass, và propertyMappings (source → target).

### Yêu Cầu A14: Nhóm 13 — Core Case Management (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa cấu trúc vòng đời Case và SLA bằng metadata, để quản lý quy trình xử lý công việc từ đầu đến cuối.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-CaseType` — Cấu trúc vòng đời Case với name, stages (id, name, processes list với flowRule reference), và caseStatusMap. Mỗi Stage chứa Processes, mỗi Process tham chiếu đến một Flow Rule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-SLADefinition` — Khung thỏa thuận dịch vụ với appliesTo, goal (days, hours, action), deadline (days, hours, action, urgencyIncrease), và passedDeadline (repeats, hoursInterval, action, urgencyIncrease).

### Yêu Cầu A15: Nhóm 14 — Integration Mapping & Databases (2 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping dữ liệu và truy vấn database ngoài bằng metadata, để tích hợp với hệ thống legacy.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-SQL` — Thao tác cơ sở dữ liệu ngoài với database reference, className, và sqlStatements (browse, save, list, delete) với parameter binding.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Parse-XML` — Trích xuất dữ liệu từ XML với rootElementName và mappings (xpath → mapTo property).

### Yêu Cầu A16: Nhóm 15 — File Assets (2 Rule Types)

**User Story:** Là một Developer, tôi muốn quản lý tệp tĩnh (hình ảnh, CSS, JS) bằng metadata, để version control và deploy cùng với ứng dụng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-File-Binary` — Tệp nhị phân (hình ảnh, PDF) với name, extension, directory, và contentBase64.
2. THE BPM_Platform SHALL hỗ trợ `Rule-File-Text` — Tệp mã nguồn (JS, CSS) với name, extension, và content text.

### Yêu Cầu A17: Nhóm 16 — Routing & Work Organization (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa hàng đợi công việc và kỹ năng operator bằng metadata, để cấu hình phân công công việc tự động.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Constraints Instance List & Designer:**


![Dev Studio — Danh sách Constraints instances](../../../screenshots/93-constraints-instance-list.png)


*Hình: Constraints Instance List — Danh sách các Constraints rules*


![Constraints Designer — Detail](../../../screenshots/94-constraints-designer-detail.png)


*Hình: Constraints Designer — Hiển thị constraint conditions và actions*

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Workbasket` — Hàng đợi công việc với organization, division, unit, workGroup, rolesAllowed list, và contacts.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Skill` — Kỹ năng Operator với name, description, và ratingScale (min, max).

### Yêu Cầu A18: Nhóm 17 — Advanced UI & Theming (2 Rule Types)

**User Story:** Là một UX Designer, tôi muốn định nghĩa theme và control formatting bằng metadata, để tùy chỉnh giao diện theo thương hiệu doanh nghiệp.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Skin (Theme) Instance List & Designer:**


![Dev Studio — Danh sách Skin instances](../../../screenshots/107-skin-instance-list.png)


*Hình: Skin Instance List — Danh sách các Skin (Theme) rules*


![Skin Designer — Detail](../../../screenshots/108-skin-designer-detail.png)


*Hình: Skin Designer — Hiển thị design tokens: colors, fonts, spacing, component overrides*


> **Tham khảo Pega — View Instance List & Designer:**


![Dev Studio — Danh sách View instances](../../../screenshots/109-view-instance-list.png)


*Hình: View Instance List — Danh sách các View rules*


![View Designer — Detail](../../../screenshots/110-view-designer-detail.png)


*Hình: View Designer — Hiển thị view configuration và layout*

1. THE BPM_Platform SHALL hỗ trợ `Rule-UI-Theme` — Design System/Skin với baseTheme, tokens (color.primary, color.secondary, font.family.base...), và componentOverrides (Button, Input, Card...).
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Property` — Control Definition với name, formatting (symbol, position, thousandsSeparator, decimalSeparator), và behavior (NumberInput, TextInput, DatePicker...).

### Yêu Cầu A19: Nhóm 18 — Integration Messaging (3 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa parsing CSV, Kafka messaging, và email template bằng metadata, để xử lý dữ liệu đa dạng từ nhiều nguồn.


> **Tham khảo Pega — Correspondence Instance List & Designer:**


![Dev Studio — Danh sách Correspondence instances](../../../screenshots/81-correspondence-instance-list.png)


*Hình: Correspondence Instance List — Danh sách các Correspondence (Email/SMS Template) rules*


![Correspondence Designer — Detail](../../../screenshots/82-correspondence-designer-detail.png)


*Hình: Correspondence Designer — Hiển thị channel (Email, SMS, Push), subject với property interpolation, và body HTML editor*


> **Tham khảo Pega — Service Email Instance List & Designer:**


![Dev Studio — Danh sách Service Email instances](../../../screenshots/99-service-email-instance-list.png)


*Hình: Service Email Instance List — Danh sách các Service Email rules*


![Service Email Designer — Detail](../../../screenshots/100-service-email-designer-detail.png)


*Hình: Service Email Designer — Hiển thị email service configuration*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Parse-Delimited` — Trích xuất file CSV với delimiter, escapeCharacter, và fields mapping (index → mapTo property).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-Kafka` — Kafka producer với topicName, cluster, keyProperty, messageDataTransform, và retryPolicy (maxRetries, backoffMs).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Corr` — Email/Thư tín Template với channel (Email, SMS, Push), subject (hỗ trợ property interpolation <<.property>>), và body (HTML với property interpolation).

### Yêu Cầu A20: Nhóm 19 — Advanced Decision & Campaign (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa ma trận quyết định và chiến lược Next Best Action bằng metadata, để tối ưu hóa quyết định nghiệp vụ.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-MapValue` — Ma trận ra quyết định 1D/2D với rowInput, colInput, matrix (key-value nested), và default value.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-Strategy` — Chiến lược NBA (Next Best Action) với appliesTo, nodes (PropositionData, Filter, Prioritization, ScoreCard), connections, và expression-based prioritization.

### Yêu Cầu A21: Nhóm 20 — Security & Auth Policies (2 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa chính sách từ chối quyền và ABAC bằng metadata, để kiểm soát truy cập chi tiết đến mức property.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Deny-Obj` — Luật từ chối cấp quyền tuyệt đối với accessRole, appliesToClass, và permissions map (chỉ chứa các quyền bị từ chối = 0).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Policy` — Attribute Based Access Control (ABAC) với appliesToClass, action (Read, Write, Delete), condition (PropertyLevel với targetProperty, when rule, maskingStrategy: ALL_ASTERISKS, PARTIAL_MASK, HIDE).

### Yêu Cầu A22: Nhóm 21 — System Administration & DevOps (3 Rule Types)

**User Story:** Là một System Administrator, tôi muốn quản lý mapping database, authentication profile, và feature toggle bằng metadata, để cấu hình hệ thống mà không cần restart.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-DB-Table` — Mapping Java Class và bảng DB với className, database, tableName, và schema (tenant-specific).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-AuthProfile` — Hồ sơ xác thực cho Connector với authProtocol (OAuth2, Basic, API_KEY, CERTIFICATE), grantType, tokenEndpoint, clientId, và clientSecret (encrypted).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Feature` — Feature Toggle với name, description, status (ON/OFF), và evaluatePerUser flag.

### Yêu Cầu A23: Nhóm 22 — Ruleset, Patch & Testing (2 Rule Types)

**User Story:** Là một QA Engineer, tôi muốn định nghĩa test case và hotfix patch bằng metadata, để tự động hóa kiểm thử và triển khai bản vá.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-RuleTest-Case` — PegaUnit test với targetRuleClass, targetRuleName, setup (clipboardPages với mock data), và assertions (PROPERTY_EQUALS, PROPERTY_NOT_NULL, EXCEPTION_THROWN).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Patch` — Gói vá lỗi khẩn cấp với name, description, và includedRules list (class + name references).

### Yêu Cầu A24: Nhóm 23 — Data & Extension Patterns (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa quy tắc phát hiện Case trùng lặp bằng metadata, để ngăn chặn tạo Case duplicate.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-CaseMatch` — Quy tắc phát hiện Case trùng lặp với appliesTo, mustMatch (exact match conditions), weightedMatch (property, weight, operator), và threshold (0-100).

### Yêu Cầu A25: Nhóm 24 — Integration Services mở rộng (8 Rule Types)

**User Story:** Là một Integration Architect, tôi muốn expose API ra bên ngoài qua nhiều protocol, để hệ thống bên ngoài có thể tương tác với BPM Platform.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 8 loại Service: `Rule-Service-SOAP` (WSDL-based), `Rule-Service-File` (file listener), `Rule-Service-JMS` (JMS listener), `Rule-Service-MQ` (IBM MQ listener), `Rule-Service-Email` (email inbound), `Rule-Service-HTTP` (generic HTTP), `Rule-Service-Java` (Java API), `Rule-Service-EJB` (EJB facade).
2. WHEN một Service nhận request, THE BPM_Platform SHALL thực thi processingActivity được chỉ định trong Service definition.

### Yêu Cầu A26: Nhóm 25-26 — Integration Mapping & Parsing (6 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping và parsing cho nhiều định dạng dữ liệu, để chuyển đổi dữ liệu giữa hệ thống nội bộ và bên ngoài.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 3 loại Map: `Rule-Map-Structured` (fixed-length record), `Rule-Map-XML` (XML generation), `Rule-Map-JSON` (JSON serialization với mappingDirection: CLIPBOARD_TO_JSON hoặc JSON_TO_CLIPBOARD).
2. THE BPM_Platform SHALL hỗ trợ 3 loại Parse: `Rule-Parse-Structured` (fixed-length parsing), `Rule-Parse-JSON` (JSON deserialization), `Rule-Parse-Excel` (Excel import với templateFile và mappingRow).
3. FOR ALL Rule-Map-JSON và Rule-Parse-JSON, serialize rồi deserialize SHALL tạo ra dữ liệu tương đương trên Clipboard (round-trip property).

### Yêu Cầu A27: Nhóm 27 — Security Profiles & SSO (9 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa đầy đủ các chính sách bảo mật, SSO, và access control bằng metadata, để quản lý bảo mật toàn diện.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Security-KEK` — Master Key Encryption với keyStoreName và alias.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Security-OIDCProfile` — OpenID Connect SSO với discoveryUrl.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Security-OAuthProvider` — OAuth2 Provider với clientId, clientSecret, và scopes.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Security-SAMLAuthProfile` — SAML SSO với idpMetadataUrl và nameIdFormat.
5. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Setting` — Cấu hình bảo mật (session timeout, password policy) với name, value, và description.
6. THE BPM_Platform SHALL hỗ trợ `Rule-Access-When` — Điều kiện truy cập với conditions logic (property, operator, value).
7. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Attribute` — ABAC Attribute với attributeSource và dataType.
8. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Role-Name` — Định nghĩa Role với name, description, và parentRole (kế thừa).
9. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Privilege` — Token quyền hạn chi tiết với name và description.

### Yêu Cầu A28: Nhóm 28 — Case Management Entities (7 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa các thực thể hỗ trợ Case Management bằng metadata, để quản lý ticket, attachment, folder, và routing nâng cao.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Ticket` — Ticket dùng để nhảy đến điểm bất kỳ trong Flow khi nhận sự kiện.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-AttachResource` — Định nghĩa loại tài liệu đính kèm với attachmentCategory và required flag.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Folder` — Folder nhóm các Case liên quan của cùng một đối tượng.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Cover` — Parent Case chứa danh sách childCaseTypes.
5. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-WorkLink` — Liên kết giữa các Case với linkType (RelatedTo, DependsOn, DuplicateOf).
6. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-ActivityType` — Phân loại Activity (Utility, Connector, Router).
7. THE BPM_Platform SHALL hỗ trợ `Rule-Router-ToSkilledGroup` — Routing nâng cao dựa trên kỹ năng Operator với requiredSkills, minimumRating, và fallbackWorkbasket.

### Yêu Cầu A29: Tổng Hợp Danh Mục 158 Rule Types

**User Story:** Là một Platform Architect, tôi muốn có bảng tổng hợp tất cả Rule Types với thông tin nhóm, tên, mục đích, và Designer Screen tương ứng, để tra cứu nhanh.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL cung cấp bảng tổng hợp 158 Rule Types theo cấu trúc sau:

| # | Nhóm | Rule Type | Mục đích | Designer Screen |
|---|------|-----------|----------|-----------------|
| 1 | Process & Logic | Rule-Obj-Flow | Sơ đồ luồng BPMN | Flow Designer |
| 2 | Process & Logic | Rule-Obj-FlowAction | Hành động trong Assignment | Flow Action Editor |
| 3 | Process & Logic | Rule-Obj-Activity | Mã xử lý tuần tự | Activity Designer |
| 4 | UI / Constellation | Rule-HTML-Section | Form / Layout | UI Section Designer |
| 5 | UI / Constellation | Rule-HTML-Harness | Khung màn hình View | Harness Editor |
| 6 | Core Data Model | Rule-Obj-Class | Khai báo thực thể | Class Inventory |
| 7 | Core Data Model | Rule-Obj-Property | Trường dữ liệu | Property Editor (trong Class Inventory) |
| 8 | Core Data Model | Rule-Declare-Pages | Data Virtualization | Data Page Designer |
| 9 | Decision & Logic | Rule-Declare-DecisionTable | Bảng quyết định | Decision Table Designer |
| 10 | Decision & Logic | Rule-Obj-When | Quy tắc Boolean | When Rule Editor |
| 11 | Decision & Logic | Rule-Declare-Expressions | Tính toán tự động | Expression Builder |
| 12 | Integration | Rule-Connect-REST | Kết nối REST API | Integration Hub |
| 13 | Integration | Rule-Service-REST | Expose REST API | Integration Hub |
| 14 | Integration | Rule-Connect-SQL | Truy vấn DB ngoài | Integration Hub |
| 15 | Integration | Rule-Connect-SAP | BAPI call | Integration Hub |
| 16 | Integration | Rule-Connect-File | Đọc/ghi file | Integration Hub |
| 17 | Integration | Rule-Connect-HTTP | HTTP generic | Integration Hub |
| 18 | Integration | Rule-Connect-CMIS | Content Management | Integration Hub |
| 19 | Integration | Rule-Connect-EJB | Enterprise JavaBeans | Integration Hub |
| 20 | Integration | Rule-Connect-Java | Gọi Java class | Integration Hub |
| 21 | Integration | Rule-Connect-HBase | HBase NoSQL | Integration Hub |
| 22 | Integration | Rule-Connect-Cassandra | Cassandra NoSQL | Integration Hub |
| 23 | Integration | Rule-Connect-OData | OData protocol | Integration Hub |
| 24 | Integration | Rule-Connect-JMS | Java Message Service | Integration Hub |
| 25 | Integration | Rule-Connect-MQ | IBM MQ | Integration Hub |
| 26 | Integration | Rule-Connect-dotNet | .NET assembly | Integration Hub |
| 27 | Integration | Rule-Connect-Kafka | Kafka producer | Integration Hub |
| 28 | Background | Rule-Async-JobScheduler | Tác vụ định kỳ | Admin Console |
| 29 | Background | Rule-Async-QueueProcessor | Hàng đợi bất đồng bộ | Admin Console |
| 30 | Security | Rule-Access-Role-Obj | RBAC mức đối tượng | Security Designer |
| 31 | Security | Rule-Admin-System-Settings | Cấu hình hệ thống | Admin Console |
| 32 | Security | Rule-Obj-Validate | Kiểm tra hợp lệ | Validate Rule Editor |
| 33 | Reporting | Rule-Obj-Report-Definition | Định nghĩa báo cáo | Report Designer |
| 34 | AI | Rule-Agentic-Copilot | AI Persona | GenAI Blueprint Designer |
| 35 | AI | Rule-Decision-AdaptiveModel | ML Model | Predictive Analytics Studio |
| 36 | Organization | Rule-Application | Định nghĩa ứng dụng | App Studio |
| 37 | Organization | Rule-Ruleset-Name | Tập luật | Ruleset Manager |
| 38 | Organization | Rule-Ruleset-Version | Phiên bản tập luật | Ruleset Manager |
| 39 | Organization | Rule-Admin-Product | Đóng gói RAP | Admin Console |
| 40 | UX & i18n | Rule-Obj-FieldValue | Đa ngôn ngữ | Field Value Editor |
| 41 | UX & i18n | Rule-HTML-Paragraph | Rich-text | Paragraph Editor |
| 42 | UX & i18n | Rule-Navigation | Menu hệ thống | Navigation Editor |
| 43 | Declarative | Rule-Declare-Trigger | Trigger DB | Declare Trigger Editor |
| 44 | Declarative | Rule-Declare-Onchange | Trigger Clipboard | Declare OnChange Editor |
| 45 | Declarative | Rule-Declare-Index | Auto Index | Declare Index Editor |
| 46 | Case Mgmt | Rule-Obj-CaseType | Vòng đời Case | Case Type Designer |
| 47 | Case Mgmt | Rule-Obj-SLADefinition | SLA | SLA Designer |
| 48 | Data Mapping | Rule-Parse-XML | Parse XML | Integration Hub |
| 49 | File Assets | Rule-File-Binary | Tệp nhị phân | Binary File Manager |
| 50 | File Assets | Rule-File-Text | Tệp mã nguồn | Text File Editor |
| 51 | Routing | Rule-Obj-Workbasket | Hàng đợi | Workbasket Editor |
| 52 | Routing | Rule-Obj-Skill | Kỹ năng | Skill Editor |
| 53 | UI Theme | Rule-UI-Theme | Design System | Theme Designer |
| 54 | UI Theme | Rule-HTML-Property | Control Format | Control Editor |
| 55 | Messaging | Rule-Parse-Delimited | Parse CSV | Integration Hub |
| 56 | Messaging | Rule-Obj-Corr | Email Template | Correspondence Editor |
| 57 | Decision Adv | Rule-Obj-MapValue | Ma trận quyết định | Map Value Editor |
| 58 | Decision Adv | Rule-Decision-Strategy | NBA Strategy | Strategy Designer |
| 59 | Security Adv | Rule-Access-Deny-Obj | Từ chối quyền | Security Designer |
| 60 | Security Adv | Rule-Access-Policy | ABAC Policy | Security Designer |
| 61 | Admin | Rule-Admin-DB-Table | DB Mapping | Admin Console |
| 62 | Admin | Rule-Admin-AuthProfile | Auth Profile | Admin Console |
| 63 | Admin | Rule-Admin-Feature | Feature Toggle | Admin Console |
| 64 | Testing | Rule-RuleTest-Case | Unit Test | Test Case Designer |
| 65 | Patch | Rule-Admin-Patch | Hotfix | Admin Console |
| 66 | Case Match | Rule-Declare-CaseMatch | Duplicate Detection | Case Match Editor |
| 67-74 | Services | Rule-Service-SOAP/File/JMS/MQ/Email/HTTP/Java/EJB | Expose API | Integration Hub |
| 75-80 | Mapping | Rule-Map-Structured/XML/JSON, Rule-Parse-Structured/JSON/Excel | Data Transform | Integration Hub |
| 81-89 | Security SSO | Rule-Security-KEK/OIDC/OAuth/SAML, Rule-Access-Setting/When/Attribute/Role-Name/Privilege | SSO & Access | Security Designer |
| 90-96 | Case Entities | Rule-Obj-Ticket/AttachResource/Folder/Cover/WorkLink/ActivityType, Rule-Router-ToSkilledGroup | Case Support | Case Type Designer |

2. WHEN người dùng tìm kiếm Rule Type trong Dev Studio, THE BPM_Platform SHALL hỗ trợ tìm kiếm theo tên, nhóm, và mục đích.

---

## PHẦN B: THIẾT KẾ OOP CỦA PEGA ENGINE (Class Hierarchy, Inheritance, Rule Resolution)

### Yêu Cầu B1: Class Hierarchy — Cây Kế Thừa Cốt Lõi

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai cây kế thừa class theo mô hình Pega, để tất cả Rule đều có thể được phân giải theo ngữ cảnh class.


> **Tham khảo Pega — Class Definition trong Dev Studio:**


![Class Definition — General tab chi tiết](../../../screenshots/50-class-definition-general-detail.png)


*Hình: Class Definition — Tab General chi tiết hiển thị: Class Name, Description, Class Type, Directed Inheritance, Pattern Inheritance settings*


![Class Definition — External Mapping tab](../../../screenshots/51-class-definition-external-mapping.png)


*Hình: Class Definition — Tab External Mapping hiển thị database table mapping configuration*


![Class Definition — Advanced tab](../../../screenshots/52-class-definition-advanced.png)


*Hình: Class Definition — Tab Advanced hiển thị: Pattern Inheritance toggle, Directed Inheritance chain, Rule Availability settings*


![Class Definition — History tab](../../../screenshots/53-class-definition-history.png)


*Hình: Class Definition — Tab History hiển thị audit log của class definition*


> **Tham khảo Pega — Records Panel Data Model Category:**


![Dev Studio — Records Panel Data Model (alternate view)](../../../screenshots/46-records-data-model-expanded.png)


*Hình: Dev Studio Records — Nhóm Data Model mở rộng (góc nhìn khác) hiển thị chi tiết các sub-types*


![Dev Studio — Records Panel Categories overview](../../../screenshots/45-records-panel-categories.png)


*Hình: Dev Studio Records Panel — Tổng quan 16 nhóm Rule Categories*

![Dev Studio — Records Panel Data Model category mở rộng](../../../screenshots/119-records-data-model-expanded.png)


*Hình: Dev Studio Records — Nhóm Data Model mở rộng hiển thị: Class, Property, Data Page, Data Transform, và các Rule Types liên quan*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL triển khai cây kế thừa class gốc với `@baseclass` là class tổ tiên (root) của toàn bộ hệ thống.
2. THE BPM_Platform SHALL hỗ trợ 6 loại class cốt lõi kế thừa từ `@baseclass`:
   - `Work-` — Class cha cho tất cả Case Types (đại diện cho đơn vị công việc)
   - `Data-` — Class cha cho tất cả Data Types (đại diện cho dữ liệu tham chiếu)
   - `Embed-` — Class cha cho các embedded objects (đối tượng nhúng trong Page)
   - `Code-` — Class cha cho các code tables (bảng mã hệ thống)
   - `Rule-` — Class cha cho tất cả Rule definitions
   - `Assign-` — Class cha cho Assignment objects
3. THE BPM_Platform SHALL hỗ trợ cây kế thừa đa cấp, ví dụ: `@baseclass` → `Work-` → `FeCredit-LoanApp-Work` → `FeCredit-LoanApp-Work-PersonalLoan`.
4. WHEN một class mới được tạo, THE BPM_Platform SHALL validate rằng `inheritsFrom` trỏ đến một class đã tồn tại trong hệ thống.
5. THE BPM_Platform SHALL lưu trữ class hierarchy trong bảng `rules` với `rule_type = 'Rule-Obj-Class'` và content JSONB chứa className, classType, inheritsFrom, directedInheritance.

#### Sơ Đồ Cây Kế Thừa

```
@baseclass
├── Work-                              (Abstract — Case Types)
│   ├── FeCredit-LoanApp-Work          (Abstract — Application-level)
│   │   ├── FeCredit-LoanApp-Work-PersonalLoan    (Concrete)
│   │   └── FeCredit-LoanApp-Work-CorporateLoan   (Concrete)
│   └── FeCredit-HR-Work               (Abstract)
│       └── FeCredit-HR-Work-Onboarding           (Concrete)
├── Data-                              (Abstract — Data Types)
│   ├── Data-Customer                  (Concrete)
│   ├── Data-Branch                    (Concrete)
│   └── Data-Product                   (Concrete)
├── Embed-                             (Abstract — Embedded Objects)
│   ├── Embed-Address                  (Concrete)
│   └── Embed-PhoneNumber              (Concrete)
├── Code-                              (Abstract — Code Tables)
│   ├── Code-Country                   (Concrete)
│   └── Code-Currency                  (Concrete)
├── Rule-                              (Abstract — Rule Definitions)
│   ├── Rule-Obj-Flow                  (System)
│   ├── Rule-Obj-Activity              (System)
│   └── ...                            (158 rule types)
└── Assign-                            (Abstract — Assignments)
    └── Assign-Worklist                (Concrete)
```

### Yêu Cầu B2: Pattern Inheritance (Kế Thừa Theo Mẫu Tên)

**User Story:** Là một Platform Developer, tôi muốn hệ thống tự động tìm Rule theo Pattern Inheritance bằng cách strip name segments, để Rule được định nghĩa ở class cha có thể áp dụng cho class con mà không cần copy.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai Pattern Inheritance bằng cách strip name segments từ phải sang trái, sử dụng dấu `-` làm separator.
2. WHEN tìm Rule cho class `FeCredit-LoanApp-Work-PersonalLoan`, THE Rule_Resolution SHALL tìm theo thứ tự: `FeCredit-LoanApp-Work-PersonalLoan` → `FeCredit-LoanApp-Work` → `FeCredit-LoanApp` → `FeCredit` → `@baseclass`.
3. THE Rule_Resolution SHALL dừng tìm kiếm (Shadowing) tại class đầu tiên chứa Rule có cùng ruleKey (name + ruleType).
4. WHEN nhiều version của cùng một Rule tồn tại trong cùng một class, THE Rule_Resolution SHALL chọn version cao nhất có status = AVAILABLE hoặc CHECKED_IN.

### Yêu Cầu B3: Directed Inheritance (Kế Thừa Chỉ Định)

**User Story:** Là một Application Architect, tôi muốn chỉ định class cha trực tiếp cho một class, để tái sử dụng Rule từ class không nằm trên cùng nhánh Pattern Inheritance.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ trường `directedInheritance` trong `Rule-Obj-Class` để chỉ định class cha trực tiếp.
2. WHEN Pattern Inheritance không tìm thấy Rule, THE Rule_Resolution SHALL tiếp tục tìm theo Directed Inheritance chain: class hiện tại → directedInheritance → directedInheritance của class cha → ... → `@baseclass`.
3. THE Rule_Resolution SHALL ưu tiên Pattern Inheritance trước Directed Inheritance.
4. IF cả Pattern Inheritance và Directed Inheritance đều không tìm thấy Rule, THEN THE Rule_Resolution SHALL trả về `Optional.empty()` và ghi log cảnh báo.

### Yêu Cầu B4: Thuật Toán Rule Resolution (Situational Layer Cake)

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai thuật toán Rule Resolution hoàn chỉnh theo mô hình Situational Layer Cake, để đảm bảo Rule đúng được áp dụng trong đúng ngữ cảnh.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai thuật toán tìm kiếm theo thứ tự ưu tiên:
   - Bước 1: Tìm trong className hiện tại (exact match, version cao nhất, status AVAILABLE/CHECKED_IN)
   - Bước 2: Pattern Inheritance — strip name segments từ phải sang trái
   - Bước 3: Directed Inheritance — theo chain directedInheritance
   - Bước 4: Trả về Optional.empty() nếu không tìm thấy
2. THE Rule_Resolution SHALL áp dụng Situational Layer Cake với thứ tự ưu tiên Ruleset: Application Ruleset → Framework Ruleset → System Ruleset.
3. WITHIN mỗi Ruleset, THE Rule_Resolution SHALL ưu tiên version cao nhất có status AVAILABLE hoặc CHECKED_IN.
4. THE Rule_Resolution SHALL cache kết quả phân giải với key `{className}:{ruleName}:{ruleType}` sử dụng Caffeine cache với TTL 10 phút.
5. WHEN class hierarchy thay đổi (thêm/sửa/xóa class), THE Rule_Resolution SHALL invalidate toàn bộ cache liên quan thông qua EventBus event `class.hierarchy.changed`.
6. WHEN một Rule được cập nhật, THE Rule_Resolution SHALL invalidate cache entry tương ứng thông qua EventBus event `rule.updated`.

#### Sơ Đồ Thuật Toán

```
resolve(className, ruleName, ruleType):
  ┌─────────────────────────────────────────────┐
  │ 1. Tìm trong className (exact match)        │
  │    → version cao nhất, status AVAILABLE      │
  │    → Nếu tìm thấy → RETURN rule             │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 2. Pattern Inheritance                       │
  │    "A-B-C" → "A-B" → "A" → "@baseclass"    │
  │    → Tìm trong mỗi class (Shadowing)        │
  │    → Nếu tìm thấy → RETURN rule             │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 3. Directed Inheritance                      │
  │    → Theo chain directedInheritance          │
  │    → Tìm trong mỗi class (Shadowing)        │
  │    → Nếu tìm thấy → RETURN rule             │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 4. RETURN Optional.empty()                   │
  │    + log WARN "Rule not found"               │
  └─────────────────────────────────────────────┘
```

### Yêu Cầu B5: Ruleset Versioning & Lifecycle

**User Story:** Là một Release Manager, tôi muốn quản lý vòng đời Ruleset với các trạng thái rõ ràng, để kiểm soát quá trình phát triển và triển khai Rule.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ Ruleset lifecycle với 3 trạng thái: `OPEN` (đang phát triển, cho phép sửa), `LOCKED` (đóng băng, không cho sửa), `AVAILABLE` (sẵn sàng sử dụng trong production).
2. WHEN một Ruleset Version ở trạng thái `OPEN`, THE BPM_Platform SHALL cho phép tạo, sửa, và xóa Rule trong Ruleset đó.
3. WHEN một Ruleset Version ở trạng thái `LOCKED`, THE BPM_Platform SHALL từ chối mọi thao tác sửa đổi Rule và trả về lỗi mô tả rõ ràng.
4. WHEN một Ruleset Version chuyển từ `OPEN` sang `LOCKED`, THE BPM_Platform SHALL validate tất cả Rule trong Ruleset đó đều hợp lệ (no broken references).
5. THE BPM_Platform SHALL hỗ trợ version format `MM.mm` cho Ruleset (Major.Minor), ví dụ: `01.01`, `01.02`, `02.01`.
6. WHEN một Ruleset Version mới được tạo, THE BPM_Platform SHALL kế thừa tất cả Rule từ version trước đó (copy-on-write).

### Yêu Cầu B6: Shadowing Policy

**User Story:** Là một Application Developer, tôi muốn override Rule của framework bằng cách tạo Rule cùng tên trong Application Ruleset, để tùy chỉnh hành vi mà không sửa framework.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL áp dụng Shadowing Policy: khi tìm thấy Rule tại một class, dừng tìm kiếm và trả về Rule đó, không tiếp tục tìm ở class cha.
2. WHEN Application Ruleset và Framework Ruleset đều chứa Rule cùng tên cho cùng class, THE Rule_Resolution SHALL ưu tiên Rule trong Application Ruleset.
3. THE BPM_Platform SHALL hiển thị cảnh báo trong Dev Studio khi một Rule đang shadow Rule khác, bao gồm thông tin Rule bị shadow (class, ruleset, version).
4. THE BPM_Platform SHALL cung cấp chức năng "View Shadowed Rule" để developer có thể xem Rule gốc bị shadow.

---

## PHẦN C: MÀN HÌNH THIẾT KẾ (Designer Screens)

> **Tham khảo Pega Infinity '25:** Các màn hình thiết kế dưới đây được mô phỏng từ giao diện thực tế của Pega App Studio và Dev Studio. Screenshots chụp từ ứng dụng Financial Consolidation trên Pega Community Edition.

### Yêu Cầu C1: Case Type Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Case Type trực quan với 4 tab (Workflow, Data Model, Views, Settings), để định nghĩa vòng đời Case hoàn chỉnh mà không cần viết code.

> **Tham khảo Pega — Case Type Designer Workflow Tab:**

![Case Type Designer — Workflow Tab hiển thị 5 Stages pipeline với Steps có icon phân loại](../../../screenshots/17-case-type-workflow-full.png)

*Hình: Case Type Designer — Workflow Tab của "Financial Data Collection" với 5 Stages (Data Request → Data Acquisition → Data Validation → Data Reconciliation → Final Review), mỗi Stage chứa Process với các Steps có icon phân loại hành động (Form, Automation, Approval). Phía dưới hiển thị Personas & Channels và Data & Interfaces. Alternate Stage "Approval Rejection" nằm riêng.*

> **Tham khảo Pega — Case Type Designer Settings Tab:**

![Case Type Designer — Settings Tab với 13 danh mục cấu hình](../../../screenshots/06-case-type-settings-tab.png)

*Hình: Case Type Designer — Settings Tab hiển thị 13 danh mục cấu hình (General, SLA, Security, Audit, Locking, Routing...)*

#### Tiêu Chí Chấp Nhận

1. THE Case_Type_Designer SHALL hiển thị Header với tên Case Type, Icon, Version, nút "Save", "Run", và "Actions" dropdown.
2. THE Case_Type_Designer SHALL có 4 Navigation Tabs: Workflow, Data Model, Views, Settings.
3. WHEN tab Workflow được chọn, THE Case_Type_Designer SHALL hiển thị Life Cycle Canvas dạng Kanban ngang với các Stage là cột lớn, bên trong chứa Processes (xếp dọc), bên trong Process chứa Steps (card nhỏ với icon loại hành động).
4. WHEN người dùng click vào Stage/Process/Step, THE Case_Type_Designer SHALL mở Context Panel (Right Side Drawer) để cấu hình chi tiết: Routing, SLA, Validation, View.
5. THE Case_Type_Designer SHALL có nút "+ Add Stage" ở cuối bên phải canvas và nút "+ Add Step" ở cuối mỗi Process.
6. WHEN tab Data Model được chọn, THE Case_Type_Designer SHALL hiển thị bảng danh sách Properties (Field Name, Type, ID, Options) với nút "+ Add Field".
7. WHEN tab Views được chọn, THE Case_Type_Designer SHALL hiển thị Form Builder kéo thả để cấu hình field nào hiển thị ở Step nào (Read-only, Required, Optional).
8. WHEN tab Settings được chọn, THE Case_Type_Designer SHALL hiển thị cấu hình General, SLA tổng, Security/Audit, Locking, và Routing mặc định.
9. THE Case_Type_Designer SHALL lưu toàn bộ cấu hình thành JSON payload tương thích với `Rule-Obj-CaseType` schema.

### Yêu Cầu C2: Flow Designer (BPMN Canvas)

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Flow trực quan với canvas kéo thả BPMN, để vẽ sơ đồ luồng xử lý nghiệp vụ.


![Flow Designer — DataRequest flow](../../../screenshots/10-flow-designer-datarequest.png)


*Hình: Flow Designer — Sơ đồ luồng DataRequest hiển thị các Shape và Connectors trên canvas BPMN*

> **Tham khảo Pega — Flow Instance List:**

![Dev Studio — Danh sách Flow instances](../../../screenshots/10-dev-studio-flow-instance-list.png)

*Hình: Dev Studio — Danh sách các Flow instances trong ứng dụng Financial Consolidation*

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Flow Designer Canvas:**


![Flow Designer — BPMN canvas với shapes và connectors](../../../screenshots/11-dev-studio-flow-designer-loaded.png)


*Hình: Flow Designer — Canvas BPMN hiển thị sơ đồ luồng với các Shape (Start, Assignment, Decision, Utility, End) và Connectors. Palette bên trái chứa các loại Shape có thể kéo thả*


![Flow Designer — Chi tiết shapes và routing](../../../screenshots/75-flow-designer-detail.png)


*Hình: Flow Designer — Chi tiết sơ đồ luồng với routing configuration và shape properties*

1. THE Flow_Designer SHALL hiển thị BPMN canvas với khả năng kéo thả (drag-drop) các Shape từ palette bên trái.
2. THE Flow_Designer SHALL hỗ trợ 10 loại Shape: Start (vòng tròn xanh), End (vòng tròn đỏ), Assignment (hình chữ nhật với icon người), Utility (hình chữ nhật với icon bánh răng), Decision (hình thoi), Fork (thanh ngang đen), Join (thanh ngang đen), SubProcess (hình chữ nhật với dấu +), Notify (hình chữ nhật với icon chuông), Wait (hình chữ nhật với icon đồng hồ).
3. THE Flow_Designer SHALL hỗ trợ vẽ Connector giữa các Shape bằng cách kéo từ output port của Shape nguồn đến input port của Shape đích.
4. WHEN người dùng click vào một Shape, THE Flow_Designer SHALL mở Properties Panel bên phải để cấu hình: Router (Worklist/Workbasket), FlowAction, SLA, When Rule (cho Decision Shape).
5. WHEN người dùng click vào một Connector, THE Flow_Designer SHALL cho phép cấu hình When Rule (điều kiện rẽ nhánh) cho Connector đó.
6. THE Flow_Designer SHALL hỗ trợ zoom in/out, pan, auto-layout, và snap-to-grid.
7. THE Flow_Designer SHALL lưu toàn bộ sơ đồ thành JSON payload tương thích với `Rule-Obj-Flow` schema, bao gồm shapes (id, type, coordinates) và connectors (from, to, whenRule).
8. THE Flow_Designer SHALL hiển thị validation errors trực tiếp trên canvas (ví dụ: Shape không có Connector đầu ra, Decision không có nhánh).

### Yêu Cầu C3: Decision Table Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Decision Table dạng bảng tính, để định nghĩa logic quyết định bằng cách điền giá trị vào ô.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Decision Table Designer:**


![Decision Table Designer — Table tab với conditions và results](../../../screenshots/63-decision-table-designer-table-tab.png)


*Hình: Decision Table Designer — Tab Table hiển thị bảng quyết định với Condition columns, Result column, và Evaluation Strategy*


![Decision Table Designer — Results tab](../../../screenshots/64-decision-table-results-tab.png)


*Hình: Decision Table Designer — Tab Results hiển thị cấu hình kết quả trả về*

1. THE Decision_Table_Designer SHALL hiển thị bảng với các cột Condition (property, operator) và cột Result.
2. THE Decision_Table_Designer SHALL cho phép thêm/xóa hàng (row) và cột condition.
3. THE Decision_Table_Designer SHALL hỗ trợ chọn Evaluation Strategy: First Hit (dừng tại hàng đầu tiên match), All Hits (trả về tất cả hàng match), Weighted (tính điểm).
4. THE Decision_Table_Designer SHALL hỗ trợ cấu hình Default Return value khi không có hàng nào match.
5. THE Decision_Table_Designer SHALL validate rằng mỗi cột condition có property reference hợp lệ (tồn tại trong class hierarchy).
6. THE Decision_Table_Designer SHALL lưu thành JSON payload tương thích với `Rule-Declare-DecisionTable` schema.

### Yêu Cầu C4: Decision Tree Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Decision Tree dạng cây trực quan, để định nghĩa logic quyết định phức tạp với nhiều nhánh lồng nhau.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Decision Tree Designer:**


![Decision Tree Designer — Cây quyết định chi tiết](../../../screenshots/71-decision-tree-designer-detail.png)


*Hình: Decision Tree Designer — Cây quyết định hiển thị các nhánh điều kiện lồng nhau với property, operator, value*


![Decision Tree Designer — Configuration tab](../../../screenshots/72-decision-tree-configuration-tab.png)


*Hình: Decision Tree Designer — Tab Configuration hiển thị cấu hình cây quyết định*

1. THE Decision_Tree_Designer SHALL hiển thị cây quyết định với các node là điều kiện và leaf là kết quả.
2. THE Decision_Tree_Designer SHALL cho phép thêm nhánh con cho mỗi node bằng cách click "+ Add Branch".
3. WHEN người dùng click vào một node, THE Decision_Tree_Designer SHALL mở panel cấu hình: property, operator, value, và result (nếu là leaf).
4. THE Decision_Tree_Designer SHALL hỗ trợ kéo thả để sắp xếp lại thứ tự nhánh.
5. THE Decision_Tree_Designer SHALL hiển thị đường dẫn từ root đến leaf khi hover vào một node.

### Yêu Cầu C5: Activity Designer

**User Story:** Là một Developer, tôi muốn có màn hình thiết kế Activity với danh sách Steps tuần tự, để cấu hình logic xử lý từng bước.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Activity Designer:**


![Activity Designer — Steps tab với danh sách methods](../../../screenshots/70-activity-designer-steps-tab.png)


> **Tham khảo Pega — Activity Instance List:**


![Dev Studio — Danh sách Activity instances (258 trang)](../../../screenshots/44-activity-instance-list.png)


*Hình: Activity Instance List — 258 trang Activity rules, bao gồm system activities và application activities*


*Hình: Activity Designer — Tab Steps hiển thị danh sách Steps tuần tự với: Step Number, Method (Property-Set, Obj-Save, Connect-REST...), Parameters, When Condition, Jump Condition*


![Activity Designer — Top section](../../../screenshots/70-activity-designer-top.png)


*Hình: Activity Designer — Phần trên hiển thị Description, Parameters table, và cấu hình Activity*

![Activity Designer — Parameters table](../../../screenshots/45-activity-designer-forced.png)


*Hình: Activity Designer — Rule "pxExecuteAgent" hiển thị: Description, Parameters table (Name, ID, Data type, Required)*

1. THE Activity_Designer SHALL hiển thị danh sách Steps dạng bảng với các cột: Step Number, Method, Parameters, When Condition, Jump Condition.
2. THE Activity_Designer SHALL cho phép thêm/xóa/sắp xếp lại Steps bằng drag-drop.
3. THE Activity_Designer SHALL cung cấp dropdown chọn Method từ danh sách methods hệ thống: Property-Set, Obj-Save, Obj-Open, Connect-REST, Connect-SQL, Call-Activity, Page-New, Page-Remove...
4. WHEN người dùng chọn một Method, THE Activity_Designer SHALL hiển thị form Parameters tương ứng với Method đó.
5. THE Activity_Designer SHALL hỗ trợ cấu hình Parameters tab (input parameters) và Pages & Classes tab (khai báo page references).
6. THE Activity_Designer SHALL lưu thành JSON payload tương thích với `Rule-Obj-Activity` schema.

### Yêu Cầu C6: Data Transform Designer

**User Story:** Là một Developer, tôi muốn có màn hình thiết kế Data Transform để mapping dữ liệu giữa các Page, để biến đổi dữ liệu mà không cần viết Activity phức tạp.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Data Transform Designer:**


![Data Transform Designer — Definition tab](../../../screenshots/60-data-transform-definition-tab.png)


*Hình: Data Transform Designer — Tab Definition hiển thị danh sách Actions (Set, Append, Remove, Apply-DataTransform) với Target, Source/Expression, Conditions*


![Data Transform Designer — Parameters tab](../../../screenshots/61-data-transform-parameters-tab.png)


*Hình: Data Transform Designer — Tab Parameters hiển thị input parameters configuration*


![Data Transform Designer — Pages & Classes tab](../../../screenshots/62-data-transform-pages-classes-tab.png)


*Hình: Data Transform Designer — Tab Pages & Classes hiển thị page references và class declarations*

1. THE Data_Transform_Designer SHALL hiển thị danh sách Actions dạng bảng với các cột: Action Type (Set, Append, Remove, Apply-DataTransform), Target, Source/Expression, When Condition.
2. THE Data_Transform_Designer SHALL hỗ trợ auto-complete cho property references dựa trên class hierarchy.
3. THE Data_Transform_Designer SHALL hỗ trợ nested Data Transform (Apply-DataTransform action gọi Data Transform khác).
4. THE Data_Transform_Designer SHALL hiển thị Source và Target class ở header để xác định context.

### Yêu Cầu C7: UI Section Designer (Form Builder)

**User Story:** Là một UI Designer, tôi muốn có màn hình thiết kế Section với Form Builder kéo thả, để tạo giao diện người dùng trực quan.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Section Designer:**


![Section Designer — Design tab](../../../screenshots/73-section-designer-design-tab.png)


![Section Designer — Overview](../../../screenshots/39-section-designer.png)


*Hình: Section Designer — Tổng quan giao diện thiết kế Section với layout editor*

*Hình: Section Designer — Tab Design hiển thị Form Builder với layout editor, field controls palette, và canvas kéo thả*


![Section Designer — Settings tab](../../../screenshots/74-section-designer-settings-tab.png)


*Hình: Section Designer — Tab Settings hiển thị cấu hình Section: visibility conditions, responsive breakpoints*


> **Tham khảo Pega — Harness Designer:**


![Harness Designer — Design tab](../../../screenshots/101-harness-designer-design-tab.png)


*Hình: Harness Designer — Tab Design hiển thị container UI layout với Section references*


![Harness Designer — Display Options tab](../../../screenshots/102-harness-designer-display-options-tab.png)


*Hình: Harness Designer — Tab Display Options hiển thị cấu hình hiển thị*

1. THE UI_Section_Designer SHALL hiển thị canvas kéo thả với palette bên trái chứa các control types: TextInput, TextArea, DatePicker, Dropdown, Checkbox, RadioGroup, FileUpload, DataTable, Button, Group, TwoColumnLayout, ThreeColumnLayout, TabLayout.
2. THE UI_Section_Designer SHALL cho phép kéo control từ palette vào canvas và sắp xếp bằng drag-drop.
3. WHEN người dùng click vào một control trên canvas, THE UI_Section_Designer SHALL mở Properties Panel bên phải: propertyReference, label, required, readOnly, visibility condition (When Rule), validationRule.
4. THE UI_Section_Designer SHALL hỗ trợ preview mode để xem giao diện thực tế.
5. THE UI_Section_Designer SHALL lưu thành JSON payload tương thích với `Rule-HTML-Section` schema.
6. THE UI_Section_Designer SHALL hỗ trợ responsive layout với breakpoints cho desktop, tablet, và mobile.

### Yêu Cầu C8: Integration Hub (Connector Configuration)

**User Story:** Là một Integration Developer, tôi muốn có màn hình tập trung để cấu hình tất cả loại Connector và Service, để quản lý tích hợp hệ thống từ một nơi.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Connect REST Instance List & Designer:**


*Hình: Connect REST Instance List — Danh sách các Connect REST rules với cột Applies To, Connector Name, Service URL, Method*


![Connect REST Designer — Service tab](../../../screenshots/69-connect-rest-service-tab-v2.png)


*Hình: Connect REST Designer — Tab Service hiển thị: Service URL, HTTP Method, Authentication Profile, Request/Response mapping, Error handling*


> **Tham khảo Pega — Records Panel Integration Services:**


![Dev Studio — Records Panel Integration Services expanded](../../../screenshots/118-records-integration-resources-services-expanded.png)


*Hình: Dev Studio Records — Nhóm Integration Resources và Services mở rộng*

1. THE Integration_Hub SHALL hiển thị danh sách tất cả Connectors và Services đã cấu hình, phân nhóm theo loại (REST, SOAP, SQL, Kafka, File, Email, SAP, JMS, MQ...).
2. WHEN người dùng tạo Connector mới, THE Integration_Hub SHALL hiển thị wizard với các bước: Chọn loại → Cấu hình endpoint → Cấu hình authentication → Cấu hình request/response mapping → Test connection.
3. THE Integration_Hub SHALL cung cấp nút "Test Connection" để kiểm tra kết nối trước khi lưu.
4. THE Integration_Hub SHALL hiển thị trạng thái health check của mỗi Connector (Connected, Error, Timeout).
5. THE Integration_Hub SHALL hỗ trợ cấu hình Resilience4j cho mỗi Connector: Circuit Breaker threshold, Retry count, Timeout duration.
6. THE Integration_Hub SHALL lưu thành JSON payload tương thích với schema tương ứng (Rule-Connect-REST, Rule-Connect-SQL, Rule-Connect-Kafka...).

### Yêu Cầu C9: Security Designer (RBAC/ABAC Configuration)

**User Story:** Là một Security Administrator, tôi muốn có màn hình thiết kế bảo mật tập trung, để cấu hình Access Roles, Privileges, ABAC Policies, và SSO profiles.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Security Rules trong Dev Studio:**


![Dev Studio — Records Panel Security category mở rộng](../../../screenshots/121-records-security-expanded.png)


*Hình: Dev Studio Records — Nhóm Security mở rộng hiển thị 23 loại Security Rule Types*


![Access Group Designer — Definition tab](../../../screenshots/84-access-group-designer-definition-tab.png)


*Hình: Access Group Designer — Tab Definition hiển thị: Group Name, Application, Default Portal, Roles list*


![Access Role to Object Designer — Security tab](../../../screenshots/86-access-role-to-object-designer-security-tab.png)


*Hình: Access Role to Object Designer — Tab Security hiển thị permissions matrix (Read, Write, Delete, Execute)*


![Privilege Designer — Roles tab](../../../screenshots/88-privilege-designer-roles-tab.png)


*Hình: Privilege Designer — Tab Roles hiển thị danh sách Roles được gán Privilege*

1. THE Security_Designer SHALL có 5 tab: Roles, Privileges, Access Policies (ABAC), SSO Profiles, và Access Settings.
2. WHEN tab Roles được chọn, THE Security_Designer SHALL hiển thị danh sách Access Roles với permissions matrix (Read, Write, Delete, Execute Activities, Execute Reports) cho mỗi class.
3. WHEN tab Privileges được chọn, THE Security_Designer SHALL hiển thị danh sách Privileges với name, description, và danh sách Roles được gán.
4. WHEN tab Access Policies được chọn, THE Security_Designer SHALL hiển thị danh sách ABAC Policies với condition editor (property-level masking, when rule).
5. WHEN tab SSO Profiles được chọn, THE Security_Designer SHALL hiển thị cấu hình OIDC, OAuth2, SAML profiles.
6. THE Security_Designer SHALL lưu thành JSON payload tương thích với các schema: Rule-Access-Role-Obj, Rule-Access-Privilege, Rule-Access-Policy, Rule-Security-OIDCProfile...

### Yêu Cầu C10: Report Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế báo cáo trực quan, để tạo report bằng cách chọn columns, filters, và summaries mà không cần viết SQL.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Report Definition Designer:**


![Report Definition Designer — Query tab](../../../screenshots/68-report-definition-query-tab.png)


*Hình: Report Definition Designer — Tab Query hiển thị: Edit columns (chọn property), Edit filters (điều kiện lọc), Sorting, Max rows. Cho phép thiết kế báo cáo bằng metadata*

1. THE Report_Designer SHALL có 4 tab: Columns (chọn property hiển thị), Filters (điều kiện lọc), Sorting (sắp xếp), và Preview (xem trước kết quả).
2. WHEN tab Columns được chọn, THE Report_Designer SHALL hiển thị danh sách properties của class với checkbox để chọn, heading text, và summary function (COUNT, SUM, AVG, MIN, MAX).
3. WHEN tab Filters được chọn, THE Report_Designer SHALL hiển thị filter builder với logic string (A AND B OR C) và conditions (property, operator, value).
4. THE Report_Designer SHALL hỗ trợ preview với dữ liệu thực từ database (giới hạn 100 rows).
5. THE Report_Designer SHALL lưu thành JSON payload tương thích với `Rule-Obj-Report-Definition` schema.

### Yêu Cầu C11: SLA Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế SLA trực quan, để cấu hình Goal, Deadline, và Passed-Deadline với timeline visual.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — SLA Designer:**


![SLA Designer — General tab](../../../screenshots/67-sla-designer-general-tab.png)


*Hình: SLA Designer — Tab General hiển thị timeline visual với 3 mốc: Goal (vàng), Deadline (cam), Passed-Deadline (đỏ). Cấu hình days/hours, action, urgency increase cho mỗi mốc*

1. THE SLA_Designer SHALL hiển thị timeline visual với 3 mốc: Goal (màu vàng), Deadline (màu cam), Passed-Deadline (màu đỏ).
2. THE SLA_Designer SHALL cho phép cấu hình cho mỗi mốc: days, hours, action (Activity/Notification), urgencyIncrease.
3. THE SLA_Designer SHALL cho phép cấu hình Passed-Deadline repeats (lặp lại sau mỗi N giờ).
4. THE SLA_Designer SHALL hỗ trợ chọn Service Calendar (lịch làm việc) để tính SLA theo giờ hành chính.
5. THE SLA_Designer SHALL lưu thành JSON payload tương thích với `Rule-Obj-SLADefinition` schema.

### Yêu Cầu C12: Class Inventory (Data Model Browser)

**User Story:** Là một Data Architect, tôi muốn có màn hình duyệt toàn bộ class hierarchy và properties, để quản lý mô hình dữ liệu tập trung.

#### Tiêu Chí Chấp Nhận


> **Tham khảo Pega — Class Inventory trong Dev Studio:**


![Class Instance List — Danh sách classes](../../../screenshots/21-class-instance-list.png)


*Hình: Class Instance List — Danh sách các Class definitions với cột Class Name, Description, Pattern, Directed Inheritance*


![Property Editor — General tab](../../../screenshots/54-property-editor-general.png)


*Hình: Property Editor — Tab General hiển thị: Property Name, Applies To, Data Type, UI Control, Max Length, Default Value*


![Property Designer — General tab](../../../screenshots/48-property-designer-general.png)


*Hình: Property Designer — Tab General hiển thị Property Name, Data Type, Mode, UI Control*


![Property Designer — Advanced Mode](../../../screenshots/49-property-designer-advanced-mode.png)


*Hình: Property Designer — Advanced Mode hiển thị cấu hình chi tiết property*

![Property Editor — Advanced tab](../../../screenshots/56-property-editor-advanced.png)


*Hình: Property Editor — Tab Advanced hiển thị cấu hình nâng cao cho property*


![Property Editor — General Advanced Config](../../../screenshots/55-property-editor-general-advanced-config.png)


*Hình: Property Editor — Tab General với Advanced Configuration hiển thị chi tiết cấu hình property*


![Data Page Designer — Parameters tab](../../../screenshots/59-data-page-parameters.png)


*Hình: Data Page Designer — Tab Parameters hiển thị input parameters cho Data Page*

![Data Page Designer — Definition tab](../../../screenshots/57-data-page-definition-tab.png)


![Dev Studio — Danh sách Data Page instances (alternate)](../../../screenshots/51-data-page-instance-list.png)


*Hình: Data Page Instance List — Góc nhìn khác của danh sách Data Page rules*

*Hình: Data Page Designer — Tab Definition hiển thị: Structure, Object Class, Scope, Refresh Strategy, Data Source*


![Data Page Designer — Load Management tab](../../../screenshots/58-data-page-load-management.png)


*Hình: Data Page Designer — Tab Load Management hiển thị cấu hình cache và refresh strategy*

1. THE Class_Inventory SHALL hiển thị cây class hierarchy bên trái (tree view) với khả năng expand/collapse.
2. WHEN người dùng chọn một class, THE Class_Inventory SHALL hiển thị bên phải: Properties tab (danh sách properties), Rules tab (danh sách rules áp dụng cho class), Inheritance tab (chuỗi kế thừa).
3. THE Class_Inventory SHALL hỗ trợ tạo class mới với form: className, classType, inheritsFrom, directedInheritance, description.
4. THE Class_Inventory SHALL hỗ trợ tạo property mới với form: propertyName, dataType, uiControl, tableType, maxLength, defaultValue.
5. THE Class_Inventory SHALL hiển thị inherited properties (từ class cha) với icon khác biệt so với local properties.

### Yêu Cầu C13: Admin Console

**User Story:** Là một System Administrator, tôi muốn có màn hình quản trị hệ thống tập trung, để monitoring, cấu hình, và quản lý vận hành.

#### Tiêu Chí Chấp Nhận

1. THE Admin_Console SHALL có các section: System Health (CPU, Memory, DB connections, Active threads), Job Scheduler (danh sách jobs, trạng thái, lịch sử), Queue Processors (danh sách queues, pending items, DLQ), Feature Toggles (bật/tắt features), System Settings (DSS), DB Tables (mapping), Auth Profiles, và Patches.
2. THE Admin_Console SHALL hiển thị real-time metrics dashboard với biểu đồ: Active Cases, Active Flows, Assignment throughput, SLA compliance rate.
3. THE Admin_Console SHALL cho phép tạo/sửa Job Scheduler, Queue Processor, Feature Toggle, System Settings, Auth Profile, và Patch trực tiếp.
4. THE Admin_Console SHALL hiển thị log viewer với filter theo level (INFO, WARN, ERROR), module, và time range.

### Yêu Cầu C14: GenAI Blueprint Designer

**User Story:** Là một Citizen Developer, tôi muốn có màn hình tạo ứng dụng bằng AI, để mô tả nghiệp vụ bằng ngôn ngữ tự nhiên và AI tự động sinh Case Type, Flow, và UI.

#### Tiêu Chí Chấp Nhận

1. THE GenAI_Blueprint_Designer SHALL có text area để nhập mô tả nghiệp vụ bằng ngôn ngữ tự nhiên (tiếng Việt hoặc tiếng Anh).
2. WHEN người dùng submit mô tả, THE GenAI_Blueprint_Designer SHALL gọi LLM để sinh Blueprint bao gồm: Case Type (stages, processes, steps), Data Model (classes, properties), UI Sections, và Decision Rules.
3. THE GenAI_Blueprint_Designer SHALL hiển thị Blueprint preview với khả năng chỉnh sửa trước khi apply.
4. WHEN người dùng click "Apply Blueprint", THE GenAI_Blueprint_Designer SHALL tạo tất cả Rules tương ứng trong hệ thống.
5. THE GenAI_Blueprint_Designer SHALL hỗ trợ cấu hình AI Copilot (Rule-Agentic-Copilot) với persona, LLM provider, temperature, system prompt, và available tools.

### Yêu Cầu C15: Predictive Analytics Studio

**User Story:** Là một Data Scientist, tôi muốn có màn hình cấu hình Adaptive Model và xem performance metrics, để tích hợp ML vào quy trình quyết định.

#### Tiêu Chí Chấp Nhận

1. THE Predictive_Analytics_Studio SHALL hiển thị danh sách Adaptive Models với performance metrics (AUC, F1, Accuracy).
2. THE Predictive_Analytics_Studio SHALL cho phép tạo model mới với form: contextClass, predictors (property + type), outcomes (positive/negative), và performanceMetric.
3. THE Predictive_Analytics_Studio SHALL hiển thị predictor importance chart và confusion matrix cho mỗi model.
4. THE Predictive_Analytics_Studio SHALL lưu thành JSON payload tương thích với `Rule-Decision-AdaptiveModel` schema.

### Yêu Cầu C16: Semantic Form Engine (Metadata-Driven UI cho 158 Rule Types)

**User Story:** Là một Platform Developer, tôi muốn hệ thống tự động sinh UI Form cho tất cả 158 Rule Types từ JSON Schema metadata, để không cần viết React component thủ công cho mỗi loại Rule.

#### Tiêu Chí Chấp Nhận

1. THE Semantic_Form_Engine SHALL triển khai `SemanticFormRenderer` component — một Recursion Engine tự động dựng UI Form bằng cách đọc JSON UI Schema metadata.
2. THE Semantic_Form_Engine SHALL triển khai `RuleSchemas` registry chứa JSON UI Schema cho tất cả 158 Rule Types, định nghĩa tabs, sections, fields, controls, và validation rules.
3. THE Semantic_Form_Engine SHALL triển khai `GenericRuleDesigner` component tự động bind URL `ruleType` vào Registry: nếu có Semantic Schema → sinh Form UI hoàn chỉnh, nếu không → fallback xuống JSON Editor thô.
4. THE Semantic_Form_Engine SHALL hỗ trợ các control types: TextInput, TextArea, NumberInput, DatePicker, Dropdown, Checkbox, RadioGroup, CodeEditor (JSON/JavaScript/SQL), PropertyPicker (auto-complete từ class hierarchy), RuleReference (link đến Rule khác), và ArrayEditor (danh sách items).
5. THE Semantic_Form_Engine SHALL tái sử dụng `RuleFormWrapper` component hiển thị thống nhất các trường cơ bản: Rule Name, ID, Version, Applies To, Status cho mọi loại Rule.
6. THE Semantic_Form_Engine SHALL đảm bảo 100% Rule Types đều có thể truy cập trên UI (qua Semantic Form hoặc JSON Editor fallback).

---

## PHẦN D: PHƯƠNG PHÁP THIẾT KẾ BPM (Từng Bước Tạo Quy Trình Hoàn Chỉnh)

### Yêu Cầu D1: Bước 1 — Định Nghĩa Application và Rulesets

**User Story:** Là một Application Architect, tôi muốn tạo Application và Ruleset trước tiên, để thiết lập nền tảng tổ chức cho toàn bộ quy trình nghiệp vụ.

#### Tiêu Chí Chấp Nhận

1. WHEN bắt đầu dự án mới, THE BPM_Platform SHALL yêu cầu tạo `Rule-Application` với name, version, và builtOn (dependency lên PegaLikePlatform).
2. THE BPM_Platform SHALL yêu cầu tạo ít nhất 2 Rulesets cho mỗi Application: một Ruleset chính (ví dụ: `LoanApp`) và một Ruleset integration (ví dụ: `LoanAppInt`).
3. WHEN Application được tạo, THE BPM_Platform SHALL tự động tạo Ruleset Version `01.01` ở trạng thái `OPEN`.
4. THE BPM_Platform SHALL hiển thị Application Overview dashboard với danh sách Rulesets, Classes, và Case Types thuộc Application.

### Yêu Cầu D2: Bước 2 — Thiết Kế Class Hierarchy (Data Model)

**User Story:** Là một Data Architect, tôi muốn thiết kế class hierarchy trước khi tạo Case Type, để định nghĩa cấu trúc dữ liệu nền tảng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hướng dẫn tạo class hierarchy theo pattern: `{Organization}-{Application}-Work` cho Case classes, `{Organization}-{Application}-Data` cho Data classes.
2. WHEN tạo class mới, THE BPM_Platform SHALL tự động suggest `inheritsFrom` dựa trên classType: Work classes → `Work-`, Data classes → `Data-`, Embed classes → `Embed-`.
3. THE BPM_Platform SHALL hỗ trợ tạo Properties cho mỗi class với 12 dataTypes: TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE (embedded object), PAGE_LIST (list of objects), PAGE_GROUP (keyed list), IDENTIFIER, PASSWORD, BINARY.
4. THE BPM_Platform SHALL validate rằng PAGE/PAGE_LIST/PAGE_GROUP properties có `objectClass` reference hợp lệ.
5. THE BPM_Platform SHALL hiển thị class diagram trực quan trong Class Inventory.

### Yêu Cầu D3: Bước 3 — Tạo Case Type với Stages

**User Story:** Là một Business Analyst, tôi muốn tạo Case Type với các Stage đại diện cho giai đoạn chính của quy trình, để mô hình hóa vòng đời công việc.


> **Tham khảo Pega — Case Type Designer Workflow:**


![Case Type Designer — Workflow tab với Stages pipeline](../../../screenshots/03-case-type-workflow-tab.png)


*Hình: Case Type Designer — Workflow tab hiển thị Stages pipeline dạng Kanban ngang, mỗi Stage chứa Processes và Steps*


![Case Type Designer — Data Model tab](../../../screenshots/04-case-type-data-model-tab.png)


*Hình: Case Type Designer — Data Model tab hiển thị danh sách Properties (Field Name, Type, ID, Options)*


![Case Type Designer — UX tab](../../../screenshots/05-case-type-ux-tab.png)


*Hình: Case Type Designer — UX tab hiển thị Form Builder và View configuration*

#### Tiêu Chí Chấp Nhận

1. WHEN tạo Case Type mới, THE Case_Type_Designer SHALL yêu cầu: name (ví dụ: `Work-Loan`), display name, icon, và ít nhất 2 Stages.
2. THE Case_Type_Designer SHALL hỗ trợ 3 loại Stage Transition: AutoAdvance (tự động chuyển khi tất cả Process hoàn thành), ManualAdvance (yêu cầu người dùng xác nhận), ConditionalAdvance (chuyển khi điều kiện When Rule thỏa mãn).
3. WHEN Stage được tạo, THE Case_Type_Designer SHALL tự động tạo status mapping: Stage đầu tiên → `New`, Stages giữa → `Open` hoặc `Pending-{StageName}`, Stage cuối → `Resolved-Completed`.
4. THE Case_Type_Designer SHALL hỗ trợ cấu hình Resolution Stage với 2 outcomes: `Resolved-Completed` và `Resolved-Withdrawn`.
5. THE Case_Type_Designer SHALL validate rằng Case Type có ít nhất một `startingProcess` hợp lệ.

### Yêu Cầu D4: Bước 4 — Thiết Kế Processes (Flows) Cho Mỗi Stage

**User Story:** Là một Business Analyst, tôi muốn thiết kế Flow cho mỗi Stage, để định nghĩa trình tự xử lý chi tiết bên trong giai đoạn.


> **Tham khảo Pega — Flow Designer trong Dev Studio:**


![Flow Designer — Sơ đồ BPMN loaded](../../../screenshots/11-dev-studio-flow-designer-loaded.png)


*Hình: Flow Designer — Canvas BPMN hiển thị sơ đồ luồng với các Shape và Connectors*

#### Tiêu Chí Chấp Nhận

1. WHEN tạo Process cho một Stage, THE Flow_Designer SHALL mở canvas BPMN với Start Shape đã được đặt sẵn.
2. THE Flow_Designer SHALL hướng dẫn pattern cơ bản: Start → Assignment (thu thập thông tin) → Decision (phê duyệt?) → End (Approved) hoặc Assignment (bổ sung thông tin).
3. THE Flow_Designer SHALL validate rằng mỗi Flow có đúng 1 Start Shape và ít nhất 1 End Shape.
4. THE Flow_Designer SHALL validate rằng tất cả Shape đều có ít nhất 1 Connector đầu vào (trừ Start) và 1 Connector đầu ra (trừ End).
5. WHEN Flow được lưu, THE BPM_Platform SHALL tự động validate tính liên thông của đồ thị (không có Shape bị cô lập).

### Yêu Cầu D5: Bước 5 — Cấu Hình Steps và Assignments

**User Story:** Là một Business Analyst, tôi muốn cấu hình chi tiết cho mỗi Step trong Process, để xác định ai làm gì và hiển thị form nào.


> **Tham khảo Pega — Flow Action Instance List & Designer:**


![Dev Studio — Danh sách Flow Action instances](../../../screenshots/76-flow-action-instance-list.png)


*Hình: Flow Action Instance List — Danh sách các Flow Action rules*


![Flow Action Designer — Top section](../../../screenshots/77-flow-action-designer-top.png)


*Hình: Flow Action Designer — Phần trên hiển thị: Rule name, Applies To, Section reference, pre-processing configuration*

![Flow Action Designer — Detail](../../../screenshots/77-flow-action-designer-detail.png)


*Hình: Flow Action Designer — Hiển thị: Section hiển thị, pre/post processing (Data Transform, Activity), Action Buttons (Submit, Reject, Save)*


![Flow Action Designer — Bottom section](../../../screenshots/78-flow-action-designer-bottom.png)


*Hình: Flow Action Designer — Phần dưới hiển thị cấu hình Action Buttons và post-processing*

#### Tiêu Chí Chấp Nhận

1. WHEN cấu hình Assignment Shape, THE Flow_Designer SHALL yêu cầu: FlowAction (tham chiếu đến Rule-Obj-FlowAction), Router (Worklist hoặc Workbasket), và SLA (tùy chọn).
2. THE BPM_Platform SHALL hỗ trợ 4 loại Router: ToWorklist (gán cho cá nhân), ToWorkbasket (gán cho nhóm), ToSkilledGroup (gán theo kỹ năng), và RoundRobin (phân đều).
3. WHEN cấu hình FlowAction, THE BPM_Platform SHALL yêu cầu: Section hiển thị (UI form), pre-processing Data Transform, post-processing Data Transform/Activity, và Action Buttons.
4. THE BPM_Platform SHALL hỗ trợ cấu hình Step types: Collect Information (form nhập liệu), Approval (form phê duyệt với Approve/Reject), Send Notification (gửi email/SMS), Automation (chạy Activity tự động), Create Child Case (tạo Case con).

### Yêu Cầu D6: Bước 6 — Xây Dựng UI Sections và Views

**User Story:** Là một UI Designer, tôi muốn tạo UI Sections cho mỗi Step, để người dùng có giao diện nhập liệu phù hợp với từng bước xử lý.

#### Tiêu Chí Chấp Nhận

1. WHEN tạo Section cho một Step, THE UI_Section_Designer SHALL tự động suggest properties từ Case Type data model.
2. THE UI_Section_Designer SHALL hỗ trợ tạo layout: SingleColumn, TwoColumn, ThreeColumn, TabLayout, AccordionLayout.
3. THE UI_Section_Designer SHALL hỗ trợ cấu hình visibility condition cho mỗi field (hiển thị/ẩn dựa trên When Rule).
4. THE UI_Section_Designer SHALL hỗ trợ cấu hình validation cho mỗi field: required, regex pattern, min/max value, custom When Rule.
5. THE BPM_Platform SHALL hỗ trợ tạo Harness (PERFORM, REVIEW, CONFIRM, NEW) để bao bọc Sections thành màn hình hoàn chỉnh.

### Yêu Cầu D7: Bước 7 — Định Nghĩa Business Rules

**User Story:** Là một Business Analyst, tôi muốn định nghĩa business rules (Decision Tables, When Rules, Expressions), để tách biệt logic nghiệp vụ khỏi luồng xử lý.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tạo Decision Table cho các quyết định dạng bảng (ví dụ: xác định mức rủi ro dựa trên credit score và loan amount).
2. THE BPM_Platform SHALL hỗ trợ tạo When Rule cho các điều kiện Boolean (ví dụ: IsVipCustomer, IsHighValueLoan).
3. THE BPM_Platform SHALL hỗ trợ tạo Declare Expression cho các tính toán tự động (ví dụ: TotalPrice = Quantity × UnitPrice).
4. THE BPM_Platform SHALL hỗ trợ tạo Map Value cho ma trận quyết định 1D/2D (ví dụ: lãi suất theo mức rủi ro và kỳ hạn).
5. WHEN Decision Table/When Rule được tham chiếu trong Flow, THE BPM_Platform SHALL validate rằng Rule tồn tại và áp dụng cho đúng class.

### Yêu Cầu D8: Bước 8 — Cấu Hình SLA và Escalation

**User Story:** Là một Business Analyst, tôi muốn cấu hình SLA cho mỗi Assignment, để đảm bảo công việc được xử lý đúng thời hạn.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ gán SLA cho Assignment Shape trong Flow với 3 mốc: Goal, Deadline, Passed-Deadline.
2. WHEN Goal time đạt, THE SLA_Engine SHALL thực thi action được cấu hình (ví dụ: gửi notification cho Manager).
3. WHEN Deadline time đạt, THE SLA_Engine SHALL thực thi escalation action (ví dụ: chuyển Assignment cho Director) và tăng urgency.
4. WHEN Passed-Deadline, THE SLA_Engine SHALL lặp lại action theo interval được cấu hình (ví dụ: mỗi 24 giờ gửi notification).
5. THE SLA_Engine SHALL tính thời gian SLA theo Service Calendar (chỉ tính giờ hành chính, trừ ngày nghỉ).
6. WHEN Case chuyển sang trạng thái `Pending`, THE SLA_Engine SHALL tạm dừng (pause) SLA timer và lưu `pausedAt` timestamp.

### Yêu Cầu D9: Bước 9 — Thiết Lập Integration Connectors

**User Story:** Là một Integration Developer, tôi muốn cấu hình kết nối tới hệ thống bên ngoài, để tích hợp dữ liệu và dịch vụ vào quy trình.

#### Tiêu Chí Chấp Nhận

1. THE Integration_Hub SHALL hỗ trợ tạo REST Connector với: URL, method, authentication profile, request/response mapping.
2. THE Integration_Hub SHALL hỗ trợ tạo SQL Connector với: database reference, SQL statements (browse, save, list, delete).
3. THE Integration_Hub SHALL hỗ trợ tạo Kafka Connector với: topic, cluster, key property, message data transform.
4. WHEN Connector được tạo, THE Integration_Hub SHALL yêu cầu test connection trước khi cho phép sử dụng trong Flow.
5. THE BPM_Platform SHALL hỗ trợ tạo Data Page (Rule-Declare-Pages) để cache dữ liệu từ Connector với refresh strategy (RELOAD_IF_OLDER_THAN, RELOAD_ONCE, MANUAL).

### Yêu Cầu D10: Bước 10 — Cấu Hình Security

**User Story:** Là một Security Administrator, tôi muốn cấu hình Access Groups, Roles, và Privileges cho ứng dụng, để kiểm soát ai được làm gì.

#### Tiêu Chí Chấp Nhận

1. THE Security_Designer SHALL hỗ trợ tạo Access Role với permissions matrix cho mỗi class (Read 0-5, Write 0-5, Delete 0-5, Execute Activities 0-5, Execute Reports 0-5).
2. THE Security_Designer SHALL hỗ trợ tạo Privilege tokens cho các hành động đặc biệt (ví dụ: ApproveHighValueLoan).
3. THE Security_Designer SHALL hỗ trợ tạo Access Group với: groupName, applicationName, defaultPortal, roles list, rulesetName.
4. THE Security_Designer SHALL hỗ trợ tạo ABAC Policy cho property-level access control (masking sensitive data).
5. THE BPM_Platform SHALL enforce RBAC tại API level: mỗi REST endpoint kiểm tra Access Role permissions trước khi thực thi.

### Yêu Cầu D11: Bước 11 — Test và Deploy

**User Story:** Là một QA Engineer, tôi muốn test quy trình hoàn chỉnh và deploy lên production, để đảm bảo chất lượng trước khi go-live.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tạo Rule Test Case (Rule-RuleTest-Case) để unit test từng Rule riêng lẻ.
2. THE BPM_Platform SHALL hỗ trợ chạy Case end-to-end từ Dev Studio bằng nút "Run" trên Case Type Designer.
3. WHEN chạy test Case, THE BPM_Platform SHALL hiển thị Tracer (execution log) với chi tiết: Rule nào được gọi, thời gian thực thi, dữ liệu đầu vào/ra.
4. THE BPM_Platform SHALL hỗ trợ tạo RAP (Rule-Admin-Product) để đóng gói Application cho deployment.
5. WHEN deploy RAP, THE BPM_Platform SHALL validate tất cả dependencies (Rulesets, Classes, Rules) đều có mặt trong package.
6. THE BPM_Platform SHALL hỗ trợ Guardrail compliance check trước khi deploy: kiểm tra best practices, broken references, performance warnings.

---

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
2. THE App_Studio SHALL có sidebar navigation đơn giản: Case Types (tạo/sửa Case Type), Data (quản lý Data Objects), Channels (cấu hình UI), và Explore (duyệt ứng dụng).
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
├── 📱 Channels
│   ├── UI Sections (Form Builder)
│   └── Theme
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

## PHẦN F: YÊU CẦU KỸ THUẬT NỀN TẢNG

### Yêu Cầu F1: Technology Stack

**User Story:** Là một Platform Architect, tôi muốn xác định rõ technology stack, để đảm bảo tính nhất quán trong toàn bộ dự án.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Java 21 với Spring Boot 3.5+ cho backend, bật `--enable-preview` cho Records, Sealed Classes, Pattern Matching, Virtual Threads.
2. THE BPM_Platform SHALL sử dụng React 19 với Vite cho frontend, áp dụng Constellation DX design patterns.
3. THE BPM_Platform SHALL sử dụng PostgreSQL với JSONB cho data persistence (schema-less cho case data, exposed columns cho search/routing metadata).
4. THE BPM_Platform SHALL sử dụng package naming `vn.com.fecredit.bpm.*` cho tất cả Java modules.
5. THE BPM_Platform SHALL sử dụng Gradle (cross-platform, không shell scripts) cho build system.
6. THE BPM_Platform SHALL sử dụng Caffeine cho in-memory caching (Rule Resolution, Data Pages).
7. THE BPM_Platform SHALL sử dụng Resilience4j cho circuit breaker, retry, và timeout patterns trong Integration Engine.
8. THE BPM_Platform SHALL sử dụng Spring ApplicationEvents với Virtual Thread executor cho EventBus.
9. THE BPM_Platform SHALL sử dụng ScopedValue (Java 21) cho Clipboard context propagation qua Virtual Threads.
10. THE BPM_Platform SHALL sử dụng Flyway cho database migration management.

### Yêu Cầu F2: Module Architecture

**User Story:** Là một Platform Architect, tôi muốn hệ thống được phân tách thành các module độc lập, để phát triển song song và bảo trì dễ dàng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL được phân tách thành các Gradle modules: `pega-core` (shared interfaces, EventBus, Rule Resolution), `pega-case` (Case Engine), `pega-workflow` (Workflow Engine), `pega-decision` (BRE), `pega-data` (Data Model, Clipboard), `pega-integration` (Connectors), `pega-sla` (SLA Engine), `pega-security` (RBAC/ABAC, Auth), `pega-reporting` (Reports, Analytics), `pega-ui` (14 Studio UIModules, Semantic Form Engine), `pega-notification` (Email, SMS, Push, In-app), `pega-agentic` (GenAI, Adaptive Models), `pega-app` (Shell SPA, Spring Boot main).
2. THE BPM_Platform SHALL tuân thủ dependency direction: `pega-app` → tất cả modules → `pega-core`. Không có circular dependencies.
3. EACH module SHALL có cấu trúc chuẩn: `domain/` (entities), `service/` (business logic), `repository/` (data access), `api/` (REST controllers), `ui/` (UIModule bean), `config/` (Spring configuration).

### Yêu Cầu F3: Performance và Scalability

**User Story:** Là một Platform Architect, tôi muốn hệ thống đáp ứng yêu cầu hiệu năng cấp doanh nghiệp, để phục vụ hàng nghìn người dùng đồng thời.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL xử lý đồng thời tối thiểu 10.000 CaseInstance đang hoạt động bằng Virtual Threads.
2. THE BPM_Platform SHALL hỗ trợ tối thiểu 50.000 FlowInstance đang chạy đồng thời.
3. THE Rule_Resolution SHALL trả về kết quả trong 5ms (cache hit) hoặc 50ms (cache miss).
4. THE BPM_Platform SHALL đánh giá DecisionTable ≤ 1.000 hàng trong 50ms.
5. THE BPM_Platform SHALL hỗ trợ multi-tenancy với schema-per-tenant isolation.
6. THE BPM_Platform SHALL hỗ trợ horizontal scaling qua stateless design (session data trong JWT, case data trong PostgreSQL).

---

*Tài liệu này là phiên bản đầu tiên của BRD. Vui lòng review và phản hồi để tinh chỉnh các yêu cầu.*---

## PHẦN G: CHI TIẾT RULE PROPERTIES & DESIGNER SCREENS CHO TỪNG RULE TYPE
---

## PHẦN G: CHI TIẾT RULE PROPERTIES & DESIGNER SCREENS CHO TỪNG RULE TYPE

> **Mục đích:** Phần này cung cấp đặc tả chi tiết cho từng Rule Type — bao gồm bảng properties (JSONB content schema) và mô tả màn hình Designer (create/edit screen) — để Technical Architect và Developer có đủ thông tin xây dựng UI và backend tương đương Pega Infinity '25.

---

### Yêu Cầu G1: Rule-Obj-Class — Khai Báo Thực Thể (Class Definition)

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một Class (thực thể) trong hệ thống — tương đương một bảng hoặc đối tượng nghiệp vụ. Mọi Rule đều gắn với một Class.


> **Tham khảo Pega — Class Definition Designer (tất cả tabs):**


![Class Definition — General tab](../../../screenshots/50-class-definition-general-detail.png)


*Hình: Class Definition — Tab General hiển thị: Class Name, Description, Class Type, Inheritance settings*


![Class Definition — External Mapping](../../../screenshots/51-class-definition-external-mapping.png)


*Hình: Class Definition — Tab External Mapping hiển thị database table mapping*


![Class Definition — Advanced](../../../screenshots/52-class-definition-advanced.png)


*Hình: Class Definition — Tab Advanced hiển thị Pattern/Directed Inheritance, Availability*


![Class Definition — History](../../../screenshots/53-class-definition-history.png)


*Hình: Class Definition — Tab History hiển thị audit log*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Tên đầy đủ (VD: `FeCredit-LoanApp-Work-PersonalLoan`) |
| `classType` | ENUM(`ABSTRACT`, `CONCRETE`) | Có | Abstract = không tạo instance trực tiếp |
| `inheritsFrom` | String | Không | Class cha trực tiếp |
| `directedInheritance` | String | Không | Pattern inheritance (VD: `Work-`) |
| `keys` | Array\<String\> | Không | Primary key properties (VD: `[".pyID"]`) |
| `description` | String | Không | Mô tả nghiệp vụ |
| `isWork` | Boolean | Không | Có phải Work class (Case) không |
| `isData` | Boolean | Không | Có phải Data class không |
| `databaseTable` | String | Không | Bảng DB mapping |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên class, loại, kế thừa
- Tab 2: **Properties** — Danh sách properties thuộc class
- Tab 3: **History** — Lịch sử thay đổi

**Layout Chi Tiết:**

**Tab Definition:**
- `className` (Text — auto-generate từ Application prefix + tên nhập)
- `classType` (Radio: Abstract / Concrete)
- `inheritsFrom` (ClassPicker — dropdown tree)
- `directedInheritance` (Text — pattern class)
- `description` (TextArea)
- `isWork` / `isData` (Checkbox — tự động set dựa trên inheritance)

**Tab Properties:**
- Bảng read-only: Property Name | Type | Mode (Single/Page/PageList) | Description
- Link "Open" để mở Property designer
- Nút "+ Add Property"

**Validation Rules:**
- `className` phải unique trong hệ thống
- `className` phải theo pattern: `<Org>-<App>-<Type>-<Name>`
- Nếu `inheritsFrom` được chọn, class phải tồn tại
> **Quy ước chung:**
> - Mỗi Rule Type lưu trong bảng `rules` với cột `content` (JSONB) chứa payload theo schema bên dưới.
> - Các trường `id`, `rule_type`, `name`, `applies_to`, `version`, `status`, `tenant_id`, `created_by`, `created_at`, `updated_at` thuộc bảng `rules` (exposed columns) — KHÔNG lặp lại trong bảng properties.
> - Designer Screen mô tả layout cho React component trong Dev Studio (`/studio/rule/{ruleType}/{id}`).
> - Tất cả Designer Screen đều có 2 tab chung ở cuối: **History** (audit log) và **Usage** (where-used analysis) — không lặp lại trong từng mục.

---

### Nhóm 1: Core Data Model

---

### Yêu Cầu G1: Rule-Obj-Class — Định Nghĩa Class

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một Class trong Class Hierarchy. Class là đơn vị tổ chức cơ bản nhất — mọi Rule đều `appliesTo` một Class. Tương đương khái niệm Class trong Pega (Work-, Data-, Embed-, Code-, @baseclass).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `classType` | ENUM(`ABSTRACT`, `CONCRETE`, `WORK`, `DATA`, `EMBED`, `CODE`) | Có | Loại class trong hierarchy |
| `parentClass` | String | Có | Class cha (Directed Inheritance), VD: `Work-` |
| `description` | String | Không | Mô tả mục đích của class |
| `patternInheritance` | Boolean | Có | Bật/tắt Pattern Inheritance (strip name segments) |
| `directInheritance` | String | Không | Class kế thừa trực tiếp (override pattern) |
| `isAbstract` | Boolean | Có | Class trừu tượng (không tạo instance) |
| `properties` | Array\<PropertyRef\> | Không | Danh sách property references thuộc class |
| `properties[].name` | String | Có | Tên property |
| `properties[].type` | String | Có | Kiểu dữ liệu (Text, Integer, DateTime, Page, PageList...) |
| `properties[].mode` | ENUM(`VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `JAVA_OBJECT`) | Có | Mode của property |
| `properties[].pageClass` | String | Không | Class của Page/PageList/PageGroup property |
| `implementsInterfaces` | Array\<String\> | Không | Danh sách interface classes |
| `ruleAvailability` | ENUM(`YES`, `FINAL`, `BLOCKED`, `WITHDRAWN`) | Có | Trạng thái khả dụng |
| `accessRoles` | Array\<String\> | Không | Roles được phép truy cập class |
| `keyProperties` | Array\<String\> | Không | Properties dùng làm composite key |
| `tableMapping` | Object | Không | Mapping sang DB table (nếu exposed) |
| `tableMapping.tableName` | String | Không | Tên bảng PostgreSQL |
| `tableMapping.exposedColumns` | Array\<ColumnMapping\> | Không | Danh sách cột exposed |
| `indexes` | Array\<IndexDef\> | Không | Định nghĩa index cho class |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **General** — Thông tin cơ bản và cấu hình class
- Tab 2: **Properties** — Quản lý danh sách properties
- Tab 3: **Advanced** — Pattern Inheritance, Directed Inheritance, Availability
- Tab 4: **Security** — Access roles, privileges
- Tab 5: **Database** — Table mapping, exposed columns, indexes

**Layout Chi Tiết:**

**Tab General:**
- Section "Class Identity": `classType` (Dropdown), `parentClass` (RuleReference picker — chỉ hiển thị classes), `description` (TextArea)
- Section "Inheritance": `patternInheritance` (Toggle), `directInheritance` (RuleReference picker), `isAbstract` (Checkbox)
- Section "Interfaces": `implementsInterfaces` (Multi-select RuleReference)

**Tab Properties:**
- Bảng danh sách properties với columns: Name, Type, Mode, Page Class, Required, Description
- Nút "+ Add Property" mở inline form hoặc modal
- Mỗi row có nút Edit (mở Property Designer) và Delete
- Hỗ trợ drag-drop reorder
- Filter/Search bar phía trên bảng

**Tab Advanced:**
- Section "Rule Availability": `ruleAvailability` (Radio group: Yes/Final/Blocked/Withdrawn)
- Section "Key Properties": `keyProperties` (PropertyPicker multi-select)
- Section "Circumstancing": Bảng circumstance definitions (nếu có)

**Tab Security:**
- Section "Access Roles": Multi-select danh sách Access Roles
- Section "Privileges": Bảng privilege assignments (Read, Write, Delete)

**Tab Database:**
- Section "Table Mapping": `tableName` (Text input), toggle "Enable Table Mapping"
- Section "Exposed Columns": Bảng editable — Column Name, Property Path, DB Type, Indexed
- Section "Indexes": Bảng index definitions — Index Name, Columns, Unique, Type (BTREE/GIN)

**Validation Rules:**
- `parentClass` phải tồn tại trong hệ thống
- `classType` = WORK bắt buộc `parentClass` bắt đầu bằng `Work-`
- `name` phải theo format: `{Prefix}-{Org}-{AppName}-{SubName}` (VD: `Work-FE-Loan-Application`)
- Không cho phép circular inheritance

---

### Yêu Cầu G2: Rule-Obj-Property — Định Nghĩa Property

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một property (trường dữ liệu) thuộc về một Class. Property là đơn vị dữ liệu nhỏ nhất trên Clipboard, tương đương field/column trong database truyền thống.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `propertyMode` | ENUM(`VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Mode: đơn trị, trang, danh sách trang, nhóm trang |
| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`, `IDENTIFIER`, `PASSWORD`, `TRUEFALSEVAL`, `PAGE`) | Có | Kiểu dữ liệu cơ bản |
| `pageClass` | String | Không | Class của Page (bắt buộc khi mode = PAGE/PAGE_LIST/PAGE_GROUP) |
| `maxLength` | Integer | Không | Độ dài tối đa (cho TEXT) |
| `precision` | Integer | Không | Số chữ số thập phân (cho DECIMAL) |
| `defaultValue` | String | Không | Giá trị mặc định |
| `required` | Boolean | Có | Bắt buộc nhập |
| `readOnly` | Boolean | Có | Chỉ đọc |
| `private` | Boolean | Có | Ẩn khỏi API response |
| `encrypted` | Boolean | Có | Mã hóa khi lưu |
| `description` | String | Không | Mô tả property |
| `displayAs` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT`) | Không | Control hiển thị mặc định |
| `validationRules` | Array\<ValidationRule\> | Không | Danh sách validation |
| `validationRules[].type` | ENUM(`REQUIRED`, `MIN_LENGTH`, `MAX_LENGTH`, `REGEX`, `RANGE`, `CUSTOM_WHEN`) | Có | Loại validation |
| `validationRules[].value` | String | Có | Giá trị validation |
| `validationRules[].message` | String | Có | Thông báo lỗi |
| `tableColumn` | Object | Không | Mapping sang exposed column |
| `tableColumn.columnName` | String | Không | Tên cột DB |
| `tableColumn.indexed` | Boolean | Không | Có đánh index |
| `localizedLabels` | Map\<String, String\> | Không | Label theo locale (VD: `{"vi": "Họ tên", "en": "Full Name"}`) |
| `helpText` | String | Không | Tooltip help text |
| `groupKey` | String | Không | Key property cho PAGE_GROUP mode |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **General** — Thông tin cơ bản, kiểu dữ liệu, mode
- Tab 2: **Display** — Cấu hình hiển thị UI
- Tab 3: **Validation** — Quy tắc validation
- Tab 4: **Advanced** — Encryption, privacy, table mapping
- Tab 5: **Localization** — Labels đa ngôn ngữ

**Layout Chi Tiết:**

**Tab General:**
- Section "Property Identity": `name` (Text, auto-prefix với `.` notation), `description` (TextArea)
- Section "Data Type": `propertyMode` (Radio group với icon: Single Value / Page / Page List / Page Group), `dataType` (Dropdown — thay đổi options theo mode), `pageClass` (RuleReference picker — chỉ hiện khi mode ≠ VALUE)
- Section "Constraints": `maxLength` (Number input), `precision` (Number input — chỉ hiện khi DECIMAL), `defaultValue` (Dynamic input theo dataType), `required` (Toggle), `readOnly` (Toggle)

**Tab Display:**
- Section "Default Control": `displayAs` (Dropdown với preview icon cho mỗi control type)
- Section "Help": `helpText` (TextArea)
- Preview panel bên phải hiển thị mock-up control đã chọn

**Tab Validation:**
- Bảng validation rules: Type (Dropdown), Value (Dynamic input), Message (Text)
- Nút "+ Add Validation Rule"
- Hỗ trợ drag-drop reorder priority
- Preview validation message bên phải

**Tab Advanced:**
- Section "Security": `private` (Toggle), `encrypted` (Toggle)
- Section "Database Mapping": `tableColumn.columnName` (Text), `tableColumn.indexed` (Toggle)
- Section "Page Group": `groupKey` (PropertyPicker — chỉ hiện khi mode = PAGE_GROUP)

**Tab Localization:**
- Bảng locale entries: Locale Code, Label, Placeholder, Help Text
- Nút "+ Add Locale"
- Default locale = `vi`

**Validation Rules:**
- `pageClass` bắt buộc khi `propertyMode` ∈ {PAGE, PAGE_LIST, PAGE_GROUP}
- `maxLength` chỉ áp dụng cho `dataType` = TEXT
- `precision` chỉ áp dụng cho `dataType` = DECIMAL
- `groupKey` bắt buộc khi `propertyMode` = PAGE_GROUP
- `name` phải là camelCase, không chứa ký tự đặc biệt

---

### Yêu Cầu G3: Rule-Declare-Pages — Data Page

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa Data Page — lớp truy cập dữ liệu có cache (Data Virtualization). Data Page tự động load dữ liệu từ nguồn (REST, SQL, Activity, Report) và cache theo chính sách cấu hình.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `pageStructure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | Cấu trúc: single page hoặc list |
| `objectType` | String | Có | Class của data page (VD: `Data-Customer`) |
| `dataSource` | Object | Có | Nguồn dữ liệu |
| `dataSource.type` | ENUM(`CONNECTOR`, `DATA_TRANSFORM`, `ACTIVITY`, `REPORT_DEFINITION`, `LOOKUP`) | Có | Loại nguồn |
| `dataSource.ruleName` | String | Có | Tên rule nguồn (VD: connector name, activity name) |
| `dataSource.parameters` | Array\<Param\> | Không | Tham số truyền vào nguồn |
| `dataSource.parameters[].name` | String | Có | Tên tham số |
| `dataSource.parameters[].value` | String | Có | Giá trị hoặc property reference |
| `dataSource.parameters[].required` | Boolean | Có | Bắt buộc |
| `cachePolicy` | Object | Có | Chính sách cache |
| `cachePolicy.scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`, `CLUSTER`) | Có | Phạm vi cache |
| `cachePolicy.ttlSeconds` | Integer | Không | Thời gian sống (giây) |
| `cachePolicy.reloadOnAccess` | Boolean | Có | Tự động reload khi truy cập sau TTL |
| `cachePolicy.reloadOnSave` | Boolean | Có | Reload khi case save |
| `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | Chế độ truy cập |
| `refreshStrategy` | ENUM(`RELOAD_IF_OLDER`, `RELOAD_ONCE`, `NO_CACHE`) | Có | Chiến lược refresh |
| `parameters` | Array\<PageParam\> | Không | Tham số đầu vào của Data Page |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `parameters[].defaultValue` | String | Không | Giá trị mặc định |
| `editDataTransform` | String | Không | Data Transform dùng khi save (cho EDITABLE mode) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Cấu trúc, object type, data source
- Tab 2: **Parameters** — Tham số đầu vào
- Tab 3: **Load Management** — Cache policy, refresh strategy
- Tab 4: **Test** — Test data page với tham số mẫu

**Layout Chi Tiết:**

**Tab Definition:**
- Section "Page Structure": `pageStructure` (Radio: Page / Page List), `objectType` (RuleReference picker — chỉ Data- classes)
- Section "Data Source": `dataSource.type` (Dropdown), `dataSource.ruleName` (RuleReference picker — filter theo type đã chọn)
- Section "Source Parameters": Bảng inline editable — Name, Value (PropertyPicker hoặc Text), Required
- Section "Edit Mode": `accessMode` (Radio: Read Only / Editable), `editDataTransform` (RuleReference picker — chỉ hiện khi Editable)

**Tab Parameters:**
- Bảng parameters: Name, Data Type (Dropdown), Required (Toggle), Default Value (Text)
- Nút "+ Add Parameter"
- Mỗi parameter có nút Delete

**Tab Load Management:**
- Section "Cache Scope": `cachePolicy.scope` (Dropdown với tooltip giải thích mỗi scope)
- Section "TTL": `cachePolicy.ttlSeconds` (Number input với slider), `cachePolicy.reloadOnAccess` (Toggle), `cachePolicy.reloadOnSave` (Toggle)
- Section "Refresh Strategy": `refreshStrategy` (Radio group)
- Diagram minh họa cache lifecycle bên phải

**Tab Test:**
- Form nhập tham số test
- Nút "Load Data" — gọi API test data page
- Panel kết quả hiển thị JSON response (JSON viewer collapsible)
- Hiển thị thời gian load, cache status

**Validation Rules:**
- `objectType` phải là class tồn tại và thuộc nhóm Data- hoặc Code-
- `dataSource.ruleName` phải tồn tại và match với `dataSource.type`
- `cachePolicy.ttlSeconds` ≥ 0 (0 = no cache)
- `editDataTransform` bắt buộc khi `accessMode` = EDITABLE

---

### Nhóm 2: Process & Workflow

---

### Yêu Cầu G4: Rule-Obj-CaseType — Định Nghĩa Case Type

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa blueprint cho một loại Case — bao gồm Stages, Processes, Steps, SLA, Routing. Đây là rule quan trọng nhất trong Case Management, tương đương Case Type Designer trong Pega.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `caseClass` | String | Có | Class áp dụng (VD: `Work-FE-Loan-Application`) |
| `description` | String | Không | Mô tả case type |
| `idPrefix` | String | Có | Prefix cho Case ID (VD: `C-`, `LOAN-`) |
| `idSequenceName` | String | Có | Tên sequence PostgreSQL cho auto-increment |
| `stages` | Array\<Stage\> | Có | Danh sách stages (vòng đời) |
| `stages[].id` | String | Có | ID duy nhất của stage |
| `stages[].name` | String | Có | Tên stage (VD: "Tiếp nhận", "Thẩm định") |
| `stages[].order` | Integer | Có | Thứ tự |
| `stages[].transitionType` | ENUM(`AUTO`, `MANUAL`, `CONDITIONAL`) | Có | Kiểu chuyển stage |
| `stages[].transitionCondition` | String | Không | When rule cho CONDITIONAL transition |
| `stages[].processes` | Array\<Process\> | Có | Danh sách processes trong stage |
| `stages[].processes[].id` | String | Có | ID process |
| `stages[].processes[].name` | String | Có | Tên process |
| `stages[].processes[].flowRule` | String | Không | Reference đến Flow rule |
| `stages[].processes[].executionMode` | ENUM(`SEQUENTIAL`, `PARALLEL`) | Có | Chế độ thực thi |
| `stages[].processes[].steps` | Array\<Step\> | Có | Danh sách steps |
| `stages[].processes[].steps[].id` | String | Có | ID step |
| `stages[].processes[].steps[].name` | String | Có | Tên step |
| `stages[].processes[].steps[].type` | ENUM(`COLLECT_INFO`, `APPROVAL`, `AUTOMATION`, `SEND_NOTIFICATION`, `SUB_PROCESS`, `CUSTOM`) | Có | Loại step |
| `stages[].processes[].steps[].flowActionRule` | String | Không | Reference đến FlowAction |
| `stages[].processes[].steps[].assignTo` | Object | Không | Routing configuration |
| `stages[].processes[].steps[].assignTo.type` | ENUM(`WORKLIST`, `WORKBASKET`, `SKILL_BASED`, `ROUND_ROBIN`, `LEAST_BUSY`) | Có | Kiểu routing |
| `stages[].processes[].steps[].assignTo.target` | String | Có | Operator ID hoặc Workbasket name |
| `stages[].processes[].steps[].sla` | Object | Không | SLA cho step |
| `stages[].processes[].steps[].sla.goalMinutes` | Integer | Không | Mục tiêu (phút) |
| `stages[].processes[].steps[].sla.deadlineMinutes` | Integer | Không | Hạn chót (phút) |
| `stages[].processes[].steps[].sla.passedDeadlineMinutes` | Integer | Không | Quá hạn (phút) |
| `stages[].processes[].steps[].sla.escalationAction` | String | Không | Action khi escalate |
| `stages[].processes[].steps[].viewHarness` | String | Không | Harness hiển thị cho step |
| `startingProcess` | String | Có | Process ID khởi đầu |
| `defaultSLA` | Object | Không | SLA mặc định cho toàn case |
| `defaultSLA.goalMinutes` | Integer | Không | Mục tiêu tổng |
| `defaultSLA.deadlineMinutes` | Integer | Không | Hạn chót tổng |
| `urgencyInitial` | Integer | Có | Urgency ban đầu (1-100) |
| `urgencyIncrement` | Object | Không | Tăng urgency theo thời gian |
| `allowCoverCase` | Boolean | Có | Cho phép tạo parent case (Cover) |
| `allowSubCase` | Boolean | Có | Cho phép tạo sub-case |
| `subCaseTypes` | Array\<String\> | Không | Danh sách case types cho phép làm sub-case |
| `dataModel` | Array\<PropertyDef\> | Không | Danh sách properties riêng của case type |
| `views` | Array\<ViewDef\> | Không | Danh sách views/harnesses |
| `correspondences` | Array\<String\> | Không | Email templates liên kết |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Workflow** — Visual designer cho Stages/Processes/Steps (giao diện chính)
- Tab 2: **Data Model** — Quản lý properties của case
- Tab 3: **Views** — Quản lý UI forms
- Tab 4: **Settings** — SLA, Urgency, Security, General config

**Layout Chi Tiết:**

**Tab Workflow (Giao diện chính — Life Cycle Designer):**
- **Canvas area** chiếm toàn bộ chiều rộng, cuộn ngang
- **Stages** hiển thị dạng cột Kanban ngang, mỗi stage là một card lớn:
  - Header: Tên stage, icon loại transition (Auto ⚡ / Manual 👤 / Conditional ❓), menu context (⋮)
  - Body: Danh sách Processes xếp dọc
- **Processes** trong mỗi stage:
  - Header: Tên process, badge execution mode (Sequential / Parallel)
  - Body: Danh sách Steps xếp dọc
- **Steps** trong mỗi process:
  - Card nhỏ với icon loại step (📝 Collect Info, ✅ Approval, ⚙️ Automation, 📧 Notification)
  - Tên step, badge SLA (nếu có)
- Nút "+ Add Stage" ở cuối cùng bên phải
- Nút "+ Add Process" ở cuối mỗi stage
- Nút "+ Add Step" ở cuối mỗi process
- **Context Panel (Right Drawer):** Khi click vào Stage/Process/Step, panel bên phải trượt ra hiển thị:
  - Cho Stage: Name, Transition Type, Transition Condition (When rule picker)
  - Cho Process: Name, Flow Rule (RuleReference), Execution Mode
  - Cho Step: Name, Type, FlowAction (RuleReference), Routing config, SLA config, View Harness (RuleReference)

**Tab Data Model:**
- Bảng properties: Field Name, Type, Mode, Required, Description
- Nút "+ Add Field" mở modal Property Creator
- Hỗ trợ import properties từ class khác
- Filter theo type, search by name

**Tab Views:**
- Danh sách views/harnesses dạng card grid
- Mỗi card: Tên view, loại (Create/Perform/Review/Confirm), thumbnail preview
- Nút "+ Create View" mở Section Designer
- Drag-drop fields vào form layout

**Tab Settings:**
- Section "General": `idPrefix` (Text), `description` (TextArea), `urgencyInitial` (Slider 1-100)
- Section "SLA": `defaultSLA.goalMinutes` (Number), `defaultSLA.deadlineMinutes` (Number), urgency increment config
- Section "Sub-Cases": `allowCoverCase` (Toggle), `allowSubCase` (Toggle), `subCaseTypes` (Multi-select RuleReference)
- Section "Correspondences": Multi-select email template references

**Validation Rules:**
- Phải có ít nhất 1 stage
- Mỗi stage phải có ít nhất 1 process
- `startingProcess` phải reference một process ID tồn tại trong stages
- `idPrefix` phải unique trong tenant
- `caseClass` phải thuộc nhóm Work-
- SLA `deadlineMinutes` > `goalMinutes` (nếu cả hai được set)

---

### Yêu Cầu G5: Rule-Obj-Flow — Flow (BPMN)

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa luồng xử lý BPMN — sơ đồ các Shape (Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait) và Connector giữa chúng. Flow là trái tim của Workflow Engine.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `flowType` | ENUM(`SCREEN_FLOW`, `CASE_FLOW`, `UTILITY_FLOW`) | Có | Loại flow |
| `description` | String | Không | Mô tả flow |
| `shapes` | Array\<Shape\> | Có | Danh sách shapes trên canvas |
| `shapes[].id` | String | Có | ID duy nhất của shape |
| `shapes[].type` | ENUM(`START`, `END`, `ASSIGNMENT`, `DECISION`, `FORK`, `JOIN`, `SUB_PROCESS`, `UTILITY`, `NOTIFY`, `WAIT`, `SPIN_WAIT`, `INTEGRATOR`, `ROUTER`, `SWIMLANE`) | Có | Loại shape |
| `shapes[].name` | String | Có | Tên hiển thị |
| `shapes[].x` | Integer | Có | Tọa độ X trên canvas |
| `shapes[].y` | Integer | Có | Tọa độ Y trên canvas |
| `shapes[].width` | Integer | Không | Chiều rộng (default 120) |
| `shapes[].height` | Integer | Không | Chiều cao (default 60) |
| `shapes[].config` | Object | Không | Cấu hình riêng theo type |
| `shapes[].config.flowActionRule` | String | Không | FlowAction (cho ASSIGNMENT) |
| `shapes[].config.whenRule` | String | Không | When Rule (cho DECISION) |
| `shapes[].config.activityRule` | String | Không | Activity (cho UTILITY) |
| `shapes[].config.subFlowRule` | String | Không | Sub-flow (cho SUB_PROCESS) |
| `shapes[].config.correspondenceRule` | String | Không | Correspondence (cho NOTIFY) |
| `shapes[].config.connectorRule` | String | Không | Connector (cho INTEGRATOR) |
| `shapes[].config.routerType` | ENUM(`WORKLIST`, `WORKBASKET`, `SKILL_BASED`) | Không | Loại router (cho ROUTER) |
| `shapes[].config.waitCondition` | String | Không | Điều kiện chờ (cho WAIT) |
| `shapes[].config.spinInterval` | Integer | Không | Interval giây (cho SPIN_WAIT) |
| `connectors` | Array\<Connector\> | Có | Danh sách kết nối giữa shapes |
| `connectors[].id` | String | Có | ID connector |
| `connectors[].fromShapeId` | String | Có | Shape nguồn |
| `connectors[].toShapeId` | String | Có | Shape đích |
| `connectors[].label` | String | Không | Nhãn (VD: "Approved", "Rejected") |
| `connectors[].condition` | String | Không | Điều kiện (cho Decision branches) |
| `connectors[].isDefault` | Boolean | Không | Nhánh mặc định |
| `swimlanes` | Array\<Swimlane\> | Không | Swimlanes cho phân vai |
| `swimlanes[].id` | String | Có | ID swimlane |
| `swimlanes[].name` | String | Có | Tên (VD: "Manager", "System") |
| `swimlanes[].role` | String | Không | Role gắn với swimlane |
| `parameters` | Array\<FlowParam\> | Không | Tham số đầu vào/ra của flow |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].direction` | ENUM(`IN`, `OUT`, `IN_OUT`) | Có | Hướng |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Diagram** — BPMN Canvas (giao diện chính)
- Tab 2: **Parameters** — Tham số flow
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test Cases** — Test flow execution

**Layout Chi Tiết:**

**Tab Diagram (BPMN Canvas — giao diện chính):**
- **Toolbar** phía trên canvas:
  - Shape palette: Start (⬤), End (◉), Assignment (📋), Decision (◇), Fork (⫿), Join (⫿), SubProcess (▣), Utility (⚙️), Notify (📧), Wait (⏳), Integrator (🔌), Router (🔀)
  - Zoom controls: Zoom In, Zoom Out, Fit to Screen
  - Undo/Redo buttons
  - Auto-layout button
  - Swimlane toggle
- **Canvas area** chiếm phần lớn màn hình:
  - Drag-drop shapes từ toolbar vào canvas
  - Kéo connector từ output port của shape này đến input port của shape khác
  - Double-click shape mở config panel
  - Swimlanes hiển thị dạng horizontal bands (nếu bật)
  - Grid snap, alignment guides
  - Mini-map ở góc dưới phải
- **Properties Panel (Right Drawer):** Khi select shape:
  - Cho ASSIGNMENT: Name, FlowAction (RuleReference), Routing config
  - Cho DECISION: Name, When Rule (RuleReference), danh sách branches
  - Cho UTILITY: Name, Activity (RuleReference)
  - Cho SUB_PROCESS: Name, Sub-flow (RuleReference), parameter mapping
  - Cho NOTIFY: Name, Correspondence (RuleReference), recipients
  - Cho INTEGRATOR: Name, Connector (RuleReference)
  - Cho ROUTER: Name, Router Type, target config
  - Cho WAIT: Name, Wait Condition (expression editor)
- **Connector Editor:** Click connector → hiển thị label editor, condition editor (cho Decision branches)

**Tab Parameters:**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Default Value
- Nút "+ Add Parameter"

**Tab Pages & Classes:**
- Bảng: Page Name, Class, Mode (Read Only / Read Write)
- Hiển thị data context available trong flow

**Tab Test Cases:**
- Form nhập tham số test
- Nút "Run Flow" — simulate flow execution
- Hiển thị execution path (highlight shapes đã đi qua)
- Log panel hiển thị từng step execution

**Validation Rules:**
- Phải có đúng 1 shape START và ít nhất 1 shape END
- Mọi shape phải reachable từ START
- Mọi path phải dẫn đến END (không có dead-end)
- DECISION shape phải có ít nhất 2 connectors ra (branches)
- FORK phải có matching JOIN
- Connector không được tạo cycle vô hạn (trừ khi có WAIT/condition)

---

### Yêu Cầu G6: Rule-Obj-FlowAction — Flow Action

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa hành động mà người dùng thực hiện tại một Assignment shape trong Flow. FlowAction gắn kết UI form (Harness/Section) với logic xử lý (pre/post processing).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `actionType` | ENUM(`LOCAL`, `FLOW`, `CONNECTOR`) | Có | Loại action |
| `description` | String | Không | Mô tả |
| `harness` | String | Không | Harness rule hiển thị form (RuleReference) |
| `preProcessing` | Array\<ProcessingStep\> | Không | Các bước xử lý trước khi hiển thị form |
| `preProcessing[].type` | ENUM(`DATA_TRANSFORM`, `ACTIVITY`, `SET_PROPERTY`) | Có | Loại processing |
| `preProcessing[].ruleName` | String | Có | Tên rule thực thi |
| `postProcessing` | Array\<ProcessingStep\> | Không | Các bước xử lý sau khi submit form |
| `postProcessing[].type` | ENUM(`DATA_TRANSFORM`, `ACTIVITY`, `SET_PROPERTY`, `VALIDATE`) | Có | Loại processing |
| `postProcessing[].ruleName` | String | Có | Tên rule thực thi |
| `validateRule` | String | Không | Validate rule chạy trước khi submit |
| `refreshConditions` | Array\<RefreshCondition\> | Không | Điều kiện refresh form |
| `refreshConditions[].property` | String | Có | Property trigger refresh |
| `refreshConditions[].whenRule` | String | Không | When rule kiểm tra |
| `connectorButtons` | Array\<ConnectorButton\> | Có | Danh sách nút action |
| `connectorButtons[].label` | String | Có | Nhãn nút (VD: "Submit", "Approve", "Reject") |
| `connectorButtons[].connectorName` | String | Có | Tên connector trong Flow |
| `connectorButtons[].style` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Có | Style nút |
| `connectorButtons[].confirmMessage` | String | Không | Thông báo xác nhận trước khi thực thi |
| `connectorButtons[].postAction` | Array\<ProcessingStep\> | Không | Processing riêng cho nút này |
| `enableSaveForLater` | Boolean | Có | Cho phép lưu nháp |
| `enableAttachments` | Boolean | Có | Cho phép đính kèm file |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **General** — Action type, harness, description
- Tab 2: **Pre/Post Processing** — Logic trước/sau form
- Tab 3: **Connector Buttons** — Cấu hình nút action
- Tab 4: **Refresh** — Điều kiện refresh form
- Tab 5: **Options** — Save for later, attachments, validation

**Layout Chi Tiết:**

**Tab General:**
- Section "Action Identity": `actionType` (Radio), `description` (TextArea)
- Section "Form": `harness` (RuleReference picker — filter Harness rules)
- Preview link mở Harness Designer trong tab mới

**Tab Pre/Post Processing:**
- Split layout: Bên trái "Pre-Processing", bên phải "Post-Processing"
- Mỗi bên là bảng ordered: Step #, Type (Dropdown), Rule Name (RuleReference)
- Nút "+ Add Step" cho mỗi bên
- Drag-drop reorder
- `validateRule` (RuleReference) ở cuối Post-Processing section

**Tab Connector Buttons:**
- Bảng: Label, Connector Name, Style (Dropdown với color preview), Confirm Message
- Nút "+ Add Button"
- Preview panel bên phải hiển thị mock-up button bar
- Mỗi button có expandable section cho `postAction` steps

**Tab Refresh:**
- Bảng: Property (PropertyPicker), When Rule (RuleReference), Action (Dropdown: Refresh Section / Refresh Page / Run Data Transform)
- Nút "+ Add Refresh Condition"

**Tab Options:**
- `enableSaveForLater` (Toggle)
- `enableAttachments` (Toggle)
- Section "Validation": `validateRule` (RuleReference picker)

**Validation Rules:**
- Phải có ít nhất 1 connector button
- `harness` phải reference Harness rule tồn tại
- `connectorButtons[].connectorName` phải match với connector names trong Flow cha
- Pre/Post processing rule references phải tồn tại

---

### Yêu Cầu G7: Rule-Obj-Activity — Activity

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Workflow
**Mục đích:** Định nghĩa chuỗi xử lý tuần tự (sequential steps) gọi các method nội bộ. Activity là cơ chế scripting chính — tương đương stored procedure nhưng chạy trong JVM. Dùng cho logic phức tạp không thể biểu diễn bằng Data Transform hay Decision.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả activity |
| `steps` | Array\<ActivityStep\> | Có | Danh sách steps tuần tự |
| `steps[].stepNumber` | Integer | Có | Số thứ tự step |
| `steps[].method` | String | Có | Tên method (VD: `Property-Set`, `Obj-Save`, `Obj-Open`, `Connect-REST`, `Page-New`, `Page-Remove`, `Call-Activity`, `RDB-Open`, `RDB-Save`, `RDB-List`) |
| `steps[].methodPage` | String | Không | Page context cho method |
| `steps[].parameters` | Map\<String, String\> | Không | Tham số method (key-value) |
| `steps[].whenCondition` | String | Không | Điều kiện thực thi step (When expression) |
| `steps[].loopType` | ENUM(`NONE`, `PAGE_LIST`, `PAGE_GROUP`, `COUNT`, `WHILE`) | Không | Loại vòng lặp |
| `steps[].loopPage` | String | Không | Page để iterate (cho PAGE_LIST/PAGE_GROUP) |
| `steps[].loopCount` | Integer | Không | Số lần lặp (cho COUNT) |
| `steps[].loopCondition` | String | Không | Điều kiện lặp (cho WHILE) |
| `steps[].continueOnError` | Boolean | Có | Tiếp tục khi lỗi |
| `steps[].label` | String | Không | Nhãn mô tả step |
| `parameters` | Array\<ActivityParam\> | Không | Tham số đầu vào/ra |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].direction` | ENUM(`IN`, `OUT`, `IN_OUT`) | Có | Hướng |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `pagesAndClasses` | Array\<PageClassDef\> | Không | Pages và Classes dùng trong activity |
| `pagesAndClasses[].pageName` | String | Có | Tên page |
| `pagesAndClasses[].className` | String | Có | Class của page |
| `pagesAndClasses[].mode` | ENUM(`READ_ONLY`, `READ_WRITE`) | Có | Chế độ truy cập |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Steps** — Bảng steps chính (giao diện chính)
- Tab 2: **Parameters** — Tham số đầu vào/ra
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test Cases** — Test activity

**Layout Chi Tiết:**

**Tab Steps (giao diện chính):**
- Bảng lớn chiếm toàn bộ chiều rộng, mỗi row là một step:
  - Cột 1: Step # (auto-increment)
  - Cột 2: Label (Text input)
  - Cột 3: Method (Dropdown với autocomplete — danh sách ~50 built-in methods)
  - Cột 4: Method Page (PropertyPicker — page reference)
  - Cột 5: When (Expression editor inline — click mở full editor)
  - Cột 6: Loop (Dropdown: None/PageList/PageGroup/Count/While)
  - Cột 7: Continue on Error (Checkbox)
- Khi select row, panel bên dưới mở rộng hiển thị:
  - **Parameters panel**: Bảng key-value cho method parameters (dynamic theo method đã chọn)
  - **Loop config**: Loop Page / Loop Count / Loop Condition (hiện theo loại loop)
- Nút "+ Add Step" ở cuối bảng
- Drag-drop reorder steps
- Nút Delete cho mỗi row
- Toolbar: Insert Step Above, Insert Step Below, Copy Step, Paste Step

**Tab Parameters:**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Required, Default Value
- Nút "+ Add Parameter"

**Tab Pages & Classes:**
- Bảng: Page Name, Class (RuleReference), Mode (Read Only / Read Write)
- Nút "+ Add Page"

**Tab Test Cases:**
- Form nhập parameter values
- Nút "Run Activity"
- Execution log panel: hiển thị từng step đã chạy, kết quả, thời gian
- Clipboard viewer: hiển thị trạng thái data sau khi chạy

**Validation Rules:**
- Phải có ít nhất 1 step
- `method` phải là method hợp lệ trong danh sách built-in methods
- `loopPage` bắt buộc khi `loopType` ∈ {PAGE_LIST, PAGE_GROUP}
- `loopCount` bắt buộc khi `loopType` = COUNT
- `loopCondition` bắt buộc khi `loopType` = WHILE
- Pages referenced trong steps phải được khai báo trong `pagesAndClasses`

---

### Nhóm 3: Decision & Logic

---

### Yêu Cầu G8: Rule-Declare-DecisionTable — Bảng Quyết Định

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa bảng quyết định với các hàng điều kiện và cột kết quả. Hỗ trợ 3 chiến lược đánh giá: FIRST_HIT (trả về kết quả đầu tiên khớp), ALL_HITS (trả về tất cả kết quả khớp), WEIGHTED (tính điểm trọng số).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `evaluationStrategy` | ENUM(`FIRST_HIT`, `ALL_HITS`, `WEIGHTED`) | Có | Chiến lược đánh giá |
| `conditionColumns` | Array\<ConditionCol\> | Có | Danh sách cột điều kiện |
| `conditionColumns[].id` | String | Có | ID cột |
| `conditionColumns[].property` | String | Có | Property reference (VD: `.Age`, `.Income`) |
| `conditionColumns[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `NOT_IN`, `CONTAINS`, `STARTS_WITH`, `ENDS_WITH`, `IS_BLANK`, `IS_NOT_BLANK`) | Có | Toán tử so sánh |
| `conditionColumns[].label` | String | Không | Nhãn hiển thị |
| `resultColumns` | Array\<ResultCol\> | Có | Danh sách cột kết quả |
| `resultColumns[].id` | String | Có | ID cột |
| `resultColumns[].property` | String | Có | Property nhận kết quả |
| `resultColumns[].dataType` | String | Có | Kiểu dữ liệu kết quả |
| `resultColumns[].label` | String | Không | Nhãn hiển thị |
| `rows` | Array\<Row\> | Có | Danh sách hàng |
| `rows[].id` | String | Có | ID hàng |
| `rows[].order` | Integer | Có | Thứ tự đánh giá |
| `rows[].conditions` | Map\<String, Object\> | Có | Giá trị điều kiện (key = conditionColumn.id) |
| `rows[].results` | Map\<String, Object\> | Có | Giá trị kết quả (key = resultColumn.id) |
| `rows[].weight` | Decimal | Không | Trọng số (cho WEIGHTED strategy) |
| `rows[].enabled` | Boolean | Có | Bật/tắt hàng |
| `otherwiseRow` | Object | Không | Hàng mặc định (otherwise/else) |
| `otherwiseRow.results` | Map\<String, Object\> | Có | Kết quả mặc định |
| `allowMultipleResults` | Boolean | Có | Cho phép nhiều kết quả (ALL_HITS) |
| `returnType` | ENUM(`SINGLE_VALUE`, `PAGE`, `PAGE_LIST`) | Có | Kiểu trả về |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Table** — Bảng quyết định (giao diện chính)
- Tab 2: **Results** — Cấu hình cột kết quả
- Tab 3: **Test** — Test bảng quyết định
- Tab 4: **Parameters** — Tham số đầu vào

**Layout Chi Tiết:**

**Tab Table (giao diện chính):**
- **Toolbar** phía trên:
  - `evaluationStrategy` (Dropdown: First Hit / All Hits / Weighted)
  - Nút "+ Add Condition Column", "+ Add Result Column", "+ Add Row"
  - Nút "Add Otherwise Row"
  - Toggle "Show disabled rows"
- **Bảng spreadsheet-style** chiếm toàn bộ:
  - Header row: Condition columns (nền xanh nhạt) | Result columns (nền vàng nhạt) | Weight (nếu WEIGHTED) | Enabled
  - Mỗi condition column header: Property (PropertyPicker), Operator (Dropdown)
  - Mỗi result column header: Property (PropertyPicker), Data Type
  - Data rows: Inline editable cells — giá trị điều kiện và kết quả
  - Otherwise row: Nền xám, chỉ có result cells
  - Row context menu: Insert Above, Insert Below, Duplicate, Delete, Enable/Disable
- Hỗ trợ copy-paste từ Excel/Google Sheets
- Drag-drop reorder rows
- Column resize

**Tab Results:**
- Bảng cấu hình result columns chi tiết: Property, Data Type, Default Value, Label
- `returnType` (Radio: Single Value / Page / Page List)
- `allowMultipleResults` (Toggle)

**Tab Test:**
- Form nhập giá trị cho mỗi condition column
- Nút "Evaluate" — chạy decision table
- Panel kết quả: hiển thị row(s) matched, result values
- Highlight hàng matched trong bảng

**Tab Parameters:**
- Bảng tham số đầu vào: Name, Data Type, Required, Default Value

**Validation Rules:**
- Phải có ít nhất 1 condition column và 1 result column
- Phải có ít nhất 1 row
- Condition values phải compatible với operator (VD: BETWEEN cần 2 giá trị)
- WEIGHTED strategy yêu cầu mỗi row có `weight` > 0
- Property references phải tồn tại trong class context

---

### Yêu Cầu G9: Rule-Declare-DecisionTree — Cây Quyết Định

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa cây quyết định với các nhánh điều kiện lồng nhau. Phù hợp cho logic phân nhánh phức tạp hơn Decision Table — mỗi nhánh có thể dẫn đến nhánh con hoặc kết quả cuối.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootNode` | TreeNode | Có | Node gốc của cây |
| `rootNode.id` | String | Có | ID node |
| `rootNode.property` | String | Có | Property đánh giá |
| `rootNode.branches` | Array\<Branch\> | Có | Danh sách nhánh |
| `branches[].id` | String | Có | ID nhánh |
| `branches[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `IS_BLANK`, `IS_NOT_BLANK`, `IS_TRUE`, `IS_FALSE`, `OTHERWISE`) | Có | Toán tử |
| `branches[].value` | Object | Không | Giá trị so sánh |
| `branches[].resultType` | ENUM(`RETURN_VALUE`, `SUB_TREE`) | Có | Loại kết quả: trả về giá trị hoặc tiếp tục cây con |
| `branches[].returnValue` | Object | Không | Giá trị trả về (khi RETURN_VALUE) |
| `branches[].subTree` | TreeNode | Không | Cây con (khi SUB_TREE) |
| `resultProperty` | String | Có | Property nhận kết quả cuối cùng |
| `resultDataType` | String | Có | Kiểu dữ liệu kết quả |
| `allowMultipleResults` | Boolean | Có | Cho phép nhiều kết quả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tree** — TreeView designer (giao diện chính)
- Tab 2: **Results** — Cấu hình kết quả
- Tab 3: **Test** — Test cây quyết định

**Layout Chi Tiết:**

**Tab Tree (giao diện chính):**
- **TreeView component** chiếm toàn bộ chiều rộng:
  - Root node hiển thị property đánh giá đầu tiên
  - Mỗi node hiển thị: Property name, icon expand/collapse
  - Mỗi branch hiển thị: Operator + Value → Result hoặc Sub-tree
  - Branches dạng indented list dưới mỗi node
  - Kết quả cuối (leaf) hiển thị với icon ✅ và giá trị trả về
  - OTHERWISE branch hiển thị cuối cùng với nền xám
- **Context menu** khi right-click node/branch:
  - Add Branch, Add Sub-tree, Edit, Delete, Move Up, Move Down
- **Properties Panel (Right Drawer)** khi select node:
  - Property (PropertyPicker)
  - Danh sách branches: Operator (Dropdown), Value (Dynamic input), Result Type (Radio)
  - Nếu RETURN_VALUE: Value input
  - Nếu SUB_TREE: Nested property picker
- Nút "+ Add Branch" ở cuối mỗi node
- Visual connector lines giữa nodes

**Tab Results:**
- `resultProperty` (PropertyPicker)
- `resultDataType` (Dropdown)
- `allowMultipleResults` (Toggle)

**Tab Test:**
- Form nhập giá trị cho properties xuất hiện trong cây
- Nút "Evaluate"
- Highlight path đã đi qua trong tree (nền xanh)
- Hiển thị kết quả cuối cùng

**Validation Rules:**
- Root node phải có ít nhất 1 branch
- Mỗi node phải có ít nhất 1 branch (không có dead-end)
- Nên có OTHERWISE branch ở mỗi level (warning nếu thiếu)
- `resultProperty` phải tồn tại
- Không cho phép cây sâu quá 10 levels (performance warning)

---

### Yêu Cầu G10: Rule-Obj-When — When Rule

**Rule Type:** `Rule-Obj-When`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa quy tắc Boolean — trả về true/false dựa trên biểu thức logic. When Rule được dùng rộng rãi trong Flow (Decision shapes), Visibility conditions, Validation, và Declare Expressions.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `expressionType` | ENUM(`SIMPLE`, `ADVANCED`) | Có | Loại biểu thức |
| `simpleConditions` | Array\<SimpleCondition\> | Không | Điều kiện đơn giản (cho SIMPLE mode) |
| `simpleConditions[].property` | String | Có | Property reference |
| `simpleConditions[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `IS_BLANK`, `IS_NOT_BLANK`, `IS_TRUE`, `IS_FALSE`, `CONTAINS`, `STARTS_WITH`, `ENDS_WITH`, `IN`) | Có | Toán tử |
| `simpleConditions[].value` | String | Không | Giá trị so sánh (literal hoặc property ref) |
| `simpleConditions[].valueType` | ENUM(`LITERAL`, `PROPERTY`, `PARAM`) | Có | Loại giá trị |
| `logicString` | String | Không | Logic kết hợp (VD: `(A AND B) OR C`) |
| `advancedExpression` | String | Không | Biểu thức nâng cao (cho ADVANCED mode) — Spring Expression Language (SpEL) |
| `parameters` | Array\<WhenParam\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Condition** — Builder điều kiện (giao diện chính)
- Tab 2: **Parameters** — Tham số
- Tab 3: **Test** — Test when rule

**Layout Chi Tiết:**

**Tab Condition (giao diện chính):**
- **Mode toggle** phía trên: Simple | Advanced
- **Simple Mode:**
  - Bảng conditions: mỗi row là một condition (A, B, C...)
    - Cột 1: Label (auto: A, B, C...)
    - Cột 2: Property (PropertyPicker)
    - Cột 3: Operator (Dropdown)
    - Cột 4: Value (Dynamic input — Text/Number/PropertyPicker/Dropdown tùy operator)
    - Cột 5: Value Type (Radio: Literal / Property / Parameter)
  - Nút "+ Add Condition"
  - **Logic String builder** bên dưới: Text input với autocomplete cho A, B, C, AND, OR, NOT, (, )
  - Preview: Hiển thị logic string dạng human-readable (VD: "Age > 18 AND Income >= 10000000")
- **Advanced Mode:**
  - **CodeEditor** (Monaco Editor) cho SpEL expression
  - Syntax highlighting cho SpEL
  - Autocomplete cho property names và built-in functions
  - Validation real-time (highlight lỗi cú pháp)

**Tab Parameters:**
- Bảng: Name, Data Type, Default Value

**Tab Test:**
- Form nhập giá trị cho properties và parameters
- Nút "Evaluate"
- Kết quả: TRUE ✅ hoặc FALSE ❌ (lớn, rõ ràng)
- Hiển thị chi tiết: mỗi condition A, B, C... đánh giá true/false

**Validation Rules:**
- SIMPLE mode: phải có ít nhất 1 condition
- SIMPLE mode: `logicString` phải reference đúng labels (A, B, C...) đã định nghĩa
- ADVANCED mode: `advancedExpression` phải là SpEL hợp lệ
- Property references phải tồn tại trong class context

---

### Yêu Cầu G11: Rule-Declare-Expressions — Declare Expression

**Rule Type:** `Rule-Declare-Expressions`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa biểu thức tính toán tự động — khi property nguồn thay đổi, property đích được tính lại tự động (reactive/forward-chaining). Tương đương computed property hoặc formula field.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetProperty` | String | Có | Property nhận kết quả tính toán |
| `expressionType` | ENUM(`SIMPLE`, `CUSTOM`) | Có | Loại biểu thức |
| `simpleExpression` | Object | Không | Biểu thức đơn giản |
| `simpleExpression.function` | ENUM(`SUM`, `AVERAGE`, `COUNT`, `MAX`, `MIN`, `CONCAT`, `SUBTRACT`, `MULTIPLY`, `DIVIDE`) | Có | Hàm tính toán |
| `simpleExpression.sourceProperties` | Array\<String\> | Có | Danh sách properties nguồn |
| `customExpression` | String | Không | Biểu thức tùy chỉnh (SpEL) |
| `changeTracking` | ENUM(`WHENEVER_USED`, `WHENEVER_CHANGED`) | Có | Thời điểm tính lại |
| `precedence` | Integer | Không | Thứ tự ưu tiên khi nhiều expressions cùng target |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Expression** — Cấu hình biểu thức (giao diện chính)
- Tab 2: **Test** — Test expression

**Layout Chi Tiết:**

**Tab Expression (giao diện chính):**
- Section "Target": `targetProperty` (PropertyPicker)
- Section "Expression Type": Toggle Simple | Custom
- **Simple Mode:**
  - `simpleExpression.function` (Dropdown với icon: Σ SUM, x̄ AVERAGE, # COUNT, ↑ MAX, ↓ MIN, ⊕ CONCAT...)
  - `simpleExpression.sourceProperties` (Multi-select PropertyPicker)
  - Preview: Hiển thị formula dạng readable (VD: "TotalIncome = SUM(Salary, Bonus, Allowance)")
- **Custom Mode:**
  - CodeEditor (Monaco) cho SpEL expression
  - Autocomplete cho property names
- Section "Change Tracking": `changeTracking` (Radio: Whenever Used / Whenever Changed)
- Section "Precedence": `precedence` (Number input)

**Tab Test:**
- Form nhập giá trị cho source properties
- Nút "Calculate"
- Hiển thị kết quả target property

**Validation Rules:**
- `targetProperty` phải tồn tại và không phải read-only
- SIMPLE mode: `sourceProperties` phải có ít nhất 1 property
- SIMPLE mode: function phải compatible với data types (VD: SUM chỉ cho numeric)
- CUSTOM mode: SpEL expression phải hợp lệ
- Không cho phép circular dependency (A depends on B depends on A)

---

### Yêu Cầu G12: Rule-Obj-MapValue — Map Value

**Rule Type:** `Rule-Obj-MapValue`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa bảng ánh xạ giá trị đơn giản (lookup table). Dùng cho mapping 1-1 giữa giá trị đầu vào và đầu ra — đơn giản hơn Decision Table, phù hợp cho code tables, status mapping, category mapping.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `keyProperty` | String | Có | Property đầu vào (key) |
| `valueProperty` | String | Có | Property đầu ra (value) |
| `keyDataType` | String | Có | Kiểu dữ liệu key |
| `valueDataType` | String | Có | Kiểu dữ liệu value |
| `entries` | Array\<MapEntry\> | Có | Danh sách entries |
| `entries[].key` | String | Có | Giá trị key |
| `entries[].value` | String | Có | Giá trị value |
| `entries[].label` | String | Không | Nhãn hiển thị |
| `defaultValue` | String | Không | Giá trị mặc định khi không tìm thấy key |
| `caseSensitive` | Boolean | Có | So sánh key có phân biệt hoa/thường |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Mapping** — Bảng ánh xạ (giao diện chính)
- Tab 2: **Test** — Test mapping

**Layout Chi Tiết:**

**Tab Mapping (giao diện chính):**
- Section "Configuration": `keyProperty` (PropertyPicker), `valueProperty` (PropertyPicker), `caseSensitive` (Toggle), `defaultValue` (Text input)
- **Bảng mapping** spreadsheet-style:
  - Header: Key | Value | Label
  - Inline editable cells
  - Nút "+ Add Entry"
  - Nút "Import from CSV" — upload CSV file
  - Nút "Export to CSV"
  - Drag-drop reorder
  - Bulk delete (checkbox + Delete selected)
- Search/filter bar phía trên bảng

**Tab Test:**
- Input: Key value (Text input)
- Nút "Lookup"
- Output: Matched value, hoặc default value (với indicator)

**Validation Rules:**
- Phải có ít nhất 1 entry
- Key values phải unique (không trùng lặp)
- Key/Value data types phải consistent

---

### Nhóm 4: Data Transformation

---

### Yêu Cầu G13: Rule-Obj-DataTransform — Data Transform

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa quy tắc biến đổi dữ liệu giữa các Page trên Clipboard. Data Transform là cách chính để set/copy/map dữ liệu — thay thế Activity cho các thao tác data đơn giản. Hỗ trợ set values, copy properties, iterate page lists, call other data transforms.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetPage` | String | Không | Page đích (mặc định = primary page) |
| `sourcePage` | String | Không | Page nguồn |
| `actions` | Array\<TransformAction\> | Có | Danh sách actions |
| `actions[].order` | Integer | Có | Thứ tự thực thi |
| `actions[].type` | ENUM(`SET`, `APPEND`, `REMOVE`, `UPDATE_PAGE`, `APPEND_AND_MAP`, `FOR_EACH`, `APPLY_DATA_TRANSFORM`, `WHEN`, `SET_DEFAULT`, `REMOVE_ALL`) | Có | Loại action |
| `actions[].target` | String | Có | Property đích |
| `actions[].sourceType` | ENUM(`LITERAL`, `PROPERTY`, `EXPRESSION`, `DATA_PAGE`, `PARAM`) | Không | Loại nguồn giá trị |
| `actions[].sourceValue` | String | Không | Giá trị nguồn |
| `actions[].whenCondition` | String | Không | Điều kiện thực thi (When rule reference) |
| `actions[].relation` | ENUM(`SET_TO`, `EQUAL_TO`, `COPY_FROM`, `DEFAULT_TO`) | Không | Quan hệ set |
| `actions[].nestedActions` | Array\<TransformAction\> | Không | Actions lồng (cho FOR_EACH, WHEN) |
| `actions[].iterateOver` | String | Không | PageList để iterate (cho FOR_EACH) |
| `actions[].dataTransformRef` | String | Không | Reference đến Data Transform khác (cho APPLY_DATA_TRANSFORM) |
| `parameters` | Array\<DTParam\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `pagesAndClasses` | Array\<PageClassDef\> | Không | Pages và Classes context |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Actions** — Bảng actions (giao diện chính)
- Tab 2: **Parameters** — Tham số
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test** — Test data transform

**Layout Chi Tiết:**

**Tab Actions (giao diện chính):**
- **Toolbar**: Target Page (PropertyPicker), Source Page (PropertyPicker)
- **Bảng actions** dạng tree-table (hỗ trợ nesting cho FOR_EACH, WHEN):
  - Cột 1: # (order, auto)
  - Cột 2: Action Type (Dropdown với icon: ✏️ Set, ➕ Append, ❌ Remove, 🔄 For Each, 📋 Apply DT, ❓ When)
  - Cột 3: Target (PropertyPicker — autocomplete từ target page class)
  - Cột 4: Relation (Dropdown: Set To / Equal To / Copy From / Default To)
  - Cột 5: Source (Dynamic: Text input cho LITERAL, PropertyPicker cho PROPERTY, CodeEditor cho EXPRESSION, RuleReference cho DATA_PAGE)
  - Cột 6: When (RuleReference picker — optional condition)
- Nested actions (FOR_EACH, WHEN) hiển thị indented dưới parent row
- Nút "+ Add Action" ở cuối
- Nút "Add For Each", "Add When Block" cho nested structures
- Drag-drop reorder (kể cả drag vào/ra nested blocks)
- Toolbar: Insert Above, Insert Below, Indent (nest), Outdent (un-nest)

**Tab Parameters:**
- Bảng: Name, Data Type, Required, Default Value

**Tab Pages & Classes:**
- Bảng: Page Name, Class (RuleReference), Mode

**Tab Test:**
- JSON editor cho input clipboard state
- Nút "Execute"
- JSON diff viewer: Before vs After clipboard state
- Highlight changed properties

**Validation Rules:**
- Phải có ít nhất 1 action
- `target` property phải tồn tại trong target page class
- FOR_EACH `iterateOver` phải reference PageList property
- APPLY_DATA_TRANSFORM `dataTransformRef` phải tồn tại
- Không cho phép circular references giữa Data Transforms

---

### Yêu Cầu G14: Rule-Declare-Trigger — Declare Trigger

**Rule Type:** `Rule-Declare-Trigger`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa trigger tự động khi một sự kiện xảy ra trên Case/Data object. Trigger gọi Activity hoặc Data Transform khi case được tạo, lưu, hoặc thay đổi trạng thái.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `triggerEvent` | ENUM(`ON_CREATE`, `ON_SAVE`, `ON_STATUS_CHANGE`, `ON_PROPERTY_CHANGE`, `ON_DELETE`) | Có | Sự kiện kích hoạt |
| `targetClass` | String | Có | Class áp dụng trigger |
| `actionType` | ENUM(`ACTIVITY`, `DATA_TRANSFORM`) | Có | Loại action thực thi |
| `actionRule` | String | Có | Tên rule thực thi |
| `condition` | String | Không | When rule điều kiện (chỉ trigger khi true) |
| `monitoredProperties` | Array\<String\> | Không | Properties theo dõi (cho ON_PROPERTY_CHANGE) |
| `statusFilter` | Object | Không | Filter trạng thái (cho ON_STATUS_CHANGE) |
| `statusFilter.fromStatus` | String | Không | Trạng thái trước |
| `statusFilter.toStatus` | String | Không | Trạng thái sau |
| `executionOrder` | Integer | Không | Thứ tự thực thi khi nhiều triggers cùng event |
| `enabled` | Boolean | Có | Bật/tắt trigger |
| `async` | Boolean | Có | Thực thi bất đồng bộ (Virtual Thread) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Trigger** — Cấu hình trigger (giao diện chính)
- Tab 2: **Test** — Test trigger

**Layout Chi Tiết:**

**Tab Trigger (giao diện chính):**
- Section "Event": `triggerEvent` (Dropdown với icon cho mỗi event), `targetClass` (RuleReference picker)
- Section "Condition" (conditional — hiện khi cần):
  - Cho ON_PROPERTY_CHANGE: `monitoredProperties` (Multi-select PropertyPicker)
  - Cho ON_STATUS_CHANGE: `statusFilter.fromStatus` (Dropdown), `statusFilter.toStatus` (Dropdown)
  - `condition` (RuleReference picker — When rule)
- Section "Action": `actionType` (Radio: Activity / Data Transform), `actionRule` (RuleReference picker — filter theo type)
- Section "Options": `executionOrder` (Number), `enabled` (Toggle), `async` (Toggle với warning: "Async triggers không đảm bảo thứ tự thực thi")

**Tab Test:**
- Simulate event: chọn event type, nhập mock data
- Nút "Fire Trigger"
- Log panel hiển thị execution result

**Validation Rules:**
- `targetClass` phải tồn tại
- `actionRule` phải tồn tại và match `actionType`
- ON_PROPERTY_CHANGE phải có ít nhất 1 `monitoredProperties`
- `condition` (nếu có) phải reference When rule tồn tại

---

### Yêu Cầu G15: Rule-Declare-Onchange — Declare OnChange

**Rule Type:** `Rule-Declare-Onchange`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa hành động tự động khi giá trị property thay đổi trên UI. Khác với Trigger (server-side), OnChange chạy client-side hoặc hybrid — dùng cho refresh section, recalculate, show/hide fields.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `monitoredProperty` | String | Có | Property theo dõi thay đổi |
| `actions` | Array\<OnChangeAction\> | Có | Danh sách actions khi thay đổi |
| `actions[].type` | ENUM(`REFRESH_SECTION`, `REFRESH_PAGE`, `RUN_DATA_TRANSFORM`, `RUN_ACTIVITY`, `SET_PROPERTY`, `SHOW_HIDE`, `ENABLE_DISABLE`, `RUN_WHEN`) | Có | Loại action |
| `actions[].target` | String | Không | Target (section ID, property name, rule name) |
| `actions[].value` | String | Không | Giá trị (cho SET_PROPERTY) |
| `actions[].condition` | String | Không | When rule điều kiện |
| `executionMode` | ENUM(`CLIENT`, `SERVER`, `HYBRID`) | Có | Chế độ thực thi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **OnChange** — Cấu hình (giao diện chính)

**Layout Chi Tiết:**

**Tab OnChange (giao diện chính):**
- Section "Monitor": `monitoredProperty` (PropertyPicker), `executionMode` (Radio: Client / Server / Hybrid)
- Section "Actions": Bảng ordered actions:
  - Cột 1: # (order)
  - Cột 2: Action Type (Dropdown)
  - Cột 3: Target (Dynamic: SectionPicker cho REFRESH_SECTION, PropertyPicker cho SET_PROPERTY/SHOW_HIDE/ENABLE_DISABLE, RuleReference cho RUN_DATA_TRANSFORM/RUN_ACTIVITY)
  - Cột 4: Value (Text — cho SET_PROPERTY)
  - Cột 5: Condition (RuleReference — When rule)
- Nút "+ Add Action"

**Validation Rules:**
- `monitoredProperty` phải tồn tại
- Phải có ít nhất 1 action
- REFRESH_SECTION target phải reference section ID tồn tại
- CLIENT mode không hỗ trợ RUN_ACTIVITY (server-side only)

---

### Yêu Cầu G16: Rule-Declare-Index — Declare Index

**Rule Type:** `Rule-Declare-Index`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa index trên properties của class để tối ưu tìm kiếm và reporting. Declare Index tạo exposed columns trong PostgreSQL và đánh index tương ứng.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetClass` | String | Có | Class áp dụng index |
| `indexedProperties` | Array\<IndexedProp\> | Có | Danh sách properties được index |
| `indexedProperties[].property` | String | Có | Property path |
| `indexedProperties[].columnName` | String | Có | Tên cột exposed trong DB |
| `indexedProperties[].dataType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `DATE`) | Có | Kiểu dữ liệu cột |
| `indexedProperties[].maxLength` | Integer | Không | Độ dài tối đa (cho VARCHAR) |
| `indexType` | ENUM(`BTREE`, `GIN`, `GIST`, `HASH`) | Có | Loại index PostgreSQL |
| `unique` | Boolean | Có | Index unique |
| `partial` | String | Không | Partial index condition (SQL WHERE clause) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Index** — Cấu hình index (giao diện chính)

**Layout Chi Tiết:**

**Tab Index (giao diện chính):**
- Section "Target": `targetClass` (RuleReference picker)
- Section "Index Configuration": `indexType` (Dropdown), `unique` (Toggle)
- Section "Indexed Properties": Bảng:
  - Property (PropertyPicker), Column Name (Text — auto-suggest từ property name), Data Type (Dropdown), Max Length (Number — chỉ hiện cho VARCHAR)
  - Nút "+ Add Property"
- Section "Partial Index": `partial` (CodeEditor — SQL WHERE clause, VD: `status = 'OPEN'`)
- Preview panel: Hiển thị SQL CREATE INDEX statement sẽ được generate

**Validation Rules:**
- Phải có ít nhất 1 indexed property
- `columnName` phải unique trong bảng
- `targetClass` phải tồn tại
- GIN index chỉ hỗ trợ cho JSONB columns
- Partial index SQL phải hợp lệ

---

### Yêu Cầu G17: Rule-Declare-CaseMatch — Case Match

**Rule Type:** `Rule-Declare-CaseMatch`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa quy tắc tìm kiếm và ghép nối (matching) giữa các Case instances. Dùng để phát hiện duplicate cases, liên kết cases liên quan, hoặc merge data từ nhiều cases.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `sourceCaseType` | String | Có | Case type nguồn |
| `targetCaseType` | String | Có | Case type đích (có thể cùng source) |
| `matchCriteria` | Array\<MatchCriterion\> | Có | Tiêu chí matching |
| `matchCriteria[].sourceProperty` | String | Có | Property nguồn |
| `matchCriteria[].targetProperty` | String | Có | Property đích |
| `matchCriteria[].matchType` | ENUM(`EXACT`, `FUZZY`, `PHONETIC`, `RANGE`, `CONTAINS`) | Có | Loại matching |
| `matchCriteria[].weight` | Decimal | Không | Trọng số (cho weighted matching) |
| `matchCriteria[].threshold` | Decimal | Không | Ngưỡng similarity (cho FUZZY, 0.0-1.0) |
| `overallThreshold` | Decimal | Có | Ngưỡng tổng để coi là match (0.0-1.0) |
| `matchAction` | ENUM(`FLAG_DUPLICATE`, `LINK_CASES`, `MERGE_DATA`, `NOTIFY`) | Có | Hành động khi match |
| `autoExecute` | Boolean | Có | Tự động chạy khi case được tạo |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Match Rules** — Cấu hình matching (giao diện chính)
- Tab 2: **Test** — Test matching

**Layout Chi Tiết:**

**Tab Match Rules (giao diện chính):**
- Section "Case Types": `sourceCaseType` (RuleReference), `targetCaseType` (RuleReference)
- Section "Match Criteria": Bảng:
  - Source Property (PropertyPicker), Target Property (PropertyPicker), Match Type (Dropdown), Weight (Number), Threshold (Slider 0-1)
  - Nút "+ Add Criterion"
- Section "Match Settings": `overallThreshold` (Slider 0-1 với label), `matchAction` (Dropdown), `autoExecute` (Toggle)

**Tab Test:**
- Form nhập source case data
- Nút "Find Matches"
- Bảng kết quả: Target Case ID, Match Score, Matched Criteria

**Validation Rules:**
- Phải có ít nhất 1 match criterion
- `overallThreshold` phải trong khoảng 0.0-1.0
- FUZZY `threshold` phải trong khoảng 0.0-1.0
- `sourceCaseType` và `targetCaseType` phải tồn tại

---

### Nhóm 5: User Interface

---

### Yêu Cầu G18: Rule-HTML-Section — UI Section

**Rule Type:** `Rule-HTML-Section`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa một đơn vị UI tái sử dụng — chứa layout grid và field controls. Section là building block cơ bản nhất của Constellation DX UI. Sections được nhúng vào Harness hoặc Section khác.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `sectionFormat` | ENUM(`STANDARD`, `REPEATING_GRID`, `REPEATING_DYNAMIC`, `TREE_GRID`, `TABBED`) | Có | Loại section |
| `layout` | Object | Có | Cấu hình layout |
| `layout.type` | ENUM(`INLINE_GRID_DOUBLE`, `INLINE_GRID_TRIPLE`, `INLINE_GRID_SINGLE`, `STACKED`, `INLINE_MIDDLE`, `DYNAMIC`) | Có | Loại layout grid |
| `layout.columns` | Integer | Không | Số cột (1-4) |
| `fields` | Array\<FieldDef\> | Có | Danh sách fields |
| `fields[].id` | String | Có | ID field |
| `fields[].property` | String | Có | Property reference |
| `fields[].label` | String | Không | Label hiển thị (override localized label) |
| `fields[].controlType` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO_BUTTONS`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT_EDITOR`, `FILE_UPLOAD`, `IMAGE`, `LINK`, `BUTTON`, `ICON`, `DISPLAY_TEXT`, `SECTION_INCLUDE`, `REPEATING_GRID`) | Có | Loại control |
| `fields[].row` | Integer | Có | Vị trí hàng trong grid |
| `fields[].column` | Integer | Có | Vị trí cột trong grid |
| `fields[].colSpan` | Integer | Không | Số cột chiếm (default 1) |
| `fields[].required` | Boolean | Không | Bắt buộc nhập |
| `fields[].readOnly` | Boolean | Không | Chỉ đọc |
| `fields[].visible` | Boolean | Không | Hiển thị (default true) |
| `fields[].visibilityCondition` | String | Không | When rule cho visibility |
| `fields[].enableCondition` | String | Không | When rule cho enable/disable |
| `fields[].placeholder` | String | Không | Placeholder text |
| `fields[].tooltip` | String | Không | Tooltip |
| `fields[].controlConfig` | Object | Không | Cấu hình riêng cho control type |
| `fields[].controlConfig.options` | Array\<Option\> | Không | Options cho DROPDOWN/RADIO (static) |
| `fields[].controlConfig.dataPageSource` | String | Không | Data Page cho dynamic options |
| `fields[].controlConfig.displayProperty` | String | Không | Property hiển thị từ Data Page |
| `fields[].controlConfig.valueProperty` | String | Không | Property giá trị từ Data Page |
| `fields[].controlConfig.maxFileSize` | Integer | Không | Max file size MB (cho FILE_UPLOAD) |
| `fields[].controlConfig.acceptedTypes` | Array\<String\> | Không | MIME types (cho FILE_UPLOAD) |
| `fields[].controlConfig.sectionRef` | String | Không | Section reference (cho SECTION_INCLUDE) |
| `fields[].onChangeActions` | Array\<String\> | Không | OnChange rule references |
| `conditionalSections` | Array\<ConditionalSection\> | Không | Sections hiển thị có điều kiện |
| `conditionalSections[].whenRule` | String | Có | Điều kiện |
| `conditionalSections[].sectionRef` | String | Có | Section reference |
| `repeatingConfig` | Object | Không | Cấu hình cho REPEATING_GRID/DYNAMIC |
| `repeatingConfig.sourcePageList` | String | Không | PageList nguồn |
| `repeatingConfig.allowAdd` | Boolean | Không | Cho phép thêm row |
| `repeatingConfig.allowDelete` | Boolean | Không | Cho phép xóa row |
| `repeatingConfig.allowReorder` | Boolean | Không | Cho phép sắp xếp lại |
| `repeatingConfig.maxRows` | Integer | Không | Số row tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Design** — Visual form designer (giao diện chính)
- Tab 2: **Configuration** — Section format, layout settings
- Tab 3: **Expressions** — Visibility/enable conditions
- Tab 4: **Preview** — Preview section rendering

**Layout Chi Tiết:**

**Tab Design (Visual Form Designer — giao diện chính):**
- **Left Panel (Field Palette — 20% width):**
  - Accordion sections:
    - "Properties": Danh sách properties từ class (drag-drop vào canvas)
    - "Controls": Danh sách control types (Text Input, Dropdown, Date Picker...)
    - "Layouts": Layout options (2-column, 3-column, Stacked)
    - "Sections": Danh sách sections có thể include
  - Search bar phía trên
- **Center Canvas (60% width):**
  - Grid layout hiển thị fields đã đặt
  - Drag-drop fields từ palette vào grid cells
  - Resize fields (colSpan) bằng drag handle
  - Click field → highlight + show properties panel
  - Empty cells hiển thị "Drop field here" placeholder
  - Row/column indicators
  - Nút "+ Add Row" ở cuối grid
- **Right Panel (Field Properties — 20% width):**
  - Khi select field:
    - Property (PropertyPicker — read-only nếu đã bind)
    - Label (Text input)
    - Control Type (Dropdown)
    - Required (Toggle), Read Only (Toggle), Visible (Toggle)
    - Placeholder (Text), Tooltip (Text)
    - Visibility Condition (RuleReference — When rule)
    - Enable Condition (RuleReference — When rule)
    - Control Config (dynamic form theo control type)
    - OnChange Actions (Multi-select RuleReference)

**Tab Configuration:**
- `sectionFormat` (Dropdown)
- `layout.type` (Visual selector — grid previews)
- `layout.columns` (Number 1-4)
- Cho REPEATING_GRID: `repeatingConfig` form (sourcePageList, allowAdd, allowDelete, maxRows)

**Tab Expressions:**
- Bảng conditional sections: When Rule (RuleReference), Section (RuleReference)
- Bảng field visibility overrides

**Tab Preview:**
- Live preview section với mock data
- Toggle: Desktop / Tablet / Mobile view
- Toggle: Read mode / Edit mode

**Validation Rules:**
- Phải có ít nhất 1 field
- Field positions (row, column) không được overlap
- DROPDOWN/RADIO phải có options (static hoặc dataPageSource)
- SECTION_INCLUDE `sectionRef` phải tồn tại
- REPEATING_GRID phải có `repeatingConfig.sourcePageList`
- Visibility/enable conditions phải reference When rules tồn tại

---

### Yêu Cầu G19: Rule-HTML-Harness — Harness

**Rule Type:** `Rule-HTML-Harness`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa container UI cho một màn hình hoàn chỉnh. Harness chứa các Sections và xác định layout tổng thể. Có 4 loại chính: PERFORM (form xử lý), REVIEW (xem chi tiết), CONFIRM (xác nhận), NEW (tạo mới).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `harnessType` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `CUSTOM`) | Có | Loại harness |
| `harnessLayout` | ENUM(`SINGLE_COLUMN`, `TWO_COLUMN`, `THREE_COLUMN_CONSTELLATION`, `TABBED`, `WIZARD`) | Có | Layout tổng thể |
| `sections` | Array\<HarnessSection\> | Có | Danh sách sections trong harness |
| `sections[].id` | String | Có | ID |
| `sections[].sectionRef` | String | Có | Reference đến Section rule |
| `sections[].region` | ENUM(`MAIN`, `LEFT_SUMMARY`, `RIGHT_UTILITIES`, `HEADER`, `FOOTER`, `TAB`) | Có | Vùng đặt section |
| `sections[].tabName` | String | Không | Tên tab (khi region = TAB) |
| `sections[].tabOrder` | Integer | Không | Thứ tự tab |
| `sections[].visibilityCondition` | String | Không | When rule cho visibility |
| `headerConfig` | Object | Không | Cấu hình header |
| `headerConfig.showCaseId` | Boolean | Không | Hiển thị Case ID |
| `headerConfig.showStatus` | Boolean | Không | Hiển thị status badge |
| `headerConfig.showStagePath` | Boolean | Không | Hiển thị stage chevron stepper |
| `headerConfig.customTitle` | String | Không | Tiêu đề tùy chỉnh |
| `actionButtons` | Array\<ActionButton\> | Không | Nút action (Submit, Cancel...) |
| `actionButtons[].label` | String | Có | Nhãn |
| `actionButtons[].action` | ENUM(`SUBMIT`, `CANCEL`, `SAVE_DRAFT`, `CUSTOM`) | Có | Loại action |
| `actionButtons[].style` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Có | Style |
| `actionButtons[].confirmMessage` | String | Không | Thông báo xác nhận |
| `actionButtons[].visibilityCondition` | String | Không | Điều kiện hiển thị |
| `utilitiesConfig` | Object | Không | Cấu hình panel utilities (phải) |
| `utilitiesConfig.showPulse` | Boolean | Không | Hiển thị Pulse/Comments |
| `utilitiesConfig.showAttachments` | Boolean | Không | Hiển thị Attachments |
| `utilitiesConfig.showHistory` | Boolean | Không | Hiển thị History |
| `utilitiesConfig.customTabs` | Array\<UtilityTab\> | Không | Tabs tùy chỉnh |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Layout** — Visual layout designer (giao diện chính)
- Tab 2: **Header** — Cấu hình header
- Tab 3: **Actions** — Cấu hình action buttons
- Tab 4: **Utilities** — Cấu hình panel phải
- Tab 5: **Preview** — Preview harness

**Layout Chi Tiết:**

**Tab Layout (giao diện chính):**
- **Layout selector** phía trên: Visual cards cho mỗi layout type (Single Column, Two Column, Three Column Constellation, Tabbed, Wizard)
- **Canvas** hiển thị layout đã chọn với các regions:
  - THREE_COLUMN_CONSTELLATION: Left Summary (25%) | Main (50%) | Right Utilities (25%)
  - Mỗi region là drop zone cho sections
  - Drag sections từ palette vào regions
  - Reorder sections trong region bằng drag-drop
- **Section Palette (Left Panel):**
  - Danh sách sections available (filter theo class)
  - Nút "+ Create New Section"
- **Section Properties (Right Panel):**
  - Khi select section: Section Ref (RuleReference), Region (Dropdown), Tab Name (nếu TAB), Visibility Condition (RuleReference)

**Tab Header:**
- `headerConfig.showCaseId` (Toggle), `headerConfig.showStatus` (Toggle), `headerConfig.showStagePath` (Toggle)
- `headerConfig.customTitle` (Text input)
- Preview header layout

**Tab Actions:**
- Bảng action buttons: Label, Action Type, Style (color preview), Confirm Message, Visibility Condition
- Nút "+ Add Button"
- Preview button bar

**Tab Utilities:**
- `utilitiesConfig.showPulse` (Toggle), `utilitiesConfig.showAttachments` (Toggle), `utilitiesConfig.showHistory` (Toggle)
- Custom tabs: Bảng — Tab Name, Section Ref, Icon

**Tab Preview:**
- Full preview harness với mock data
- Toggle: PERFORM / REVIEW / CONFIRM mode
- Responsive preview: Desktop / Tablet

**Validation Rules:**
- Phải có ít nhất 1 section trong MAIN region
- Section references phải tồn tại
- THREE_COLUMN_CONSTELLATION layout phải có sections trong cả 3 regions
- TABBED layout phải có ít nhất 2 sections với `tabName`
- Action buttons phải có ít nhất 1 PRIMARY button

---

### Yêu Cầu G20: Rule-UI-Theme — Theme/Skin

**Rule Type:** `Rule-UI-Theme`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa bộ design tokens cho giao diện — colors, fonts, spacing, border radius, shadows. Theme áp dụng cho toàn bộ portal hoặc từng application.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `baseTheme` | ENUM(`CONSTELLATION_LIGHT`, `CONSTELLATION_DARK`, `CUSTOM`) | Có | Theme cơ sở |
| `colors` | Object | Có | Bảng màu |
| `colors.primary` | String | Có | Màu chính (HEX) |
| `colors.secondary` | String | Có | Màu phụ |
| `colors.accent` | String | Không | Màu nhấn |
| `colors.background` | String | Có | Màu nền |
| `colors.surface` | String | Có | Màu surface (card, panel) |
| `colors.text` | String | Có | Màu chữ chính |
| `colors.textSecondary` | String | Có | Màu chữ phụ |
| `colors.error` | String | Có | Màu lỗi |
| `colors.warning` | String | Có | Màu cảnh báo |
| `colors.success` | String | Có | Màu thành công |
| `colors.info` | String | Có | Màu thông tin |
| `typography` | Object | Có | Cấu hình typography |
| `typography.fontFamily` | String | Có | Font chính |
| `typography.fontFamilyMono` | String | Không | Font monospace |
| `typography.baseFontSize` | String | Có | Kích thước font cơ sở (VD: "14px") |
| `typography.headingScale` | Array\<String\> | Có | Scale cho H1-H6 |
| `spacing` | Object | Có | Spacing tokens |
| `spacing.unit` | Integer | Có | Đơn vị spacing cơ sở (px) |
| `spacing.scale` | Array\<Integer\> | Có | Scale multipliers |
| `borderRadius` | Object | Có | Border radius tokens |
| `borderRadius.small` | String | Có | Nhỏ (VD: "4px") |
| `borderRadius.medium` | String | Có | Trung bình |
| `borderRadius.large` | String | Có | Lớn |
| `borderRadius.full` | String | Có | Tròn ("50%") |
| `shadows` | Object | Không | Box shadow tokens |
| `shadows.small` | String | Không | Shadow nhỏ |
| `shadows.medium` | String | Không | Shadow trung bình |
| `shadows.large` | String | Không | Shadow lớn |
| `logoUrl` | String | Không | URL logo |
| `faviconUrl` | String | Không | URL favicon |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Colors** — Color palette editor
- Tab 2: **Typography** — Font settings
- Tab 3: **Spacing & Borders** — Spacing, border radius, shadows
- Tab 4: **Branding** — Logo, favicon
- Tab 5: **Preview** — Live preview

**Layout Chi Tiết:**

**Tab Colors:**
- `baseTheme` (Dropdown) — khi chọn, auto-fill tất cả color values
- Grid color pickers: mỗi color token là một card với color picker, HEX input, preview swatch
- Contrast ratio checker: tự động kiểm tra text/background contrast (WCAG AA)
- Dark mode toggle: preview dark variant

**Tab Typography:**
- `fontFamily` (Dropdown + custom input), `fontFamilyMono` (Dropdown)
- `baseFontSize` (Slider + input)
- Heading scale preview: H1-H6 hiển thị với kích thước thực

**Tab Spacing & Borders:**
- `spacing.unit` (Number), `spacing.scale` (Visual scale editor)
- Border radius: Visual sliders cho small/medium/large/full
- Shadows: Visual shadow editor với preview

**Tab Branding:**
- Logo upload (drag-drop), Favicon upload
- Preview header với logo

**Tab Preview:**
- Live preview toàn bộ theme trên mock UI (form, buttons, cards, tables, navigation)
- Split view: Light mode | Dark mode

**Validation Rules:**
- Color values phải là HEX hợp lệ (#RRGGBB hoặc #RGB)
- Text/background contrast ratio phải ≥ 4.5:1 (WCAG AA)
- `baseFontSize` phải trong khoảng 12px-20px
- `spacing.unit` phải trong khoảng 2-16

---

### Yêu Cầu G21: Rule-HTML-Property — Control Definition

**Rule Type:** `Rule-HTML-Property`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa custom UI control — mở rộng bộ controls mặc định. Cho phép tạo controls phức tạp (VD: Address Picker, Organization Chart, Custom Chart) bằng React component.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `controlCategory` | ENUM(`INPUT`, `DISPLAY`, `LAYOUT`, `COMPOSITE`, `CHART`, `CUSTOM`) | Có | Nhóm control |
| `componentName` | String | Có | Tên React component (PascalCase) |
| `componentSource` | ENUM(`BUILT_IN`, `CUSTOM_JSX`, `EXTERNAL_LIBRARY`) | Có | Nguồn component |
| `jsxTemplate` | String | Không | JSX template (cho CUSTOM_JSX) |
| `externalPackage` | String | Không | NPM package (cho EXTERNAL_LIBRARY) |
| `props` | Array\<PropDef\> | Không | Danh sách props |
| `props[].name` | String | Có | Tên prop |
| `props[].type` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `ARRAY`, `OBJECT`, `FUNCTION`) | Có | Kiểu prop |
| `props[].required` | Boolean | Có | Bắt buộc |
| `props[].defaultValue` | String | Không | Giá trị mặc định |
| `props[].description` | String | Không | Mô tả |
| `events` | Array\<EventDef\> | Không | Danh sách events |
| `events[].name` | String | Có | Tên event (VD: `onChange`, `onBlur`) |
| `events[].payload` | String | Không | Mô tả payload |
| `cssStyles` | String | Không | Custom CSS |
| `previewImage` | String | Không | URL ảnh preview |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Cấu hình control
- Tab 2: **Props** — Danh sách props
- Tab 3: **Events** — Danh sách events
- Tab 4: **Code** — JSX template / CSS
- Tab 5: **Preview** — Preview control

**Layout Chi Tiết:**

**Tab Definition:**
- `controlCategory` (Dropdown), `componentName` (Text — PascalCase validation)
- `componentSource` (Radio: Built-in / Custom JSX / External Library)
- `externalPackage` (Text — chỉ hiện khi External Library)

**Tab Props:**
- Bảng: Name, Type (Dropdown), Required (Toggle), Default Value, Description
- Nút "+ Add Prop"

**Tab Events:**
- Bảng: Event Name, Payload Description
- Nút "+ Add Event"

**Tab Code:**
- Split editor:
  - Bên trái: JSX template (Monaco Editor, JSX syntax highlighting)
  - Bên phải: CSS styles (Monaco Editor, CSS syntax highlighting)
- Toolbar: Format Code, Validate

**Tab Preview:**
- Live preview control với mock props
- Props editor panel: nhập giá trị cho mỗi prop
- Console panel: hiển thị events fired

**Validation Rules:**
- `componentName` phải là PascalCase hợp lệ
- CUSTOM_JSX phải có `jsxTemplate` không rỗng
- EXTERNAL_LIBRARY phải có `externalPackage`
- JSX template phải là JSX hợp lệ

---

### Yêu Cầu G22: Rule-Navigation — Navigation Rule

**Rule Type:** `Rule-Navigation`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa quy tắc điều hướng — xác định màn hình tiếp theo sau khi user thực hiện action. Navigation rule quyết định redirect đến harness nào, case nào, hoặc URL nào.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `navigationType` | ENUM(`OPEN_CASE`, `OPEN_HARNESS`, `OPEN_URL`, `OPEN_WORK_OBJECT`, `REFRESH_CURRENT`, `CLOSE_CURRENT`, `OPEN_REPORT`, `CUSTOM`) | Có | Loại điều hướng |
| `targetCaseType` | String | Không | Case type đích (cho OPEN_CASE) |
| `targetHarness` | String | Không | Harness đích (cho OPEN_HARNESS) |
| `targetUrl` | String | Không | URL đích (cho OPEN_URL) |
| `targetReport` | String | Không | Report đích (cho OPEN_REPORT) |
| `openMode` | ENUM(`SAME_TAB`, `NEW_TAB`, `MODAL`, `DRAWER`) | Có | Chế độ mở |
| `parameters` | Map\<String, String\> | Không | Tham số truyền đến target |
| `condition` | String | Không | When rule điều kiện |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Navigation** — Cấu hình (giao diện chính)

**Layout Chi Tiết:**

**Tab Navigation (giao diện chính):**
- Section "Navigation Type": `navigationType` (Dropdown với icon cho mỗi type)
- Section "Target" (dynamic theo type):
  - OPEN_CASE: `targetCaseType` (RuleReference)
  - OPEN_HARNESS: `targetHarness` (RuleReference)
  - OPEN_URL: `targetUrl` (Text input)
  - OPEN_REPORT: `targetReport` (RuleReference)
- Section "Open Mode": `openMode` (Radio với visual preview: Same Tab / New Tab / Modal / Drawer)
- Section "Parameters": Bảng key-value — Parameter Name, Value (PropertyPicker hoặc literal)
- Section "Condition": `condition` (RuleReference — When rule)

**Validation Rules:**
- Target field tương ứng với `navigationType` phải được điền
- OPEN_URL `targetUrl` phải là URL hợp lệ hoặc relative path
- References phải tồn tại

---

### Nhóm 6: Integration

---

### Yêu Cầu G23: Rule-Connect-REST — REST Connector

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration
**Mục đích:** Định nghĩa kết nối đến REST API bên ngoài. Connector cấu hình endpoint URL, HTTP method, headers, authentication, request/response mapping, error handling, và circuit breaker.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `endpointUrl` | String | Có | URL endpoint (hỗ trợ placeholders: `{param}`) |
| `httpMethod` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `headers` | Array\<Header\> | Không | HTTP headers |
| `headers[].name` | String | Có | Tên header |
| `headers[].value` | String | Có | Giá trị (hỗ trợ property reference) |
| `authentication` | Object | Không | Cấu hình authentication |
| `authentication.type` | ENUM(`NONE`, `BASIC`, `BEARER_TOKEN`, `OAUTH2`, `API_KEY`, `CUSTOM_HEADER`) | Có | Loại auth |
| `authentication.username` | String | Không | Username (BASIC) |
| `authentication.password` | String | Không | Password (BASIC, encrypted) |
| `authentication.tokenProperty` | String | Không | Property chứa token (BEARER_TOKEN) |
| `authentication.oauthProfileRef` | String | Không | OAuth profile reference (OAUTH2) |
| `authentication.apiKeyHeader` | String | Không | Header name (API_KEY) |
| `authentication.apiKeyValue` | String | Không | API key value (encrypted) || `requestMapping` | Object | Không | Mapping request body |
| `requestMapping.contentType` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`, `FORM_URLENCODED`, `MULTIPART`) | Có | Content-Type |
| `requestMapping.bodyTemplate` | String | Không | Template body (JSON/XML) |
| `requestMapping.dataTransformRef` | String | Không | Data Transform cho request mapping |
| `responseMapping` | Object | Không | Mapping response |
| `responseMapping.dataTransformRef` | String | Không | Data Transform cho response mapping |
| `responseMapping.targetPage` | String | Không | Page đích nhận response |
| `responseMapping.errorMapping` | Object | Không | Mapping error response |
| `queryParameters` | Array\<QueryParam\> | Không | Query parameters |
| `queryParameters[].name` | String | Có | Tên parameter |
| `queryParameters[].value` | String | Có | Giá trị |
| `pathParameters` | Array\<PathParam\> | Không | Path parameters |
| `pathParameters[].name` | String | Có | Tên (match placeholder trong URL) |
| `pathParameters[].value` | String | Có | Giá trị |
| `timeout` | Integer | Có | Timeout (milliseconds) |
| `retryConfig` | Object | Không | Cấu hình retry (Resilience4j) |
| `retryConfig.maxAttempts` | Integer | Không | Số lần retry tối đa |
| `retryConfig.waitDuration` | Integer | Không | Thời gian chờ giữa retries (ms) |
| `retryConfig.retryOnStatusCodes` | Array\<Integer\> | Không | HTTP status codes trigger retry |
| `circuitBreakerRef` | String | Không | Circuit breaker profile reference |
| `sslConfig` | Object | Không | SSL/TLS configuration |
| `sslConfig.trustStore` | String | Không | Trust store path |
| `sslConfig.skipVerification` | Boolean | Không | Bỏ qua SSL verification (dev only) |
#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — URL, method, headers
- Tab 2: **Request** — Request mapping
- Tab 3: **Response** — Response mapping
- Tab 4: **Authentication** — Auth config
- Tab 5: **Error Handling** — Retry, circuit breaker, error mapping
- Tab 6: **Test** — Test connector

**Layout Chi Tiết:**

**Tab Service:**
- Section "Endpoint": `httpMethod` (Dropdown — color coded: GET=green, POST=blue, PUT=orange, DELETE=red), `endpointUrl` (Text input lớn với placeholder highlighting)
- Section "Headers": Bảng key-value — Name, Value (hỗ trợ PropertyPicker)
- Section "Query Parameters": Bảng key-value
- Section "Path Parameters": Bảng key-value (auto-detect từ URL placeholders)

**Tab Request:**
- `requestMapping.contentType` (Dropdown)
- `requestMapping.bodyTemplate` (CodeEditor — JSON/XML syntax highlighting)
- `requestMapping.dataTransformRef` (RuleReference picker)
- Preview panel: hiển thị request body sẽ gửi

**Tab Response:**
- `responseMapping.targetPage` (PropertyPicker)
- `responseMapping.dataTransformRef` (RuleReference picker)
- JSON path mapper: visual tool map response fields → properties

**Tab Authentication:**
- `authentication.type` (Dropdown)
- Dynamic form theo type đã chọn (BASIC: username/password, OAUTH2: profile picker, API_KEY: header/value)

**Tab Error Handling:**
- Section "Timeout": `timeout` (Number input + slider)
- Section "Retry": `retryConfig.maxAttempts` (Number), `retryConfig.waitDuration` (Number), `retryConfig.retryOnStatusCodes` (Multi-select chips)
- Section "Circuit Breaker": `circuitBreakerRef` (RuleReference)
- Section "Error Mapping": `responseMapping.errorMapping` — map error response fields

**Tab Test:**
- Form nhập parameter values
- Nút "Send Request"
- Response panel: Status code, headers, body (JSON viewer)
- Timing: response time, retry count

**Validation Rules:**
- `endpointUrl` phải là URL hợp lệ (http:// hoặc https://)
- Path parameters trong URL phải có matching entries trong `pathParameters`
- `timeout` phải > 0 và ≤ 60000ms
- OAUTH2 auth phải có `oauthProfileRef`
- BASIC auth phải có username và password
---

### Yêu Cầu G24: Rule-Service-REST — REST Service

**Rule Type:** `Rule-Service-REST`
**Nhóm:** Integration
**Mục đích:** Định nghĩa REST API endpoint được expose ra bên ngoài. Service rule tạo Spring REST controller endpoint tự động từ metadata — cho phép hệ thống bên ngoài gọi vào BPM Platform.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `basePath` | String | Có | Base path (VD: `/api/v1/loans`) |
| `httpMethod` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `consumes` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`, `MULTIPART`) | Không | Content-Type nhận |
| `produces` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`) | Có | Content-Type trả về |
| `requestSchema` | Object | Không | JSON Schema cho request body |
| `responseSchema` | Object | Không | JSON Schema cho response body |
| `requestDataTransform` | String | Không | Data Transform map request → clipboard |
| `responseDataTransform` | String | Không | Data Transform map clipboard → response |
| `activityRule` | String | Không | Activity xử lý logic |
| `authentication` | ENUM(`NONE`, `BASIC`, `BEARER`, `OAUTH2`, `API_KEY`) | Có | Yêu cầu auth |
| `requiredPrivileges` | Array\<String\> | Không | Privileges cần có |
| `rateLimiting` | Object | Không | Rate limiting config |
| `rateLimiting.requestsPerMinute` | Integer | Không | Số request/phút |
| `rateLimiting.burstSize` | Integer | Không | Burst size |
| `openApiSpec` | Object | Không | OpenAPI metadata |
| `openApiSpec.summary` | String | Không | Summary |
| `openApiSpec.tags` | Array\<String\> | Không | Tags |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — Endpoint config
- Tab 2: **Request** — Request mapping
- Tab 3: **Response** — Response mapping
- Tab 4: **Security** — Auth, rate limiting
- Tab 5: **Test** — Test service
- Tab 6: **OpenAPI** — API documentation

**Layout Chi Tiết:**

**Tab Service:**
- `httpMethod` (Dropdown color-coded), `basePath` (Text input)
- `consumes` (Dropdown), `produces` (Dropdown)
- `activityRule` (RuleReference picker)

**Tab Request:**
- JSON Schema editor (CodeEditor) cho `requestSchema`
- `requestDataTransform` (RuleReference)
- Visual schema → property mapper

**Tab Response:**
- JSON Schema editor cho `responseSchema`
- `responseDataTransform` (RuleReference)
- Status code mapping: bảng HTTP status → condition

**Tab Security:**
- `authentication` (Dropdown)
- `requiredPrivileges` (Multi-select)
- Rate limiting: `requestsPerMinute` (Number), `burstSize` (Number)

**Tab Test:**
- cURL command generator
- Request body editor (JSON)
- Nút "Send Test Request"
- Response viewer

**Tab OpenAPI:**
- Auto-generated OpenAPI spec preview
- `openApiSpec.summary` (Text), `openApiSpec.tags` (Tag input)
- Nút "Export OpenAPI JSON"

**Validation Rules:**
- `basePath` phải bắt đầu bằng `/api/`
- `basePath` phải unique trong tenant
- Request/Response schemas phải là JSON Schema hợp Mơi

---

### Yêu Cầu G25: Rule-Connect-SQL — SQL Connector

**Rule Type:** `Rule-Connect-SQL`
**Nhóm:** Integration — Database
**Mục đích:** Định nghĩa kết nối và thao tác truy vấn cơ sở dữ liệu bên ngoài (legacy DB, data warehouse). Cho phép cấu hình SQL statements cho các thao tác CRUD mà không cần viết Java code.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả connector |
| `database` | String | Có | Tên database reference (cấu hình trong Admin Console) |
| `className` | String | Có | Class ánh xạ kết quả (VD: `Data-Account`) |
| `sqlStatements.browse` | String | Không | SQL SELECT cho single record |
| `sqlStatements.list` | String | Không | SQL SELECT cho danh sách |
| `sqlStatements.save` | String | Không | SQL INSERT/UPDATE |
| `sqlStatements.delete` | String | Không | SQL DELETE |
| `parameterBindings` | Array\<Object\> | Không | Danh sách parameter bindings |
| `parameterBindings[].name` | String | Có | Tên parameter (VD: `CustID`) |
| `parameterBindings[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`) | Có | Kiểu dữ liệu |
| `parameterBindings[].mapFrom` | String | Có | Property reference trên Clipboard |
| `resultMapping` | Array\<Object\> | Không | Mapping cột DB → property |
| `resultMapping[].column` | String | Có | Tên cột DB |
| `resultMapping[].mapTo` | String | Có | Property reference đích |
| `timeout` | Integer | Không | Timeout (ms), mặc định 10000 |
| `maxRows` | Integer | Không | Số dòng tối đa trả về |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Database, class mapping
- Tab 2: **SQL** — SQL statements editor
- Tab 3: **Parameters** — Parameter bindings
- Tab 4: **Result Mapping** — Column → property mapping
- Tab 5: **Test** — Test query

**Layout Chi Tiết:**

**Tab Definition:**
- `database` (Dropdown — danh sách DB đã cấu hình), `className` (RuleReference picker)
- `timeout` (Number input), `maxRows` (Number input)

**Tab SQL:**
- 4 CodeEditor panels (SQL syntax highlighting) cho: Browse, List, Save, Delete
- Mỗi panel có nút "Validate SQL" và "Format SQL"
- Parameter placeholders hiển thị dạng `{Param.Name}` với syntax highlighting

**Tab Parameters:**
- Bảng editable: Name | Type (Dropdown) | Map From (PropertyPicker)
- Nút "+ Add Parameter"

**Tab Result Mapping:**
- Bảng editable: DB Column | Map To (PropertyPicker)
- Nút "Auto-Map" (tự detect columns từ SQL)

**Tab Test:**
- Form nhập parameter values
- Nút "Execute Query"
- Result table hiển thị kết quả

**Validation Rules:**
- Ít nhất 1 SQL statement phải được cấu hình
- `database` phải tham chiếu đến DB đã đăng ký
- Parameter names phải unique

---

### Yêu Cầu G26: Rule-Connect-Kafka — Kafka Connector

**Rule Type:** `Rule-Connect-Kafka`
**Nhóm:** Integration — Messaging
**Mục đích:** Định nghĩa Kafka producer để đẩy message lên Kafka topic. Hỗ trợ cấu hình key, serialization, và retry policy.


![Dev Studio — Danh sách Kafka Connector instances](../../../screenshots/134-kafka-instance-list.png)


#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `topicName` | String | Có | Tên Kafka topic |
| `cluster` | String | Có | Tên Kafka cluster (cấu hình trong Admin) |
| `keyProperty` | String | Không | Property dùng làm message key |
| `messageDataTransform` | String | Có | Data Transform để serialize message |
| `messageFormat` | ENUM(`JSON`, `AVRO`, `PROTOBUF`) | Không | Format, mặc định JSON |
| `compressionType` | ENUM(`NONE`, `GZIP`, `SNAPPY`, `LZ4`) | Không | Compression |
| `retryPolicy.maxRetries` | Integer | Không | Số lần retry, mặc định 3 |
| `retryPolicy.backoffMs` | Integer | Không | Thời gian chờ giữa retries (ms) |
| `retryPolicy.backoffStrategy` | ENUM(`FIXED`, `EXPONENTIAL`) | Không | Chiến lược backoff |
| `headers` | Array\<Object\> | Không | Custom Kafka headers |
| `headers[].key` | String | Có | Header key |
| `headers[].value` | String | Có | Header value hoặc property reference |
| `partitionKey` | String | Không | Partition key expression |
| `acks` | ENUM(`0`, `1`, `all`) | Không | Acknowledgment level |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Topic, cluster, format
- Tab 2: **Message** — Data transform, key, headers
- Tab 3: **Reliability** — Retry, acks, compression
- Tab 4: **Test** — Send test message

**Layout Chi Tiết:**

**Tab Definition:**
- `cluster` (Dropdown), `topicName` (Text input với auto-complete từ cluster)
- `messageFormat` (Radio buttons: JSON/AVRO/PROTOBUF)

**Tab Message:**
- `messageDataTransform` (RuleReference picker)
- `keyProperty` (PropertyPicker)
- `partitionKey` (Text input)
- Headers: Bảng editable Key | Value, nút "+ Add Header"

**Tab Reliability:**
- `acks` (Radio buttons), `compressionType` (Dropdown)
- Retry section: `maxRetries` (Number), `backoffMs` (Number), `backoffStrategy` (Dropdown)

**Tab Test:**
- JSON editor cho test message
- Nút "Publish Test Message"
- Response: partition, offset, timestamp

**Validation Rules:**
- `topicName` không được chứa ký tự đặc biệt
- `messageDataTransform` phải tồn tại
- `maxRetries` phải >= 0 và <= 10

---

### Yêu Cầu G27: Rule-Connect-SAP — SAP Connector

**Rule Type:** `Rule-Connect-SAP`
**Nhóm:** Integration — Enterprise
**Mục đích:** Kết nối SAP qua BAPI/RFC call. Cho phép gọi SAP function modules từ BPM workflow.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `endpointId` | String | Có | SAP endpoint reference |
| `bapiName` | String | Có | Tên BAPI/RFC function |
| `importParameters` | Array\<Object\> | Không | Input parameters |
| `importParameters[].name` | String | Có | Tên parameter SAP |
| `importParameters[].mapFrom` | String | Có | Property reference nguồn |
| `exportParameters` | Array\<Object\> | Không | Output parameters |
| `exportParameters[].name` | String | Có | Tên parameter SAP |
| `exportParameters[].mapTo` | String | Có | Property reference đích |
| `tableParameters` | Array\<Object\> | Không | Table parameters (input/output) |
| `timeout` | Integer | Không | Timeout (ms) |
| `transactionMode` | ENUM(`COMMIT`, `ROLLBACK_ON_ERROR`) | Không | Transaction handling |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Import Parameters | Export Parameters | Tables | Test

**Layout:** `endpointId` (Dropdown), `bapiName` (Text + nút "Browse BAPI"). Import/Export tabs là bảng editable mapping SAP param ↔ Clipboard property. Tables tab cho table parameters. Test tab cho phép gọi thử BAPI.

---

### Yêu Cầu G28: Rule-Connect-File — File Connector

**Rule Type:** `Rule-Connect-File`
**Nhóm:** Integration — File
**Mục đích:** Đọc/ghi file từ filesystem hoặc network share.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `operation` | ENUM(`READ`, `WRITE`, `APPEND`, `DELETE`) | Có | Thao tác |
| `destinationPath` | String | Có | Đường dẫn thư mục |
| `fileNameTemplate` | String | Có | Template tên file (hỗ trợ `*`, `{date}`, `{caseId}`) |
| `encoding` | String | Không | Encoding (UTF-8, ISO-8859-1...) |
| `parseRule` | String | Không | Rule-Parse reference (cho READ) |
| `mapRule` | String | Không | Rule-Map reference (cho WRITE) |
| `archivePath` | String | Không | Đường dẫn archive sau khi xử lý |
| `errorPath` | String | Không | Đường dẫn cho file lỗi |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | File Config | Processing | Test

**Layout:** `operation` (Radio buttons), `destinationPath` (Text + Browse button), `fileNameTemplate` (Text với placeholder hints). Processing tab: `parseRule`/`mapRule` (RuleReference). Archive/Error paths.

---

### Yêu Cầu G29: Rule-Connect-HTTP — HTTP Generic Connector

**Rule Type:** `Rule-Connect-HTTP`
**Nhóm:** Integration — HTTP
**Mục đích:** Kết nối HTTP generic (không phải REST chuẩn). Dùng cho legacy APIs, SOAP endpoints, hoặc custom protocols.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `url` | String | Có | URL endpoint |
| `method` | ENUM(`GET`, `POST`, `PUT`, `DELETE`, `PATCH`, `HEAD`, `OPTIONS`) | Có | HTTP method |
| `headers` | Array\<Object\> | Không | Custom headers |
| `bodyTemplate` | String | Không | Body template (hỗ trợ property interpolation) |
| `contentType` | String | Không | Content-Type header |
| `authProfile` | String | Không | Authentication profile reference |
| `responseMapping` | Object | Không | Response → Clipboard mapping |
| `timeout` | Integer | Không | Timeout (ms) |
| `followRedirects` | Boolean | Không | Follow HTTP redirects |
| `sslConfig` | Object | Không | SSL/TLS configuration |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Headers | Request Body | Response | Auth | Test

**Layout:** Tương tự REST Connector nhưng với thêm `bodyTemplate` (CodeEditor cho raw body), `contentType` (Text input tự do), và SSL config section.

---

### Yêu Cầu G30: Rule-Connect-CMIS — Content Management Connector

**Rule Type:** `Rule-Connect-CMIS`
**Nhóm:** Integration — Content Management
**Mục đích:** Kết nối hệ thống quản lý nội dung (Alfresco, SharePoint) qua CMIS protocol.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `repositoryId` | String | Có | CMIS repository ID |
| `folderPath` | String | Có | Đường dẫn folder mặc định |
| `operation` | ENUM(`CREATE_DOCUMENT`, `GET_DOCUMENT`, `UPDATE_DOCUMENT`, `DELETE_DOCUMENT`, `QUERY`) | Có | Thao tác |
| `documentType` | String | Không | CMIS document type |
| `properties` | Array\<Object\> | Không | CMIS properties mapping |
| `contentStreamProperty` | String | Không | Property chứa binary content |
| `queryStatement` | String | Không | CMIS query (cho operation QUERY) |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Document Config | Properties Mapping | Test

---

### Yêu Cầu G31: Rule-Connect-EJB — EJB Connector

**Rule Type:** `Rule-Connect-EJB`
**Nhóm:** Integration — Enterprise Java
**Mục đích:** Gọi Enterprise JavaBeans từ BPM workflow.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `jndiName` | String | Có | JNDI lookup name |
| `methodName` | String | Có | Method name to invoke |
| `parameterTypes` | Array\<String\> | Không | Java parameter types |
| `parameterMappings` | Array\<Object\> | Không | Clipboard → method param mapping |
| `returnMapping` | String | Không | Property để lưu return value |
| `timeout` | Integer | Không | Timeout (ms) |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Parameters | Return Mapping | Test

---

### Yêu Cầu G32: Rule-Connect-Java — Java Class Connector

**Rule Type:** `Rule-Connect-Java`
**Nhóm:** Integration — Java
**Mục đích:** Gọi trực tiếp Java class/method từ BPM workflow. Dùng cho custom business logic viết bằng Java.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Fully qualified Java class name |
| `methodName` | String | Có | Method name |
| `isStatic` | Boolean | Không | Static method? |
| `parameterTypes` | Array\<String\> | Không | Java parameter types |
| `parameterMappings` | Array\<Object\> | Không | Clipboard → param mapping |
| `returnMapping` | String | Không | Property cho return value |
| `exceptionHandling` | ENUM(`THROW`, `LOG_AND_CONTINUE`, `FALLBACK`) | Không | Xử lý exception |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Parameters | Exception Handling | Test

---

### Yêu Cầu G33: Rule-Connect-HBase — HBase Connector

**Rule Type:** `Rule-Connect-HBase`
**Nhóm:** Integration — NoSQL
**Mục đích:** Kết nối Apache HBase cho big data use cases.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `tableName` | String | Có | HBase table name |
| `rowKeyPattern` | String | Có | Row key pattern (VD: `CUST-{ID}`) |
| `columnFamily` | String | Có | Column family |
| `columns` | Array\<Object\> | Không | Column → property mapping |
| `operation` | ENUM(`GET`, `PUT`, `SCAN`, `DELETE`) | Có | Thao tác |
| `scanFilter` | Object | Không | Scan filter config |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Columns | Scan Config | Test

---

### Yêu Cầu G34: Rule-Connect-Cassandra — Cassandra Connector

**Rule Type:** `Rule-Connect-Cassandra`
**Nhóm:** Integration — NoSQL
**Mục đích:** Kết nối Apache Cassandra.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `keyspace` | String | Có | Cassandra keyspace |
| `table` | String | Có | Table name |
| `cqlStatement` | String | Không | CQL query |
| `parameterBindings` | Array\<Object\> | Không | Parameter bindings |
| `consistencyLevel` | ENUM(`ONE`, `QUORUM`, `ALL`, `LOCAL_QUORUM`) | Không | Consistency level |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | CQL Editor | Parameters | Test

---

### Yêu Cầu G35: Rule-Connect-OData — OData Connector

**Rule Type:** `Rule-Connect-OData`
**Nhóm:** Integration — OData
**Mục đích:** Kết nối OData services (Microsoft Dynamics, SAP Gateway).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `serviceUrl` | String | Có | OData service URL |
| `entitySet` | String | Có | Entity set name |
| `operation` | ENUM(`READ`, `CREATE`, `UPDATE`, `DELETE`, `QUERY`) | Có | Thao tác |
| `filter` | String | Không | OData $filter expression |
| `select` | Array\<String\> | Không | $select fields |
| `expand` | Array\<String\> | Không | $expand navigation properties |
| `authProfile` | String | Không | Auth profile reference |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Query Builder | Auth | Response Mapping | Test

---

### Yêu Cầu G36: Rule-Connect-JMS — JMS Connector

**Rule Type:** `Rule-Connect-JMS`
**Nhóm:** Integration — Messaging
**Mục đích:** Gửi message qua Java Message Service.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `destination` | String | Có | Queue/Topic name |
| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Có | Loại destination |
| `messageType` | ENUM(`TEXT`, `MAP`, `BYTES`, `OBJECT`) | Có | Loại message |
| `connectionFactory` | String | Có | JNDI connection factory |
| `messageDataTransform` | String | Không | Data Transform serialize |
| `correlationIdProperty` | String | Không | Property cho correlation ID |
| `replyTo` | String | Không | Reply-to destination |
| `timeToLive` | Integer | Không | TTL (ms) |
| `deliveryMode` | ENUM(`PERSISTENT`, `NON_PERSISTENT`) | Không | Delivery mode |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Message | Advanced | Test

---

### Yêu Cầu G37: Rule-Connect-MQ — IBM MQ Connector

**Rule Type:** `Rule-Connect-MQ`
**Nhóm:** Integration — IBM MQ
**Mục đích:** Kết nối IBM MQ (WebSphere MQ).



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `queueManager` | String | Có | Queue Manager name |
| `queueName` | String | Có | Queue name |
| `channel` | String | Không | MQ channel |
| `host` | String | Không | MQ host |
| `port` | Integer | Không | MQ port |
| `messageFormat` | ENUM(`MQSTR`, `MQHRF2`, `MQCIH`) | Không | Message format |
| `messageDataTransform` | String | Không | Data Transform |
| `correlationId` | String | Không | Correlation ID |
| `replyToQueue` | String | Không | Reply queue |
| `sslCipherSpec` | String | Không | SSL cipher |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Message | SSL | Test

---

### Yêu Cầu G38: Rule-Connect-dotNet — .NET Connector

**Rule Type:** `Rule-Connect-dotNet`
**Nhóm:** Integration — .NET
**Mục đích:** Gọi .NET assembly từ BPM workflow (qua bridge).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `assemblyName` | String | Có | .NET assembly name |
| `className` | String | Có | .NET class name |
| `methodName` | String | Có | Method name |
| `parameterMappings` | Array\<Object\> | Không | Parameter mappings |
| `returnMapping` | String | Không | Return value mapping |
| `bridgeEndpoint` | String | Có | .NET bridge service URL |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Parameters | Test


---

### Yêu Cầu G39: Rule-Service-SOAP — SOAP Service Listener

**Rule Type:** `Rule-Service-SOAP`
**Nhóm:** Integration — Service Exposure
**Mục đích:** Expose endpoint SOAP/WSDL để hệ thống bên ngoài gọi vào BPM platform. Tự động sinh WSDL từ cấu hình.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả service |
| `servicePackage` | String | Có | Tên service package (nhóm logic) |
| `serviceVersion` | String | Có | Phiên bản (VD: `v1`) |
| `primaryPageClass` | String | Có | Class chính xử lý request |
| `executionActivity` | String | Có | Activity xử lý logic |
| `wsdlNamespace` | String | Không | WSDL target namespace |
| `soapAction` | String | Không | SOAPAction header value |
| `requestDataTransform` | String | Không | Data Transform parse request |
| `responseDataTransform` | String | Không | Data Transform build response |
| `faultMapping` | Array\<Object\> | Không | Mapping exception → SOAP Fault |
| `faultMapping[].exceptionType` | String | Có | Loại exception |
| `faultMapping[].faultCode` | String | Có | SOAP fault code |
| `faultMapping[].faultString` | String | Có | SOAP fault message |
| `authentication` | ENUM(`NONE`, `BASIC`, `WS_SECURITY`, `CERTIFICATE`) | Không | Xác thực |
| `mtomEnabled` | Boolean | Không | Bật MTOM cho binary attachments |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Service package, version, class
- Tab 2: **Operations** — SOAP operations, activity mapping
- Tab 3: **Request/Response** — Data transforms, schemas
- Tab 4: **Faults** — Exception → SOAP Fault mapping
- Tab 5: **Security** — Authentication, WS-Security
- Tab 6: **WSDL** — Auto-generated WSDL preview

**Layout Chi Tiết:**

**Tab Definition:**
- `servicePackage` (Text input), `serviceVersion` (Text input)
- `primaryPageClass` (RuleReference picker — chỉ Class)
- `executionActivity` (RuleReference picker — chỉ Activity)

**Tab Operations:**
- Bảng: Operation Name | SOAP Action | Activity
- Nút "+ Add Operation"

**Tab Request/Response:**
- `requestDataTransform` (RuleReference), `responseDataTransform` (RuleReference)
- XML Schema preview (read-only CodeEditor)

**Tab Faults:**
- Bảng editable: Exception Type | Fault Code | Fault String
- Nút "+ Add Fault Mapping"

**Tab Security:**
- `authentication` (Dropdown)
- WS-Security section (hiện khi chọn WS_SECURITY): `usernameToken`, `timestampRequired`, `signatureRequired`
- `mtomEnabled` (Checkbox)

**Tab WSDL:**
- Auto-generated WSDL preview (CodeEditor XML, read-only)
- Nút "Download WSDL", "Copy URL"

**Validation Rules:**
- `servicePackage` + `serviceVersion` phải unique
- `executionActivity` phải tồn tại và thuộc `primaryPageClass`
- Mỗi operation phải có activity mapping

---

### Yêu Cầu G40: Rule-Service-File — File Service Listener

**Rule Type:** `Rule-Service-File`
**Nhóm:** Integration — File Processing
**Mục đích:** Lắng nghe thư mục (directory polling) để tự động xử lý file đến. Dùng cho batch processing, file-based integration.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `listenerName` | String | Có | Tên listener (unique) |
| `sourceDirectory` | String | Có | Thư mục lắng nghe |
| `filePattern` | String | Không | Pattern file (VD: `*.csv`, `order_*.xml`) |
| `processingActivity` | String | Có | Activity xử lý mỗi file |
| `parseRule` | String | Không | Rule-Parse để parse file content |
| `pollingInterval` | Integer | Không | Khoảng thời gian polling (giây), mặc định 60 |
| `archiveDirectory` | String | Không | Thư mục archive sau xử lý |
| `errorDirectory` | String | Không | Thư mục cho file lỗi |
| `maxFilesPerPoll` | Integer | Không | Số file tối đa mỗi lần poll |
| `encoding` | String | Không | File encoding (UTF-8, ISO-8859-1) |
| `deleteAfterProcessing` | Boolean | Không | Xóa file sau khi xử lý thành công |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Listener name, directories
- Tab 2: **File Config** — Pattern, encoding, parse rule
- Tab 3: **Processing** — Activity, polling, batch size
- Tab 4: **Error Handling** — Error directory, retry

**Layout Chi Tiết:**

**Tab Definition:**
- `listenerName` (Text input), `sourceDirectory` (Text + Browse button)
- `archiveDirectory` (Text + Browse), `errorDirectory` (Text + Browse)

**Tab File Config:**
- `filePattern` (Text input với wildcard hints)
- `encoding` (Dropdown: UTF-8, ISO-8859-1, Windows-1252)
- `parseRule` (RuleReference picker — Rule-Parse-*)

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `pollingInterval` (Number input + đơn vị "giây")
- `maxFilesPerPoll` (Number input)
- `deleteAfterProcessing` (Checkbox)

**Tab Error Handling:**
- Error directory config
- Retry policy: max retries, delay between retries

**Validation Rules:**
- `listenerName` phải unique trong tenant
- `sourceDirectory` phải tồn tại và có quyền đọc
- `processingActivity` phải tồn tại

---

### Yêu Cầu G41: Rule-Service-JMS — JMS Service Listener

**Rule Type:** `Rule-Service-JMS`
**Nhóm:** Integration — Messaging
**Mục đích:** Lắng nghe JMS queue/topic để nhận message từ hệ thống bên ngoài. Tự động trigger Activity khi có message mới.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `listenerName` | String | Có | Tên listener |
| `destination` | String | Có | Queue/Topic name |
| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Có | Loại destination |
| `connectionFactory` | String | Có | JNDI connection factory |
| `processingActivity` | String | Có | Activity xử lý message |
| `messageSelector` | String | Không | JMS message selector expression |
| `ackMode` | ENUM(`AUTO_ACKNOWLEDGE`, `CLIENT_ACKNOWLEDGE`, `DUPS_OK_ACKNOWLEDGE`) | Không | Acknowledgment mode |
| `concurrentConsumers` | Integer | Không | Số consumer đồng thời, mặc định 1 |
| `maxConcurrentConsumers` | Integer | Không | Số consumer tối đa |
| `parseRule` | String | Không | Rule-Parse để parse message body |
| `errorQueue` | String | Không | Dead letter queue |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Listener, destination, connection
- Tab 2: **Message** — Selector, parse rule
- Tab 3: **Processing** — Activity, concurrency
- Tab 4: **Error Handling** — DLQ, retry

**Layout Chi Tiết:**

**Tab Definition:**
- `listenerName` (Text), `destination` (Text), `destinationType` (Radio: QUEUE/TOPIC)
- `connectionFactory` (Dropdown — JNDI resources đã cấu hình)

**Tab Message:**
- `messageSelector` (Text input — JMS selector syntax)
- `parseRule` (RuleReference picker)
- `ackMode` (Dropdown)

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `concurrentConsumers` (Number), `maxConcurrentConsumers` (Number)

**Tab Error Handling:**
- `errorQueue` (Text input)
- Retry: max retries, backoff strategy

**Validation Rules:**
- `listenerName` phải unique
- `destination` không được rỗng
- `maxConcurrentConsumers` >= `concurrentConsumers`

---

### Yêu Cầu G42: Rule-Service-MQ — IBM MQ Service Listener

**Rule Type:** `Rule-Service-MQ`
**Nhóm:** Integration — IBM MQ
**Mục đích:** Lắng nghe IBM MQ queue để nhận message. Dùng cho tích hợp với core banking, legacy systems.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `queueManager` | String | Có | Queue Manager name |
| `queueName` | String | Có | Queue name để lắng nghe |
| `channel` | String | Không | MQ channel |
| `host` | String | Không | MQ host |
| `port` | Integer | Không | MQ port |
| `processingActivity` | String | Có | Activity xử lý message |
| `parseRule` | String | Không | Rule-Parse cho message body |
| `correlationIdProperty` | String | Không | Property lưu correlation ID |
| `replyToQueue` | String | Không | Queue gửi response |
| `sslCipherSpec` | String | Không | SSL cipher specification |
| `backoutThreshold` | Integer | Không | Số lần retry trước khi chuyển DLQ |
| `backoutQueue` | String | Không | Dead letter queue |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Queue manager, queue, connection
- Tab 2: **Message** — Parse rule, correlation
- Tab 3: **Reply** — Reply-to queue config
- Tab 4: **SSL** — SSL/TLS configuration
- Tab 5: **Error Handling** — Backout, DLQ

**Layout Chi Tiết:**

**Tab Definition:**
- `queueManager` (Text), `queueName` (Text)
- `host` (Text), `port` (Number), `channel` (Text)

**Tab Message:**
- `processingActivity` (RuleReference picker)
- `parseRule` (RuleReference picker)
- `correlationIdProperty` (PropertyPicker)

**Tab Reply:**
- `replyToQueue` (Text input)
- Response data transform (RuleReference)

**Tab SSL:**
- `sslCipherSpec` (Dropdown — danh sách cipher specs)
- Keystore/Truststore config

**Tab Error Handling:**
- `backoutThreshold` (Number), `backoutQueue` (Text)

**Validation Rules:**
- `queueManager` + `queueName` phải unique
- `processingActivity` phải tồn tại

---

### Yêu Cầu G43: Rule-Service-Email — Email Service Listener

**Rule Type:** `Rule-Service-Email`
**Nhóm:** Integration — Email
**Mục đích:** Lắng nghe email inbox (IMAP/POP3) để tự động tạo Case hoặc trigger workflow khi nhận email mới.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `emailAccount` | String | Có | Email address lắng nghe |
| `protocol` | ENUM(`IMAP`, `POP3`) | Có | Protocol |
| `host` | String | Có | Mail server host |
| `port` | Integer | Có | Mail server port |
| `useSsl` | Boolean | Không | Sử dụng SSL/TLS |
| `processingActivity` | String | Có | Activity xử lý email |
| `pollingInterval` | Integer | Không | Khoảng thời gian polling (giây) |
| `folderName` | String | Không | Folder lắng nghe (mặc định INBOX) |
| `subjectFilter` | String | Không | Filter theo subject (regex) |
| `senderFilter` | String | Không | Filter theo sender |
| `attachmentHandling` | ENUM(`IGNORE`, `SAVE_TO_CASE`, `PARSE`) | Không | Xử lý attachment |
| `markAsRead` | Boolean | Không | Đánh dấu đã đọc sau xử lý |
| `deleteAfterProcessing` | Boolean | Không | Xóa email sau xử lý |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Email account, protocol, server
- Tab 2: **Filters** — Subject, sender filters
- Tab 3: **Processing** — Activity, polling, attachments
- Tab 4: **Test** — Test connection, fetch sample

**Layout Chi Tiết:**

**Tab Definition:**
- `emailAccount` (Text), `protocol` (Radio: IMAP/POP3)
- `host` (Text), `port` (Number), `useSsl` (Checkbox)
- Nút "Test Connection"

**Tab Filters:**
- `folderName` (Text, mặc định "INBOX")
- `subjectFilter` (Text — regex pattern)
- `senderFilter` (Text — email pattern)

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `pollingInterval` (Number + đơn vị "giây")
- `attachmentHandling` (Dropdown)
- `markAsRead` (Checkbox), `deleteAfterProcessing` (Checkbox)

**Tab Test:**
- Nút "Test Connection" — kiểm tra kết nối
- Nút "Fetch Sample" — lấy 5 email mẫu hiển thị preview

**Validation Rules:**
- `emailAccount` phải là email hợp lệ
- `host` + `port` phải kết nối được
- `processingActivity` phải tồn tại

---

### Yêu Cầu G44: Rule-Service-HTTP — HTTP Service Listener (Webhook)

**Rule Type:** `Rule-Service-HTTP`
**Nhóm:** Integration — HTTP
**Mục đích:** Expose HTTP endpoint (webhook) để nhận request từ bên ngoài. Linh hoạt hơn REST Service, hỗ trợ custom content types.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `servicePackage` | String | Có | Service package name |
| `endpointPath` | String | Có | URL path (VD: `/webhook/payment`) |
| `method` | ENUM(`POST`, `PUT`, `GET`, `DELETE`, `PATCH`) | Có | HTTP method |
| `processingActivity` | String | Có | Activity xử lý request |
| `requestContentType` | String | Không | Expected content type |
| `parseRule` | String | Không | Rule-Parse cho request body |
| `responseContentType` | String | Không | Response content type |
| `responseDataTransform` | String | Không | Data Transform build response |
| `authentication` | ENUM(`NONE`, `BASIC`, `TOKEN`, `HMAC`) | Không | Xác thực |
| `hmacSecret` | String | Không | HMAC secret (cho webhook verification) |
| `hmacHeader` | String | Không | Header chứa HMAC signature |
| `rateLimitPerMinute` | Integer | Không | Rate limit |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Package, endpoint, method
- Tab 2: **Request** — Content type, parse rule
- Tab 3: **Response** — Content type, data transform
- Tab 4: **Security** — Auth, HMAC, rate limit
- Tab 5: **Test** — cURL generator, test request

**Layout Chi Tiết:**

**Tab Definition:**
- `servicePackage` (Text), `endpointPath` (Text — bắt đầu `/`)
- `method` (Dropdown), `processingActivity` (RuleReference)

**Tab Request:**
- `requestContentType` (Dropdown: application/json, application/xml, text/plain, multipart/form-data)
- `parseRule` (RuleReference picker)

**Tab Response:**
- `responseContentType` (Dropdown)
- `responseDataTransform` (RuleReference)
- Status code mapping table

**Tab Security:**
- `authentication` (Dropdown)
- HMAC section (hiện khi chọn HMAC): `hmacSecret` (Password input), `hmacHeader` (Text)
- `rateLimitPerMinute` (Number)

**Tab Test:**
- Auto-generated cURL command
- Request body editor
- Nút "Send Test Request"

**Validation Rules:**
- `endpointPath` phải bắt đầu bằng `/`
- `endpointPath` phải unique trong service package
- `processingActivity` phải tồn tại

---

### Yêu Cầu G45: Rule-Service-Java — Java Service Listener

**Rule Type:** `Rule-Service-Java`
**Nhóm:** Integration — Java
**Mục đích:** Expose Java interface để các module nội bộ hoặc custom code gọi vào BPM engine. Dùng cho programmatic integration.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `className` | String | Có | Fully qualified Java class name |
| `methodName` | String | Có | Method name to expose |
| `parameterTypes` | Array\<String\> | Không | Java parameter types |
| `returnType` | String | Không | Java return type |
| `processingActivity` | String | Có | Activity xử lý |
| `parameterMappings` | Array\<Object\> | Không | Java param → Clipboard mapping |
| `parameterMappings[].javaParam` | String | Có | Java parameter name |
| `parameterMappings[].mapTo` | String | Có | Clipboard property |
| `returnMapping` | String | Không | Clipboard property → return value |
| `transactional` | Boolean | Không | Wrap trong transaction |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Class, method, return type
- Tab 2: **Parameters** — Parameter types & mappings
- Tab 3: **Processing** — Activity, transaction
- Tab 4: **Test** — Invoke test

**Layout Chi Tiết:**

**Tab Definition:**
- `className` (Text input), `methodName` (Text input)
- `returnType` (Dropdown: void, String, int, Object, List)

**Tab Parameters:**
- Bảng editable: Java Param | Type | Map To (PropertyPicker)
- Nút "+ Add Parameter"

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `transactional` (Checkbox)

**Tab Test:**
- Form nhập parameter values
- Nút "Invoke"
- Result viewer

**Validation Rules:**
- `className` phải là valid Java class name
- `methodName` phải là valid Java method name
- `processingActivity` phải tồn tại

---

### Yêu Cầu G46: Rule-Service-EJB — EJB Service Listener

**Rule Type:** `Rule-Service-EJB`
**Nhóm:** Integration — Enterprise Java
**Mục đích:** Expose EJB interface để application server khác gọi vào BPM platform qua RMI/IIOP.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `jndiName` | String | Có | JNDI name để expose |
| `interfaceType` | ENUM(`REMOTE`, `LOCAL`) | Có | EJB interface type |
| `processingActivity` | String | Có | Activity xử lý |
| `parameterMappings` | Array\<Object\> | Không | EJB param → Clipboard mapping |
| `returnMapping` | String | Không | Return value mapping |
| `transactionAttribute` | ENUM(`REQUIRED`, `REQUIRES_NEW`, `SUPPORTS`, `NOT_SUPPORTED`) | Không | Transaction attribute |
| `securityRole` | String | Không | Required security role |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — JNDI, interface type
- Tab 2: **Parameters** — Mappings
- Tab 3: **Transaction & Security** — TX attribute, role
- Tab 4: **Test** — Invoke test

**Layout Chi Tiết:**

**Tab Definition:**
- `jndiName` (Text), `interfaceType` (Radio: REMOTE/LOCAL)
- `processingActivity` (RuleReference picker)

**Tab Parameters:**
- Bảng editable: EJB Param | Map To (PropertyPicker)
- Nút "+ Add Parameter"

**Tab Transaction & Security:**
- `transactionAttribute` (Dropdown)
- `securityRole` (RuleReference picker — Role)

**Validation Rules:**
- `jndiName` phải unique
- `processingActivity` phải tồn tại


---

### Yêu Cầu G47: Rule-Map-Structured — Structured Data Mapping (Fixed-Length)

**Rule Type:** `Rule-Map-Structured`
**Nhóm:** Integration — Data Mapping
**Mục đích:** Chuyển đổi dữ liệu từ Clipboard sang định dạng fixed-length record (flat file). Dùng cho tích hợp với hệ thống legacy sử dụng file cố định chiều dài.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `recordLength` | Integer | Có | Chiều dài mỗi record (bytes) |
| `encoding` | String | Không | Encoding (UTF-8, ASCII, EBCDIC) |
| `paddingChar` | String | Không | Ký tự padding, mặc định space |
| `fields` | Array\<Object\> | Có | Danh sách field mappings |
| `fields[].name` | String | Có | Tên field |
| `fields[].offset` | Integer | Có | Vị trí bắt đầu (0-based) |
| `fields[].length` | Integer | Có | Chiều dài field |
| `fields[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`) | Có | Kiểu dữ liệu |
| `fields[].mapFrom` | String | Có | Property reference nguồn |
| `fields[].alignment` | ENUM(`LEFT`, `RIGHT`) | Không | Căn lề |
| `fields[].dateFormat` | String | Không | Format ngày (cho type DATE) |
| `headerRecord` | Object | Không | Cấu hình header record |
| `trailerRecord` | Object | Không | Cấu hình trailer record |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Record length, encoding
- Tab 2: **Field Mapping** — Visual field layout
- Tab 3: **Header/Trailer** — Header & trailer records
- Tab 4: **Preview** — Sample output preview

**Layout Chi Tiết:**

**Tab Definition:**
- `recordLength` (Number input), `encoding` (Dropdown)
- `paddingChar` (Text input — 1 ký tự)

**Tab Field Mapping:**
- Visual ruler hiển thị vị trí byte (0, 10, 20, 30...)
- Bảng editable: Name | Offset | Length | Type | Map From (PropertyPicker) | Alignment
- Nút "+ Add Field"
- Visual preview: hiển thị record layout dạng đồ họa (mỗi field là một block màu)

**Tab Header/Trailer:**
- Header record: bảng field mapping riêng
- Trailer record: bảng field mapping riêng (thường chứa record count, checksum)

**Tab Preview:**
- Sample data input
- Generated fixed-length output preview

**Validation Rules:**
- Tổng chiều dài các fields không được vượt `recordLength`
- Fields không được overlap (offset + length không chồng lấn)
- `offset` + `length` <= `recordLength`

---

### Yêu Cầu G48: Rule-Map-XML — XML Data Mapping

**Rule Type:** `Rule-Map-XML`
**Nhóm:** Integration — Data Mapping
**Mục đích:** Chuyển đổi dữ liệu từ Clipboard sang XML document. Dùng cho SOAP integration, XML-based file export.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootElementName` | String | Có | Tên root element |
| `namespace` | String | Không | XML namespace URI |
| `namespacePrefix` | String | Không | Namespace prefix |
| `schema` | String | Không | XSD schema reference |
| `mappings` | Array\<Object\> | Có | Property → XML element mappings |
| `mappings[].xpath` | String | Có | XPath đích |
| `mappings[].mapFrom` | String | Có | Property reference nguồn |
| `mappings[].type` | ENUM(`ELEMENT`, `ATTRIBUTE`, `CDATA`) | Không | Loại XML node |
| `includeXmlDeclaration` | Boolean | Không | Thêm XML declaration |
| `prettyPrint` | Boolean | Không | Format XML output |
| `cdataSections` | Array\<String\> | Không | Elements wrap trong CDATA |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root element, namespace, schema
- Tab 2: **Mapping** — Property → XPath mapping
- Tab 3: **Options** — Declaration, formatting
- Tab 4: **Preview** — Sample XML output

**Layout Chi Tiết:**

**Tab Definition:**
- `rootElementName` (Text), `namespace` (Text), `namespacePrefix` (Text)
- `schema` (File upload hoặc URL — XSD)

**Tab Mapping:**
- Tree view bên trái: XML structure (từ XSD hoặc manual)
- Bảng bên phải: XPath | Map From (PropertyPicker) | Node Type
- Drag-and-drop từ property tree sang XML tree
- Nút "+ Add Mapping"

**Tab Options:**
- `includeXmlDeclaration` (Checkbox), `prettyPrint` (Checkbox)
- `cdataSections` (Multi-select — chọn elements)

**Tab Preview:**
- Sample XML output (CodeEditor XML, read-only)

**Validation Rules:**
- `rootElementName` phải là valid XML element name
- XPath expressions phải hợp lệ
- Nếu có `schema`, mappings phải conform XSD

---

### Yêu Cầu G49: Rule-Map-JSON — JSON Data Mapping

**Rule Type:** `Rule-Map-JSON`
**Nhóm:** Integration — Data Mapping
**Mục đích:** Chuyển đổi dữ liệu từ Clipboard sang JSON document. Dùng cho REST API integration, JSON file export.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootClass` | String | Có | Class nguồn trên Clipboard |
| `mappingDirection` | ENUM(`CLIPBOARD_TO_JSON`, `JSON_TO_CLIPBOARD`) | Có | Hướng mapping |
| `mappings` | Array\<Object\> | Có | Property → JSON path mappings |
| `mappings[].jsonPath` | String | Có | JSON path đích (VD: `$.customer.name`) |
| `mappings[].mapFrom` | String | Có | Property reference nguồn |
| `mappings[].dataType` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `ARRAY`, `OBJECT`) | Không | JSON data type |
| `nullHandling` | ENUM(`OMIT`, `INCLUDE_NULL`, `EMPTY_STRING`) | Không | Xử lý null values |
| `dateFormat` | String | Không | Format ngày mặc định (ISO 8601) |
| `prettyPrint` | Boolean | Không | Format JSON output |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root class, direction
- Tab 2: **Mapping** — Property ↔ JSON path
- Tab 3: **Options** — Null handling, date format
- Tab 4: **Preview** — Sample JSON output

**Layout Chi Tiết:**

**Tab Definition:**
- `rootClass` (RuleReference picker — Class)
- `mappingDirection` (Radio: Clipboard→JSON / JSON→Clipboard)

**Tab Mapping:**
- Split view: Clipboard properties (tree) | JSON structure (tree)
- Bảng: JSON Path | Map From | Data Type
- Drag-and-drop mapping
- Nút "+ Add Mapping", "Auto-Map" (tự detect từ class properties)

**Tab Options:**
- `nullHandling` (Dropdown), `dateFormat` (Text — pattern)
- `prettyPrint` (Checkbox)

**Tab Preview:**
- Sample JSON output (CodeEditor JSON)

**Validation Rules:**
- `rootClass` phải tồn tại
- JSON paths phải hợp lệ
- Mapping direction phải consistent

---

### Yêu Cầu G50: Rule-Parse-Structured — Structured Data Parser (Fixed-Length)

**Rule Type:** `Rule-Parse-Structured`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file fixed-length record thành Clipboard properties. Ngược lại với Rule-Map-Structured.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `recordLength` | Integer | Có | Chiều dài mỗi record |
| `encoding` | String | Không | File encoding |
| `fields` | Array\<Object\> | Có | Field definitions |
| `fields[].name` | String | Có | Tên field |
| `fields[].offset` | Integer | Có | Vị trí bắt đầu |
| `fields[].length` | Integer | Có | Chiều dài |
| `fields[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`) | Có | Kiểu dữ liệu |
| `fields[].mapTo` | String | Có | Property reference đích |
| `fields[].trimWhitespace` | Boolean | Không | Trim whitespace |
| `fields[].dateFormat` | String | Không | Date format pattern |
| `headerLines` | Integer | Không | Số dòng header bỏ qua |
| `trailerLines` | Integer | Không | Số dòng trailer bỏ qua |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Record length, encoding
- Tab 2: **Field Mapping** — Visual field layout (giống G47 nhưng hướng ngược)
- Tab 3: **Header/Trailer** — Skip lines config
- Tab 4: **Test** — Upload sample file, preview parsed data

**Layout Chi Tiết:**

**Tab Field Mapping:**
- Visual ruler + bảng editable: Name | Offset | Length | Type | Map To (PropertyPicker) | Trim
- Nút "+ Add Field"

**Tab Test:**
- File upload area
- Parsed result table

**Validation Rules:**
- Giống G47: fields không overlap, tổng <= recordLength

---

### Yêu Cầu G51: Rule-Parse-JSON — JSON Parser

**Rule Type:** `Rule-Parse-JSON`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse JSON document thành Clipboard properties. Dùng cho REST API response parsing, JSON file import.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootClass` | String | Có | Class đích trên Clipboard |
| `mappingDirection` | String | Có | Luôn là `JSON_TO_CLIPBOARD` |
| `mappings` | Array\<Object\> | Có | JSON path → Property mappings |
| `mappings[].jsonPath` | String | Có | JSON path nguồn |
| `mappings[].mapTo` | String | Có | Property reference đích |
| `mappings[].dataType` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `ARRAY`, `OBJECT`) | Không | Expected data type |
| `mappings[].defaultValue` | String | Không | Giá trị mặc định nếu path không tồn tại |
| `strictMode` | Boolean | Không | Fail nếu JSON không match schema |
| `arrayHandling` | ENUM(`FIRST_ELEMENT`, `ALL_ELEMENTS`, `PAGE_LIST`) | Không | Xử lý JSON arrays |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root class
- Tab 2: **Mapping** — JSON path → Property
- Tab 3: **Options** — Strict mode, array handling
- Tab 4: **Test** — Paste JSON, preview parsed result

**Layout Chi Tiết:**

**Tab Mapping:**
- JSON tree view (từ sample hoặc schema) bên trái
- Property tree bên phải
- Bảng: JSON Path | Map To | Data Type | Default
- Nút "Auto-Map from Sample"

**Tab Test:**
- JSON input (CodeEditor)
- Nút "Parse"
- Result: bảng Property | Value

**Validation Rules:**
- `rootClass` phải tồn tại
- JSON paths phải hợp lệ

---

### Yêu Cầu G52: Rule-Parse-Excel — Excel Parser

**Rule Type:** `Rule-Parse-Excel`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file Excel (.xlsx, .xls) thành Clipboard properties. Dùng cho bulk import, report data ingestion.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `templateFile` | String | Không | Template Excel file reference |
| `sheetName` | String | Không | Tên sheet (mặc định sheet đầu tiên) |
| `sheetIndex` | Integer | Không | Index sheet (0-based) |
| `headerRow` | Integer | Không | Dòng header (mặc định 1) |
| `mappingRow` | Integer | Có | Dòng bắt đầu data |
| `columns` | Array\<Object\> | Có | Column mappings |
| `columns[].columnIndex` | Integer | Có | Index cột (0-based) hoặc letter (A, B, C) |
| `columns[].columnLetter` | String | Không | Letter cột (A, B, C...) |
| `columns[].mapTo` | String | Có | Property reference đích |
| `columns[].dataType` | ENUM(`STRING`, `NUMBER`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `columns[].dateFormat` | String | Không | Date format |
| `maxRows` | Integer | Không | Số dòng tối đa |
| `stopOnEmptyRow` | Boolean | Không | Dừng khi gặp dòng trống |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Template, sheet config
- Tab 2: **Column Mapping** — Column → Property mapping
- Tab 3: **Options** — Max rows, empty row handling
- Tab 4: **Test** — Upload Excel, preview parsed data

**Layout Chi Tiết:**

**Tab Definition:**
- `templateFile` (File upload), `sheetName` (Text) hoặc `sheetIndex` (Number)
- `headerRow` (Number), `mappingRow` (Number)

**Tab Column Mapping:**
- Excel preview (nếu có template): hiển thị header row
- Bảng editable: Column (Letter/Index) | Header Label | Map To (PropertyPicker) | Data Type
- Nút "+ Add Column", "Auto-Detect from Template"

**Tab Options:**
- `maxRows` (Number), `stopOnEmptyRow` (Checkbox)

**Tab Test:**
- File upload area (.xlsx, .xls)
- Parsed result table (hiển thị 10 dòng đầu)

**Validation Rules:**
- `mappingRow` phải > `headerRow`
- Column indexes không được trùng
- `mapTo` properties phải tồn tại trong target class

---

### Yêu Cầu G53: Rule-Parse-XML — XML Parser

**Rule Type:** `Rule-Parse-XML`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse XML document thành Clipboard properties. Dùng cho SOAP response parsing, XML file import.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootElementName` | String | Có | Root element name |
| `namespace` | String | Không | XML namespace |
| `mappings` | Array\<Object\> | Có | XPath → Property mappings |
| `mappings[].xpath` | String | Có | XPath expression |
| `mappings[].mapTo` | String | Có | Property reference đích |
| `mappings[].dataType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `mappings[].defaultValue` | String | Không | Giá trị mặc định |
| `namespaceBindings` | Array\<Object\> | Không | Namespace prefix bindings |
| `namespaceBindings[].prefix` | String | Có | Prefix |
| `namespaceBindings[].uri` | String | Có | Namespace URI |
| `validationSchema` | String | Không | XSD schema cho validation |
| `stripNamespaces` | Boolean | Không | Bỏ namespace khi parse |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root element, namespace
- Tab 2: **Mapping** — XPath → Property
- Tab 3: **Namespaces** — Namespace bindings
- Tab 4: **Test** — Paste XML, preview parsed result

**Layout Chi Tiết:**

**Tab Definition:**
- `rootElementName` (Text), `namespace` (Text)
- `validationSchema` (File upload — XSD)
- `stripNamespaces` (Checkbox)

**Tab Mapping:**
- XML tree view bên trái (từ sample hoặc XSD)
- Bảng: XPath | Map To (PropertyPicker) | Data Type | Default
- Drag-and-drop từ XML tree sang property
- Nút "+ Add Mapping"

**Tab Namespaces:**
- Bảng editable: Prefix | URI
- Nút "+ Add Namespace"

**Tab Test:**
- XML input (CodeEditor)
- Nút "Parse"
- Result table: Property | Value

**Validation Rules:**
- XPath expressions phải hợp lệ
- Nếu có `validationSchema`, XML phải conform

---

### Yêu Cầu G54: Rule-Parse-Delimited — Delimited File Parser (CSV)

**Rule Type:** `Rule-Parse-Delimited`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file CSV/TSV hoặc bất kỳ delimited file nào thành Clipboard properties. Dùng cho bulk data import.


![Dev Studio — Danh sách Parse Delimited instances](../../../screenshots/219-parse-delimited-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `delimiter` | String | Có | Ký tự phân cách (`,`, `\t`, `|`, `;`) |
| `escapeCharacter` | String | Không | Ký tự escape (thường `"`) |
| `encoding` | String | Không | File encoding |
| `hasHeader` | Boolean | Không | File có header row |
| `fields` | Array\<Object\> | Có | Field mappings |
| `fields[].index` | Integer | Có | Index cột (1-based) |
| `fields[].headerName` | String | Không | Tên header (nếu hasHeader=true) |
| `fields[].mapTo` | String | Có | Property reference đích |
| `fields[].dataType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `fields[].dateFormat` | String | Không | Date format pattern |
| `fields[].trimWhitespace` | Boolean | Không | Trim whitespace |
| `skipLines` | Integer | Không | Số dòng bỏ qua đầu file |
| `maxRecords` | Integer | Không | Số record tối đa |
| `stopOnError` | Boolean | Không | Dừng khi gặp lỗi parse |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Delimiter, encoding, header
- Tab 2: **Field Mapping** — Column → Property
- Tab 3: **Options** — Skip lines, max records, error handling
- Tab 4: **Test** — Upload CSV, preview parsed data

**Layout Chi Tiết:**

**Tab Definition:**
- `delimiter` (Dropdown: Comma, Tab, Pipe, Semicolon, Custom)
- `escapeCharacter` (Text — 1 ký tự)
- `encoding` (Dropdown), `hasHeader` (Checkbox)

**Tab Field Mapping:**
- Nếu có sample file: hiển thị preview 5 dòng đầu
- Bảng editable: Index | Header Name | Map To (PropertyPicker) | Data Type | Date Format | Trim
- Nút "+ Add Field", "Auto-Detect from Sample"

**Tab Options:**
- `skipLines` (Number), `maxRecords` (Number)
- `stopOnError` (Checkbox)

**Tab Test:**
- File upload area (.csv, .tsv, .txt)
- Hoặc paste text area
- Parsed result table

**Validation Rules:**
- `delimiter` phải là 1 ký tự
- Field indexes phải unique và > 0
- `mapTo` properties phải tồn tại


---

### Yêu Cầu G55: Rule-Access-Role-Obj — Role-Based Access Control (RBAC)

**Rule Type:** `Rule-Access-Role-Obj`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa quyền truy cập mức đối tượng (object-level) cho một Access Role trên một Class cụ thể. Kiểm soát ai được đọc/ghi/xóa/chạy trên từng loại dữ liệu.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `accessRole` | String | Có | Tên Access Role (VD: `LoanOfficer`) |
| `appliesToClass` | String | Có | Class áp dụng (VD: `FeCredit-LoanApp-Work`) |
| `permissions.read` | Integer (0-5) | Có | Quyền đọc (0=No, 5=Full) |
| `permissions.write` | Integer (0-5) | Có | Quyền ghi |
| `permissions.delete` | Integer (0-5) | Có | Quyền xóa |
| `permissions.executeActivities` | Integer (0-5) | Không | Quyền chạy Activities |
| `permissions.executeReports` | Integer (0-5) | Không | Quyền chạy Reports |
| `permissions.discover` | Integer (0-5) | Không | Quyền tìm kiếm |
| `propertyFilters` | Array\<Object\> | Không | Giới hạn quyền theo property |
| `propertyFilters[].property` | String | Có | Property name |
| `propertyFilters[].readLevel` | Integer (0-5) | Không | Read level cho property |
| `propertyFilters[].writeLevel` | Integer (0-5) | Không | Write level cho property |
| `conditionWhen` | String | Không | When rule — quyền chỉ áp dụng khi condition true |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Role, class
-

---

### Yêu Cầu G2: Rule-Obj-Property — Trường Dữ Liệu (Property Definition)

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một trường dữ liệu (property/field) gắn với một Class. Tương đương một cột trong bảng DB hoặc một field trên form.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `propertyName` | String | Có | Tên property (VD: `LoanAmount`) |
| `appliesTo` | String | Có | Class chứa property |
| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`, `DATETIME`, `PICKLIST`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Kiểu dữ liệu |
| `uiControl` | String | Không | Control hiển thị (VD: `TextInput`, `CurrencyAmount`, `DatePicker`) |
| `tableType` | ENUM(`SINGLE_VALUE`, `VALUE_LIST`, `VALUE_GROUP`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Cấu trúc lưu trữ |
| `maxLength` | Integer | Không | Độ dài tối đa (cho TEXT) |
| `defaultValue` | String | Không | Giá trị mặc định |
| `required` | Boolean | Không | Bắt buộc nhập |
| `pageClass` | String | Không | Class tham chiếu (cho PAGE/PAGE_LIST) |
| `picklistValues` | Array\<String\> | Không | Danh sách giá trị (cho PICKLIST) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, kiểu dữ liệu, class
- Tab 2: **Display** — UI control, format
- Tab 3: **Validation** — Ràng buộc

**Layout Chi Tiết:**

**Tab Definition:**
- `propertyName` (Text)
- `appliesTo` (ClassPicker)
- `dataType` (Dropdown)
- `tableType` (Dropdown — thay đổi theo dataType)
- `pageClass` (ClassPicker — chỉ hiện khi dataType=PAGE/PAGE_LIST)
- `defaultValue` (Text)

**Tab Display:**
- `uiControl` (Dropdown — lọc theo dataType: TextInput, Dropdown, DatePicker, CurrencyAmount, Checkbox...)
- Format pattern (Text — cho Date/Number)
- Label override (Text)

**Tab Validation:**
- `required` (Checkbox)
- `maxLength` (Number — cho TEXT)
- Min/Max value (Number — cho INTEGER/DECIMAL)
- Regex pattern (Text)
- Custom When rule (WhenRulePicker)

**Validation Rules:**
- `propertyName` phải unique trong `appliesTo` class
- Nếu `dataType` = PAGE/PAGE_LIST thì `pageClass` bắt buộc
- `maxLength` chỉ áp dụng cho TEXT

---

### Yêu Cầu G3: Rule-Declare-Pages — Data Page (Data Virtualization)

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa Data Page — cơ chế cache và virtualization dữ liệu. Data Page tự động load dữ liệu từ nguồn (REST, SQL, Activity) và cache theo scope.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Data Page (VD: `D_CustomerList`) |
| `structure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | Cấu trúc trả về |
| `objectClass` | String | Có | Class của dữ liệu |
| `scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`) | Có | Phạm vi cache |
| `refreshStrategy.type` | ENUM(`RELOAD_IF_OLDER_THAN`, `RELOAD_ONCE_PER_INTERACTION`, `DO_NOT_RELOAD`) | Có | Chiến lược refresh |
| `refreshStrategy.minutes` | Integer | Không | Thời gian cache (phút) |
| `dataSource.type` | ENUM(`REST_CONNECTOR`, `SQL_CONNECTOR`, `ACTIVITY`, `DATA_TRANSFORM`, `REPORT_DEFINITION`) | Có | Loại nguồn dữ liệu |
| `dataSource.connectorName` | String | Không | Tên connector/activity |
| `dataSource.requestDataTransform` | String | Không | DataTransform chuẩn bị request |
| `dataSource.responseDataTransform` | String | Không | DataTransform xử lý response |
| `parameters` | Array\<Object\> | Không | Tham số đầu vào |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, structure, class, scope
- Tab 2: **Data Source** — Nguồn dữ liệu
- Tab 3: **Parameters** — Tham số
- Tab 4: **Load Management** — Refresh strategy

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text — prefix `D_` tự động)
- `structure` (Radio: Page / Page List)
- `objectClass` (ClassPicker)
- `scope` (Dropdown: Thread, Requestor, Node)

**Tab Data Source:**
- `dataSource.type` (Radio buttons — mỗi loại hiện form khác nhau)
- REST: `connectorName` (ConnectorPicker), request/response DataTransform
- SQL: `connectorName` (SQLConnectorPicker)
- Activity: `activityName` (ActivityPicker)
- Report: `reportName` (ReportPicker)

**Tab Parameters:**
- Bảng editable: Name | Type | Required | Default Value
- Nút "+ Add Parameter"

**Tab Load Management:**
- `refreshStrategy.type` (Dropdown)
- `refreshStrategy.minutes` (Number — chỉ hiện khi type=RELOAD_IF_OLDER_THAN)

**Validation Rules:**
- `name` phải bắt đầu bằng `D_`
- `objectClass` phải tồn tại
- `dataSource` phải có ít nhất connector hoặc activity

---

### Yêu Cầu G4: Rule-Obj-CaseType — Định Nghĩa Vòng Đời Case

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Case Management
**Mục đích:** Định nghĩa blueprint vòng đời của một Case — bao gồm Stages, Processes, Steps, status mapping. Đây là rule quan trọng nhất trong BPM.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Case Type (VD: `Work-Loan`) |
| `stages` | Array\<Object\> | Có | Danh sách Stages |
| `stages[].id` | String | Có | ID stage |
| `stages[].name` | String | Có | Tên stage |
| `stages[].transitionType` | ENUM(`AUTO`, `MANUAL`, `CONDITIONAL`) | Có | Loại chuyển tiếp |
| `stages[].processes` | Array\<Object\> | Có | Processes trong stage |
| `stages[].processes[].name` | String | Có | Tên process |
| `stages[].processes[].flowRule` | String | Có | Flow rule thực thi |
| `stages[].processes[].executionMode` | ENUM(`SEQUENTIAL`, `PARALLEL`) | Không | Chế độ chạy |
| `caseStatusMap` | Array\<String\> | Có | Danh sách status hợp lệ |
| `caseIdPrefix` | String | Không | Prefix cho Case ID (VD: `C-`) |
| `defaultSLA` | String | Không | SLA mặc định |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Workflow** — Visual pipeline designer (Stages → Processes → Steps)
- Tab 2: **Data Model** — Properties gắn với Case
- Tab 3: **Views** — Form builder cho các Steps
- Tab 4: **Settings** — SLA, Audit, Routing mặc định

**Layout Chi Tiết:**

**Tab Workflow (Giao diện chính):**
- **Life cycle canvas:** Kanban ngang, cuộn ngang
- **Stages:** Cột lớn, tiêu đề + loại chuyển tiếp, menu context (⋮)
- **Processes:** Bên trong Stage, xếp dọc, header hiển thị tên
- **Steps:** Card nhỏ trong Process, icon theo loại (👤 Assignment, ⚙️ Automation, ✅ Approval)
- Nút "+ Add Stage" cuối cùng bên phải
- Nút "+ Add Step" dưới mỗi Process
- **Context Panel (Right Drawer):** Click Stage/Process/Step → panel trượt ra cấu hình chi tiết

**Tab Data Model:**
- Bảng: Field Name | Type | ID | Required | Options
- Nút "+ Add Field"

**Tab Views:**
- Form Builder kéo thả
- Chọn fields hiển thị, Read-only/Required/Optional

**Tab Settings:**
- Case ID prefix, Default SLA, Audit toggle, Locking mode

**Validation Rules:**
- Phải có ít nhất 1 Stage
- Mỗi Stage phải có ít nhất 1 Process
- `caseStatusMap` phải bao gồm `New` và ít nhất 1 `Resolved-*`
- Status phải theo convention: New, Open, Pending-*, Resolved-*

---

### Yêu Cầu G5: Rule-Obj-Flow — Sơ Đồ Luồng BPMN

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Logic
**Mục đích:** Định nghĩa sơ đồ luồng xử lý (BPMN-like) — gồm các shapes (Start, Assignment, Decision, Subprocess, End) và connectors. Mỗi Process trong CaseType tham chiếu đến một Flow.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Flow |
| `caseTypeId` | String | Có | Case Type sở hữu |
| `startShape` | String | Có | ID shape bắt đầu |
| `shapes` | Array\<Object\> | Có | Danh sách shapes |
| `shapes[].id` | String | Có | ID shape |
| `shapes[].type` | ENUM(`START`, `END`, `ASSIGNMENT`, `DECISION`, `SUBPROCESS`, `UTILITY`, `SPLIT_JOIN`, `SPLIT_FOR_EACH`, `NOTIFY`, `WAIT`) | Có | Loại shape |
| `shapes[].coordinates` | Object{x,y} | Có | Vị trí trên canvas |
| `shapes[].router` | Object | Không | Routing config (cho ASSIGNMENT) |
| `shapes[].flowAction` | String | Không | FlowAction gắn với shape |
| `shapes[].sla` | String | Không | SLA rule |
| `shapes[].whenRule` | String | Không | Condition (cho DECISION) |
| `connectors` | Array\<Object\> | Có | Kết nối giữa shapes |
| `connectors[].id` | String | Có | ID connector |
| `connectors[].from` | String | Có | Shape nguồn |
| `connectors[].to` | String | Có | Shape đích |
| `connectors[].whenRule` | String | Không | Condition trên connector |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Diagram** — Visual BPMN canvas (kéo thả)
- Tab 2: **Properties** — Chi tiết shape đang chọn
- Tab 3: **Connectors** — Danh sách kết nối

**Layout Chi Tiết:**

**Tab Diagram (Giao diện chính):**
- Canvas SVG/HTML5 Canvas — kéo thả shapes
- Toolbar bên trái: Start, End, Assignment, Decision, Subprocess, Utility, Split/Join, Notify, Wait
- Kéo connector giữa 2 shapes
- Zoom in/out, Pan, Grid snap
- Mini-map góc phải dưới

**Tab Properties (Context Panel):**
- Hiện khi click shape trên canvas
- ASSIGNMENT: FlowAction picker, Router config (Worklist/Workbasket/Skill-based), SLA picker
- DECISION: When rule picker, connector labels (True/False)
- SUBPROCESS: Flow picker (chọn sub-flow)
- UTILITY: Activity picker

**Validation Rules:**
- Phải có đúng 1 START shape
- Phải có ít nhất 1 END shape
- Mọi shape phải reachable từ START
- DECISION phải có ít nhất 2 connectors ra (True/False)
- Không được có orphan shapes (không kết nối)

---

### Yêu Cầu G6: Rule-Obj-FlowAction — Hành Động Trong Assignment

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process & Logic
**Mục đích:** Định nghĩa hành động mà user thực hiện tại một Assignment step — bao gồm form hiển thị (Section), pre/post processing, và action buttons.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên FlowAction |
| `sectionName` | String | Có | Section (form) hiển thị |
| `preProcessing.dataTransform` | String | Không | DataTransform chạy trước khi hiện form |
| `preProcessing.activity` | String | Không | Activity chạy trước |
| `postProcessing.dataTransform` | String | Không | DataTransform chạy sau submit |
| `postProcessing.activity` | String | Không | Activity chạy sau |
| `actionButtons` | Array\<Object\> | Có | Danh sách nút hành động |
| `actionButtons[].label` | String | Có | Nhãn nút |
| `actionButtons[].action` | ENUM(`SUBMIT`, `REJECT`, `SAVE`, `CANCEL`, `CUSTOM`) | Có | Loại action |
| `actionButtons[].customActivity` | String | Không | Activity cho CUSTOM action |
| `validateForm` | Boolean | Không | Validate form trước submit |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Section, pre/post processing
- Tab 2: **Action Buttons** — Cấu hình nút
- Tab 3: **Validation** — Form validation rules

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `sectionName` (SectionPicker — dropdown + preview)
- Pre-Processing: `dataTransform` (DataTransformPicker), `activity` (ActivityPicker)
- Post-Processing: `dataTransform` (DataTransformPicker), `activity` (ActivityPicker)

**Tab Action Buttons:**
- Bảng editable: Label | Action Type | Custom Activity | Icon
- Nút "+ Add Button"
- Drag-and-drop để sắp xếp thứ tự

**Tab Validation:**
- `validateForm` (Checkbox)
- Custom validate rule (ValidateRulePicker)

**Validation Rules:**
- `sectionName` phải tồn tại
- Phải có ít nhất 1 action button
- Nếu action=CUSTOM thì `customActivity` bắt buộc

---

### Yêu Cầu G7: Rule-Obj-Activity — Mã Xử Lý Tuần Tự

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Logic
**Mục đích:** Định nghĩa chuỗi các bước xử lý tuần tự (steps) — tương đương một hàm/method. Mỗi step gọi một method (Property-Set, Obj-Save, Connect-REST, v.v.).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Activity |
| `parameters` | Array\<Object\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`, `PAGE`) | Có | Kiểu |
| `parameters[].required` | Boolean | Không | Bắt buộc |
| `steps` | Array\<Object\> | Có | Danh sách steps |
| `steps[].stepId` | String | Có | ID step |
| `steps[].method` | String | Có | Method gọi (VD: `Property-Set`, `Obj-Save`, `Connect-REST`) |
| `steps[].params` | Object | Không | Tham số cho method |
| `steps[].whenRule` | String | Không | Condition — chỉ chạy khi true |
| `steps[].jumpCondition.onException` | ENUM(`STOP`, `JUMP_TO_LATER_STEP`, `CONTINUE`) | Không | Xử lý lỗi |
| `steps[].jumpCondition.step` | String | Không | Step nhảy đến khi lỗi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Parameters** — Khai báo tham số
- Tab 2: **Steps** — Bảng steps (dạng spreadsheet)
- Tab 3: **Pages & Classes** — Clipboard pages sử dụng

**Layout Chi Tiết:**

**Tab Parameters:**
- Bảng editable: Name | Type | Required | Description
- Nút "+ Add Parameter"

**Tab Steps (Giao diện chính):**
- Bảng dạng spreadsheet:
  | Step | Method | When | Step Page | Params | Jump On Exception |
- Mỗi row là 1 step, click để mở chi tiết
- Method dropdown: Property-Set, Obj-Save, Obj-Open, Connect-REST, Call-Activity, Page-New, Page-Remove...
- Params: dynamic form theo method đã chọn
- Drag-and-drop để sắp xếp steps

**Tab Pages & Classes:**
- Bảng: Page Name | Class | Access Mode (Read/Write)
- Khai báo các Clipboard pages mà Activity sử dụng

**Validation Rules:**
- Phải có ít nhất 1 step
- `method` phải là method hợp lệ
- Jump target step phải tồn tại

---

### Yêu Cầu G8: Rule-Declare-DecisionTable — Bảng Quyết Định

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Mục đích:** Bảng quyết định dạng ma trận — đánh giá nhiều conditions và trả về kết quả. Dùng cho business rules như xác định mức rủi ro, lãi suất, phân loại khách hàng.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Decision Table |
| `evaluationStrategy` | ENUM(`FIRST_HIT`, `ALL_HITS`, `WEIGHTED`) | Có | Chiến lược đánh giá |
| `conditions` | Array\<Object\> | Có | Cột điều kiện |
| `conditions[].column` | String | Có | Property tham chiếu |
| `conditions[].operator` | ENUM(`=`, `!=`, `<`, `>`, `<=`, `>=`, `IN`, `BETWEEN`, `IS_TRUE`, `IS_FALSE`) | Có | Toán tử |
| `conditions[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`) | Có | Kiểu dữ liệu |
| `resultsColumn` | String | Có | Tên property kết quả |
| `rows` | Array\<Object\> | Có | Các hàng quyết định |
| `rows[].conditions` | Array | Có | Giá trị điều kiện cho mỗi cột |
| `rows[].return` | String | Có | Giá trị trả về |
| `defaultReturn` | String | Không | Giá trị mặc định nếu không match |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, strategy
- Tab 2: **Table** — Ma trận quyết định (dạng spreadsheet)
- Tab 3: **Test** — Nhập giá trị test, xem kết quả

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `evaluationStrategy` (Radio: First Hit / All Hits / Weighted)
- `resultsColumn` (PropertyPicker)

**Tab Table (Giao diện chính):**
- Spreadsheet-like grid:
  - Header row: Condition columns + Result column
  - Mỗi condition column: Property picker + Operator dropdown
  - Data rows: giá trị điều kiện + giá trị trả về
- Nút "+ Add Row", "+ Add Condition Column"
- Default row ở cuối (otherwise)
- Drag-and-drop để sắp xếp rows (ưu tiên)

**Tab Test:**
- Form nhập giá trị cho mỗi condition property
- Nút "Evaluate"
- Hiển thị: matched row(s) + result

**Validation Rules:**
- Phải có ít nhất 1 condition column
- Phải có ít nhất 1 row
- Condition values phải compatible với data type
- Nếu FIRST_HIT, rows không nên overlap (warning)

---

### Yêu Cầu G9: Rule-Declare-DecisionTree — Cây Quyết Định

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision & Logic
**Mục đích:** Cây quyết định dạng if-then-else lồng nhau — trực quan hơn Decision Table cho logic phân nhánh phức tạp.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Decision Tree |
| `rootNode` | Object | Có | Node gốc |
| `rootNode.property` | String | Có | Property đánh giá |
| `rootNode.operator` | ENUM(`=`, `!=`, `<`, `>`, `<=`, `>=`, `IN`, `BETWEEN`, `IS_TRUE`) | Có | Toán tử |
| `rootNode.value` | Any | Có | Giá trị so sánh |
| `rootNode.ifTrue` | Object | Có | Nhánh true (return hoặc node con) |
| `rootNode.ifFalse` | Object | Có | Nhánh false (return hoặc node con) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tree** — Visual tree editor
- Tab 2: **Test** — Nhập giá trị, trace qua cây

**Layout Chi Tiết:**

**Tab Tree (Giao diện chính):**
- Tree visualization dạng top-down hoặc left-right
- Mỗi node: Property picker + Operator + Value
- Nhánh True (xanh) / False (đỏ)
- Leaf nodes: Return value (text input)
- Click node để edit inline
- Right-click: Add child, Delete, Convert to leaf
- Nút "+ Add Branch" trên mỗi leaf

**Tab Test:**
- Form nhập giá trị cho các properties
- Nút "Evaluate"
- Highlight path đã đi qua trên cây
- Hiển thị kết quả cuối cùng

**Validation Rules:**
- Mọi nhánh phải kết thúc bằng return value (không có dead-end)
- Property phải tồn tại trong context class
- Value phải compatible với property data type

---

### Yêu Cầu G10: Rule-Obj-When — Quy Tắc Boolean (Condition Rule)

**Rule Type:** `Rule-Obj-When`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa một điều kiện boolean — kết hợp nhiều conditions bằng AND/OR/NOT. Dùng làm guard condition trong Flow, Decision Table, Access Control.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên When rule |
| `logicString` | String | Có | Biểu thức logic (VD: `A AND (B OR C)`) |
| `conditions` | Object | Có | Map condition ID → definition |
| `conditions.<ID>.property` | String | Có | Property tham chiếu |
| `conditions.<ID>.operator` | ENUM(`==`, `!=`, `<`, `>`, `<=`, `>=`, `IN`, `IS_NULL`, `IS_NOT_NULL`, `STARTS_WITH`, `CONTAINS`) | Có | Toán tử |
| `conditions.<ID>.value` | Any | Có | Giá trị so sánh |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Logic builder
- Tab 2: **Test** — Nhập giá trị, đánh giá

**Layout Chi Tiết:**

**Tab Definition (Giao diện chính):**
- Logic string editor: `A AND (B OR C)` — editable text
- Bảng conditions:
  | ID | Property (PropertyPicker) | Operator (Dropdown) | Value (Text/Picker) |
- Nút "+ Add Condition"
- Visual preview: hiển thị logic tree dạng đồ họa
- Auto-validate logic string syntax

**Tab Test:**
- Form nhập giá trị cho mỗi property
- Nút "Evaluate"
- Hiển thị: từng condition (True/False) + kết quả tổng

**Validation Rules:**
- `logicString` phải hợp lệ (balanced parentheses, valid operators)
- Mọi condition ID trong `logicString` phải có definition
- Property phải tồn tại

---

### Yêu Cầu G11: Rule-Declare-Expressions — Tính Toán Tự Động (Declare Expression)

**Rule Type:** `Rule-Declare-Expressions`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Định nghĩa biểu thức tính toán tự động — khi property nguồn thay đổi, property đích tự động cập nhật (forward chaining). Tương đương computed field.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `targetProperty` | String | Có | Property đích được tính toán |
| `calculationContext` | ENUM(`FORWARD_CHAINING`, `BACKWARD_CHAINING`) | Có | Chiều tính toán |
| `expression` | String | Có | Biểu thức (VD: `.Quantity * .UnitPrice * (1 - .DiscountPercent)`) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Target property, expression

**Layout Chi Tiết:**

**Tab Definition:**
- `targetProperty` (PropertyPicker)
- `calculationContext` (Radio: Forward Chaining / Backward Chaining)
- `expression` (Code editor với autocomplete property names)
- Preview: hiển thị danh sách properties tham chiếu trong expression
- Nút "Validate Expression"

**Validation Rules:**
- `expression` phải hợp lệ (syntax check)
- Properties trong expression phải tồn tại
- Không được tạo circular dependency (A depends on B depends on A)

---

### Yêu Cầu G12: Rule-Obj-MapValue — Ma Trận Giá Trị (Map Value)

**Rule Type:** `Rule-Obj-MapValue`
**Nhóm:** Decision & Logic
**Mục đích:** Ma trận tra cứu 1D hoặc 2D — nhập row/column key, trả về giá trị tương ứng. Dùng cho bảng lãi suất, phí, mapping code.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Map Value |
| `rowInput` | String | Có | Property cho row key |
| `colInput` | String | Không | Property cho column key (2D) |
| `matrix` | Object | Có | Ma trận giá trị {rowKey: {colKey: value}} |
| `default` | Any | Không | Giá trị mặc định |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Row/Column inputs
- Tab 2: **Matrix** — Bảng giá trị (spreadsheet)
- Tab 3: **Test** — Tra cứu thử

**Layout Chi Tiết:**

**Tab Definition:**
- `rowInput` (PropertyPicker)
- `colInput` (PropertyPicker — optional, bỏ trống = 1D)
- `default` (Text)

**Tab Matrix (Giao diện chính):**
- Spreadsheet grid:
  - 1D: 2 cột (Key | Value)
  - 2D: Row keys × Column keys → values
- Nút "+ Add Row", "+ Add Column" (2D)
- Import từ CSV/Excel

**Tab Test:**
- Nhập row key (+ column key nếu 2D)
- Nút "Lookup"
- Hiển thị kết quả

**Validation Rules:**
- Row keys phải unique
- Nếu 2D, column keys phải unique
- Matrix không được rỗng

---

### Yêu Cầu G13: Rule-Obj-DataTransform — Chuyển Đổi Dữ Liệu

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Processing
**Mục đích:** Định nghĩa chuỗi các phép gán/chuyển đổi dữ liệu — set property values, copy pages, call other transforms. Dùng cho data mapping, initialization, response processing.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên DataTransform |
| `appliesTo` | String | Có | Class áp dụng |
| `actions` | Array\<Object\> | Có | Danh sách actions |
| `actions[].type` | ENUM(`SET`, `REMOVE`, `APPEND`, `UPDATE_PAGE`, `CALL_DATA_TRANSFORM`, `APPLY_DATA_TRANSFORM`, `FOR_EACH`) | Có | Loại action |
| `actions[].target` | String | Có | Property đích |
| `actions[].source` | String | Không | Giá trị nguồn (property ref hoặc literal) |
| `actions[].relation` | ENUM(`EQUAL_TO`, `ADD_TO`, `SUBTRACT_FROM`) | Không | Phép toán |
| `actions[].whenRule` | String | Không | Condition |
| `parameters` | Array\<Object\> | Không | Tham số đầu vào |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, class
- Tab 2: **Actions** — Bảng actions (spreadsheet)
- Tab 3: **Parameters** — Tham số
- Tab 4: **Test** — Chạy thử với sample data

**Layout Chi Tiết:**

**Tab Actions (Giao diện chính):**
- Bảng dạng spreadsheet:
  | # | Action Type | Target | Relation | Source | When |
- Action Type dropdown: Set, Remove, Append, Update Page, Call DataTransform, For Each
- Target: PropertyPicker
- Source: PropertyPicker hoặc literal text
- Nút "+ Add Action"
- Drag-and-drop sắp xếp
- Indent cho nested actions (For Each, conditional blocks)

**Tab Parameters:**
- Bảng: Name | Type | Required | Default

**Tab Test:**
- JSON editor: nhập clipboard data mẫu
- Nút "Execute"
- Hiển thị clipboard sau transform (diff view)

**Validation Rules:**
- Phải có ít nhất 1 action
- Target properties phải tồn tại trong `appliesTo` class
- Nested DataTransform calls không được circular

---

### Yêu Cầu G14: Rule-Declare-Trigger — Trigger Khi Lưu DB

**Rule Type:** `Rule-Declare-Trigger`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Kích hoạt hành động khi dữ liệu được lưu vào DB — tương đương database trigger nhưng ở application level. Dùng cho audit logging, notification, cascade updates.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Trigger |
| `appliesTo` | String | Có | Class áp dụng |
| `triggerWhen` | ENUM(`SAVED`, `DELETED`, `CREATED`) | Có | Thời điểm kích hoạt |
| `condition.property` | String | Không | Property theo dõi |
| `condition.hasChanged` | Boolean | Không | Chỉ trigger khi property thay đổi |
| `action.activity` | String | Có | Activity thực thi |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Class, trigger event, condition, action

**Layout Chi Tiết:**

**Tab Definition:**
- `appliesTo` (ClassPicker)
- `triggerWhen` (Dropdown: Saved, Deleted, Created)
- Condition section:
  - `condition.property` (PropertyPicker — optional)
  - `condition.hasChanged` (Checkbox — "Only when property has changed")
- Action section:
  - `action.activity` (ActivityPicker)
- `description` (TextArea)

**Validation Rules:**
- `appliesTo` và `action.activity` bắt buộc
- Activity phải tồn tại
- Nếu `condition.hasChanged` = true thì `condition.property` bắt buộc

---

### Yêu Cầu G15: Rule-Declare-Onchange — Trigger Khi Property Thay Đổi (Clipboard)

**Rule Type:** `Rule-Declare-Onchange`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Kích hoạt hành động khi property thay đổi trên Clipboard (in-memory) — khác với Trigger (chỉ khi save DB). Dùng cho real-time recalculation, UI refresh.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Onchange rule |
| `propertiesToWatch` | Array\<String\> | Có | Danh sách properties theo dõi |
| `action.activity` | String | Có | Activity thực thi khi thay đổi |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Properties to watch, action

**Layout Chi Tiết:**

**Tab Definition:**
- `propertiesToWatch` (Multi-select PropertyPicker)
- `action.activity` (ActivityPicker)
- `description` (TextArea)
- Preview: "Khi bất kỳ property nào trong danh sách thay đổi → chạy Activity X"

**Validation Rules:**
- Phải có ít nhất 1 property trong `propertiesToWatch`
- Activity phải tồn tại

---

### Yêu Cầu G16: Rule-Declare-Index — Đánh Chỉ Mục Tự Động

**Rule Type:** `Rule-Declare-Index`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Tự động đánh chỉ mục (index) từ embedded page/page list sang bảng index riêng — cho phép tìm kiếm nhanh dữ liệu lồng nhau.


![Dev Studio — Danh sách Distinct Value Index instances](../../../screenshots/150-distinct-value-index-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Index rule |
| `appliesTo` | String | Có | Class nguồn |
| `sourcePageOrList` | String | Có | Page/PageList chứa dữ liệu cần index |
| `indexClass` | String | Có | Class đích (bảng index) |
| `propertyMappings` | Array\<Object\> | Có | Mapping source → index |
| `propertyMappings[].source` | String | Có | Property nguồn |
| `propertyMappings[].target` | String | Có | Property đích trong index class |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Source class, index class
- Tab 2: **Mappings** — Property mappings

**Layout Chi Tiết:**

**Tab Definition:**
- `appliesTo` (ClassPicker)
- `sourcePageOrList` (PropertyPicker — chỉ hiện PAGE/PAGE_LIST)
- `indexClass` (ClassPicker)

**Tab Mappings:**
- Bảng: Source Property (PropertyPicker) | Target Property (PropertyPicker)
- Nút "+ Add Mapping"

**Validation Rules:**
- Source properties phải tồn tại trong `appliesTo`
- Target properties phải tồn tại trong `indexClass`

---

### Yêu Cầu G17: Rule-Declare-CaseMatch — Phát Hiện Case Trùng Lặp

**Rule Type:** `Rule-Declare-CaseMatch`
**Nhóm:** Case Management — Deduplication
**Mục đích:** Định nghĩa quy tắc phát hiện Case trùng lặp — kết hợp must-match (bắt buộc khớp) và weighted-match (khớp theo trọng số) với ngưỡng threshold.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên CaseMatch rule |
| `appliesTo` | String | Có | Case Type áp dụng |
| `mustMatch` | Array\<Object\> | Không | Conditions bắt buộc khớp |
| `mustMatch[].property` | String | Có | Property so sánh |
| `mustMatch[].operator` | ENUM(`==`, `STARTS_WITH`, `CONTAINS`, `SOUNDEX`) | Có | Toán tử |
| `weightedMatch` | Array\<Object\> | Không | Conditions khớp theo trọng số |
| `weightedMatch[].property` | String | Có | Property so sánh |
| `weightedMatch[].weight` | Integer (0-100) | Có | Trọng số |
| `weightedMatch[].operator` | ENUM(`==`, `STARTS_WITH`, `CONTAINS`, `SOUNDEX`) | Có | Toán tử |
| `threshold` | Integer (0-100) | Có | Ngưỡng tổng trọng số để coi là trùng |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Must Match** — Conditions bắt buộc
- Tab 2: **Weighted Match** — Conditions có trọng số
- Tab 3: **Settings** — Threshold

**Layout Chi Tiết:**

**Tab Must Match:**
- Bảng: Property (PropertyPicker) | Operator (Dropdown)
- Nút "+ Add Condition"
- Tooltip: "Tất cả conditions phải khớp"

**Tab Weighted Match:**
- Bảng: Property (PropertyPicker) | Operator (Dropdown) | Weight (Slider 0-100)
- Nút "+ Add Condition"
- Tổng weight hiển thị real-time
- Tooltip: "Tổng weight ≥ threshold → coi là trùng"

**Tab Settings:**
- `threshold` (Slider 0-100 với label)
- Preview: "Case được coi là trùng khi tổng weighted score ≥ {threshold}"

**Validation Rules:**
- Phải có ít nhất 1 condition (mustMatch hoặc weightedMatch)
- Tổng weight của weightedMatch nên = 100 (warning nếu khác)
- `threshold` phải > 0

---

### Yêu Cầu G18: Rule-HTML-Section — Form Layout (Section)

**Rule Type:** `Rule-HTML-Section`
**Nhóm:** User Interface — Constellation DX
**Mục đích:** Định nghĩa layout form — bao gồm các fields, controls, layout containers. Đây là building block chính cho UI trong Pega.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Section |
| `appliesTo` | String | Có | Class áp dụng |
| `rootLayout.type` | ENUM(`OneColumnLayout`, `TwoColumnLayout`, `ThreeColumnLayout`, `InlineGrid`, `RepeatingDynamicLayout`, `TabLayout`) | Có | Loại layout gốc |
| `rootLayout.children` | Array\<Object\> | Có | Danh sách children |
| `rootLayout.children[].type` | ENUM(`Field`, `Section`, `Button`, `Label`, `Divider`, `Layout`) | Có | Loại child |
| `rootLayout.children[].control` | String | Không | UI control (cho Field) |
| `rootLayout.children[].propertyReference` | String | Không | Property binding (cho Field) |
| `rootLayout.children[].label` | String | Không | Label hiển thị |
| `rootLayout.children[].required` | Boolean | Không | Bắt buộc |
| `rootLayout.children[].readOnly` | Boolean | Không | Chỉ đọc |
| `rootLayout.children[].validationRule` | String | Không | Validate rule |
| `rootLayout.children[].visibility` | Object | Không | Điều kiện hiển thị |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Design** — Visual form builder (kéo thả)
- Tab 2: **Preview** — Xem trước form

**Layout Chi Tiết:**

**Tab Design (Giao diện chính — Form Builder):**
- **Toolbar trái:** Palette các controls: TextInput, Dropdown, DatePicker, Checkbox, RadioGroup, TextArea, FileUpload, Currency, Phone, Email, URL, RichText
- **Canvas giữa:** Kéo thả controls vào layout
- **Properties panel phải:** Khi click control → hiện cấu hình:
  - Property binding (PropertyPicker)
  - Label, Placeholder
  - Required, ReadOnly, Disabled
  - Visibility condition (WhenRulePicker)
  - Validation rule
  - CSS class override
- Layout options: 1-column, 2-column, 3-column, Tab layout
- Nested sections: kéo Section vào Section
- Repeating layout: cho Page List properties

**Tab Preview:**
- Render form với sample data
- Toggle: Desktop / Tablet / Mobile view

**Validation Rules:**
- Mỗi Field phải có `propertyReference`
- Property phải tồn tại trong `appliesTo` class
- Layout phải có ít nhất 1 child

---

### Yêu Cầu G19: Rule-HTML-Harness — Khung Bao Bọc Màn Hình

**Rule Type:** `Rule-HTML-Harness`
**Nhóm:** User Interface — Constellation DX
**Mục đích:** Định nghĩa khung bao bọc (harness) cho màn hình — chứa header, footer, navigation, và vùng content chính (Section). Các loại: Perform (xử lý), Review (xem), Confirm (xác nhận), New (tạo mới).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Harness |
| `type` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `RESOLVE`, `CUSTOM`) | Có | Loại harness |
| `scripts` | Array\<String\> | Không | JS files đính kèm |
| `stylesheets` | Array\<String\> | Không | CSS files đính kèm |
| `content.type` | String | Có | Loại content (thường là "Section") |
| `content.sectionName` | String | Có | Section chính hiển thị |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Loại harness, section chính
- Tab 2: **Resources** — Scripts, stylesheets

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `type` (Dropdown: Perform, Review, Confirm, New, Resolve, Custom)
- `content.sectionName` (SectionPicker)
- Preview thumbnail

**Tab Resources:**
- Scripts: danh sách file JS, nút "+ Add Script"
- Stylesheets: danh sách file CSS, nút "+ Add Stylesheet"

**Validation Rules:**
- `content.sectionName` phải tồn tại
- `type` phải hợp lệ

---

### Yêu Cầu G20: Rule-UI-Theme — Design System / Theme

**Rule Type:** `Rule-UI-Theme`
**Nhóm:** User Interface — Theming
**Mục đích:** Định nghĩa theme (design system) — bao gồm design tokens (colors, fonts, spacing) và component overrides. Áp dụng cho toàn bộ portal.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Theme |
| `baseTheme` | String | Không | Theme kế thừa (VD: `CosmosDefault`) |
| `tokens` | Object | Có | Design tokens |
| `tokens.color.primary` | String | Có | Màu chính (hex) |
| `tokens.color.secondary` | String | Không | Màu phụ |
| `tokens.color.background` | String | Không | Màu nền |
| `tokens.color.text` | String | Không | Màu chữ |
| `tokens.font.family.base` | String | Không | Font chính |
| `tokens.font.size.base` | String | Không | Cỡ chữ gốc |
| `tokens.spacing.unit` | String | Không | Đơn vị spacing |
| `tokens.borderRadius` | String | Không | Bo góc |
| `componentOverrides` | Object | Không | Override cho từng component |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tokens** — Design tokens editor
- Tab 2: **Components** — Component overrides
- Tab 3: **Preview** — Xem trước theme

**Layout Chi Tiết:**

**Tab Tokens:**
- Color section: Color pickers cho primary, secondary, background, text, error, success, warning
- Typography section: Font family dropdown, size inputs
- Spacing section: Unit input, scale
- Border section: Radius input

**Tab Components:**
- Accordion danh sách components: Button, Input, Card, Modal, Table, Badge...
- Mỗi component: override CSS properties (background, color, borderRadius, padding...)

**Tab Preview:**
- Sample UI với theme áp dụng
- Toggle: Light / Dark mode
- Component gallery

**Validation Rules:**
- Color values phải là hex hợp lệ
- Font family phải available (hoặc web font URL)
- `tokens.color.primary` bắt buộc

---

### Yêu Cầu G21: Rule-HTML-Property — Control Definition (UI Control)

**Rule Type:** `Rule-HTML-Property`
**Nhóm:** User Interface — Controls
**Mục đích:** Định nghĩa cách hiển thị và format cho một UI control — VD: CurrencyAmount hiển thị số tiền với ký hiệu VND, PhoneNumber format theo quốc gia.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Control |
| `formatting.symbol` | String | Không | Ký hiệu (VD: `VND`, `$`) |
| `formatting.position` | ENUM(`LEFT`, `RIGHT`) | Không | Vị trí ký hiệu |
| `formatting.thousandsSeparator` | String | Không | Dấu phân cách hàng nghìn |
| `formatting.decimalSeparator` | String | Không | Dấu phân cách thập phân |
| `formatting.dateFormat` | String | Không | Date format pattern |
| `behavior` | ENUM(`TextInput`, `NumberInput`, `DatePicker`, `Dropdown`, `Checkbox`, `RadioGroup`, `FileUpload`, `RichText`) | Có | Loại behavior |
| `mask` | String | Không | Input mask pattern |
| `placeholder` | String | Không | Placeholder text |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Behavior, formatting
- Tab 2: **Preview** — Xem trước control

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `behavior` (Dropdown)
- Formatting section (dynamic theo behavior):
  - Number: symbol, position, separators, decimal places
  - Date: format pattern, min/max date
  - Text: mask, maxLength, regex
- `placeholder` (Text)

**Tab Preview:**
- Render control với sample data
- Interactive: có thể nhập thử

**Validation Rules:**
- `behavior` bắt buộc
- Format pattern phải hợp lệ

---

### Yêu Cầu G22: Rule-Navigation — Menu Hệ Thống

**Rule Type:** `Rule-Navigation`
**Nhóm:** User Interface — Navigation
**Mục đích:** Định nghĩa cấu trúc menu navigation — bao gồm menu items, icons, actions (mở URL, tạo Case, chạy Activity). Dùng cho sidebar, top nav, context menu.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Navigation |
| `items` | Array\<Object\> | Có | Menu items |
| `items[].label` | String | Có | Nhãn hiển thị |
| `items[].icon` | String | Không | Icon (emoji hoặc icon class) |
| `items[].action.type` | ENUM(`OPEN_URL`, `CREATE_CASE`, `RUN_ACTIVITY`, `OPEN_REPORT`, `SUBMENU`) | Có | Loại action |
| `items[].action.url` | String | Không | URL (cho OPEN_URL) |
| `items[].action.caseType` | String | Không | Case Type (cho CREATE_CASE) |
| `items[].action.activity` | String | Không | Activity (cho RUN_ACTIVITY) |
| `items[].children` | Array\<Object\> | Không | Sub-menu items |
| `items[].visibleWhen` | String | Không | When rule — hiển thị có điều kiện |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Menu Items** — Tree editor
- Tab 2: **Preview** — Xem trước menu

**Layout Chi Tiết:**

**Tab Menu Items:**
- Tree view editable: drag-and-drop để sắp xếp, indent cho sub-menu
- Mỗi item: Label (Text) | Icon (IconPicker) | Action Type (Dropdown) | Action Config
- Nút "+ Add Item", "+ Add Submenu"
- Right-click: Delete, Move Up/Down, Add Child

**Tab Preview:**
- Render menu dạng sidebar hoặc horizontal nav
- Click items để test actions

**Validation Rules:**
- Phải có ít nhất 1 item
- Action config phải đầy đủ theo type
- Nếu SUBMENU thì phải có children

---

### Yêu Cầu G23: Rule-Connect-REST — REST Connector (Gọi API Ngoài)

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration — Connectors
**Mục đích:** Gọi REST API bên ngoài — cấu hình URL, method, headers, body, authentication, error handling. Đây là connector phổ biến nhất.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Connector |
| `serviceURL` | String | Có | URL endpoint |
| `method` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `authenticationProfile` | String | Không | Auth profile (OAuth, Basic, API Key) |
| `request.headers` | Array\<Object\> | Không | Request headers |
| `request.headers[].key` | String | Có | Header name |
| `request.headers[].mapFrom` | String | Có | Giá trị (literal hoặc property ref) |
| `request.bodyType` | ENUM(`JSON`, `XML`, `FORM`, `NONE`) | Không | Loại body |
| `request.mapFrom` | String | Không | DataTransform hoặc "Clipboard" |
| `request.dataTransform` | String | Không | DataTransform chuẩn bị request |
| `response.mapTo` | String | Không | DataTransform xử lý response |
| `response.errorHandling.timeoutMs` | Integer | Không | Timeout (ms) |
| `response.errorHandling.retryCount` | Integer | Không | Số lần retry |
| `response.errorHandling.fallbackDataTransform` | String | Không | DataTransform xử lý lỗi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — URL, method, auth
- Tab 2: **Request** — Headers, body mapping
- Tab 3: **Response** — Response mapping, error handling
- Tab 4: **Test** — Gọi thử API

**Layout Chi Tiết:**

**Tab Service:**
- `serviceURL` (Text — hỗ trợ parameter substitution `{Param.X}`)
- `method` (Dropdown: GET, POST, PUT, PATCH, DELETE)
- `authenticationProfile` (AuthProfilePicker)

**Tab Request:**
- Headers: bảng editable Key | Value/MapFrom
- Body Type (Radio: JSON, XML, Form, None)
- Body mapping: DataTransform picker hoặc JSON template editor
- Query parameters: bảng Key | Value

**Tab Response:**
- Response mapping: DataTransform picker
- Status code handling: bảng Status Code Range | Action (Success/Retry/Error)
- Error handling: timeout, retry count, fallback DataTransform

**Tab Test:**
- Pre-fill từ config
- Nút "Send Request"
- Response viewer: Status, Headers, Body (formatted JSON/XML)
- Timing info

**Validation Rules:**
- `serviceURL` phải là URL hợp lệ
- `method` bắt buộc
- Nếu POST/PUT/PATCH thì body config nên có
- Timeout phải > 0

---

### Yêu Cầu G24: Rule-Service-REST — REST Service (Expose API)

**Rule Type:** `Rule-Service-REST`
**Nhóm:** Integration — Services
**Mục đích:** Expose một REST API endpoint — nhận request từ bên ngoài, xử lý bằng Activity, trả response. Ngược lại với Connect-REST.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `servicePackage` | String | Có | Service package name |
| `serviceVersion` | String | Có | Version (VD: `v1`) |
| `serviceName` | String | Có | Tên service |
| `method` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `primaryPageClass` | String | Có | Class cho primary page |
| `executionActivity` | String | Có | Activity xử lý request |
| `requestHeaders` | Array\<Object\> | Không | Header mappings |
| `requestHeaders[].name` | String | Có | Header name |
| `requestHeaders[].mapTo` | String | Có | Property đích |
| `requestBody.mapDataTransform` | String | Không | DataTransform parse request body |
| `responseBody.mapDataTransform` | String | Không | DataTransform build response |
| `authentication` | ENUM(`NONE`, `BASIC`, `OAUTH2`, `API_KEY`) | Không | Yêu cầu auth |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — Package, version, method
- Tab 2: **Request** — Header/body mapping
- Tab 3: **Response** — Response mapping
- Tab 4: **Security** — Authentication
- Tab 5: **Test** — Gọi thử

**Layout Chi Tiết:**

**Tab Service:**
- `servicePackage` (Dropdown — chọn từ danh sách packages)
- `serviceVersion` (Text)
- `serviceName` (Text)
- `method` (Dropdown)
- `primaryPageClass` (ClassPicker)
- `executionActivity` (ActivityPicker)
- Generated URL preview: `/api/v1/{serviceName}`

**Tab Request:**
- Headers: bảng Header Name | Map To (PropertyPicker)
- Body mapping: DataTransform picker
- Path parameters: bảng Param Name | Map To

**Tab Response:**
- Response DataTransform picker
- Status code mapping: Success (200), Created (201), Error (4xx/5xx)

**Tab Security:**
- Authentication type (Dropdown)
- Required roles/privileges

**Tab Test:**
- cURL command generator
- Request builder: headers, body
- Nút "Send"
- Response viewer

**Validation Rules:**
- `executionActivity` phải tồn tại
- `primaryPageClass` phải tồn tại
- Service URL phải unique (package + version + name + method)

---

### Yêu Cầu G25: Rule-Connect-SQL — SQL Connector

**Rule Type:** `Rule-Connect-SQL`
**Nhóm:** Integration — Database
**Mục đích:** Thực thi SQL queries trên database ngoài — browse (SELECT), save (INSERT/UPDATE), delete. Dùng cho tích hợp legacy database.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Connector |
| `database` | String | Có | Database name (từ Admin-DB-Name) |
| `className` | String | Có | Class mapping |
| `sqlStatements.browse` | String | Không | SELECT query |
| `sqlStatements.save` | String | Không | INSERT/UPDATE query |
| `sqlStatements.delete` | String | Không | DELETE query |
| `sqlStatements.list` | String | Không | SELECT nhiều rows |
| `parameterMapping` | Array\<Object\> | Không | Parameter bindings |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Database, class
- Tab 2: **SQL** — Query editor cho mỗi operation
- Tab 3: **Mapping** — Parameter/result mapping
- Tab 4: **Test** — Chạy thử query

**Layout Chi Tiết:**

**Tab Definition:**
- `database` (Dropdown — từ danh sách DB đã cấu hình)
- `className` (ClassPicker)

**Tab SQL:**
- Sub-tabs: Browse | Save | Delete | List
- Mỗi sub-tab: SQL code editor với syntax highlighting
- Parameter placeholders: `{Param.X}` hoặc `{.PropertyName}`
- Nút "Validate SQL"

**Tab Mapping:**
- Parameter mapping: bảng SQL Param | Property/Literal
- Result mapping: bảng Column Name | Property

**Tab Test:**
- Nhập parameter values
- Nút "Execute"
- Result table

**Validation Rules:**
- `database` phải tồn tại trong Admin-DB-Name
- SQL syntax phải hợp lệ
- Parameters trong SQL phải có mapping

---

### Yêu Cầu G26: Rule-Connect-Kafka — Kafka Connector

**Rule Type:** `Rule-Connect-Kafka`
**Nhóm:** Integration — Messaging
**Mục đích:** Publish message lên Kafka topic — dùng cho event-driven architecture, async processing, audit streaming.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Connector |
| `topicName` | String | Có | Kafka topic |
| `cluster` | String | Có | Kafka cluster name |
| `keyProperty` | String | Không | Property dùng làm message key |
| `messageDataTransform` | String | Có | DataTransform serialize message |
| `retryPolicy.maxRetries` | Integer | Không | Số lần retry |
| `retryPolicy.backoffMs` | Integer | Không | Delay giữa retries (ms) |
| `headers` | Array\<Object\> | Không | Kafka headers |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Topic, cluster
- Tab 2: **Message** — Key, body mapping
- Tab 3: **Retry** — Retry policy
- Tab 4: **Test** — Publish thử

**Layout Chi Tiết:**

**Tab Definition:**
- `topicName` (Text)
- `cluster` (Dropdown — từ danh sách Kafka clusters đã cấu hình)

**Tab Message:**
- `keyProperty` (PropertyPicker)
- `messageDataTransform` (DataTransformPicker)
- Headers: bảng Key | Value
- Message preview (JSON)

**Tab Retry:**
- `maxRetries` (Number)
- `backoffMs` (Number)
- Strategy (Dropdown: Fixed, Exponential, Linear)

**Tab Test:**
- Pre-fill từ config
- Nút "Publish"
- Confirmation: partition, offset

**Validation Rules:**
- `topicName` và `cluster` bắt buộc
- `messageDataTransform` phải tồn tại

---

### Yêu Cầu G27–G38: Nhóm Connectors Mở Rộng (SAP, File, HTTP, CMIS, EJB, Java, HBase, Cassandra, OData, JMS, MQ, dotNet)







> **Ghi chú:** Các connector dưới đây có cấu trúc Designer tương tự Rule-Connect-REST — gồm tabs Definition, Request/Config, Response/Mapping, Test. Chỉ khác ở protocol-specific properties.

#### G27: Rule-Connect-SAP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `endpointId` | String | SAP system endpoint |
| `bapiName` | String | BAPI/RFC function name |
| `timeout` | Integer | Timeout (ms) |
| `importParams` | Array | Input parameters |
| `exportParams` | Array | Output parameters |
| `tableParams` | Array | Table parameters |

**Designer:** Tab Definition (endpoint, BAPI), Tab Parameters (import/export/table mapping), Tab Test.

#### G28: Rule-Connect-File

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `destinationPath` | String | Đường dẫn file |
| `fileNameTemplate` | String | Template tên file |
| `operation` | ENUM(`READ`, `WRITE`, `APPEND`, `DELETE`) | Thao tác |
| `encoding` | String | Encoding |
| `dataTransform` | String | DataTransform cho content |

**Designer:** Tab Definition (path, operation), Tab Content (DataTransform, encoding), Tab Test.

#### G29: Rule-Connect-HTTP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `url` | String | URL endpoint |
| `method` | ENUM(`GET`, `POST`, `PUT`, `DELETE`) | HTTP method |
| `headers` | Array | Headers |
| `bodyTemplate` | String | Body template |
| `responseType` | ENUM(`JSON`, `XML`, `TEXT`, `BINARY`) | Response type |

**Designer:** Tương tự Connect-REST nhưng đơn giản hơn (không có auth profile phức tạp).

#### G30: Rule-Connect-CMIS

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `repositoryId` | String | CMIS repository ID |
| `folderPath` | String | Folder path |
| `operation` | ENUM(`GET_DOCUMENT`, `CREATE_DOCUMENT`, `UPDATE_DOCUMENT`, `DELETE_DOCUMENT`, `QUERY`) | Thao tác |
| `cmisQuery` | String | CMIS SQL query (cho QUERY) |

**Designer:** Tab Definition (repository, folder), Tab Operation (CRUD config), Tab Test.

#### G31: Rule-Connect-EJB

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `jndiName` | String | JNDI lookup name |
| `methodName` | String | Method to invoke |
| `parameterTypes` | Array\<String\> | Parameter Java types |
| `jndiServer` | String | JNDI server reference |

**Designer:** Tab Definition (JNDI, method), Tab Parameters (type mapping), Tab Test.

#### G32: Rule-Connect-Java

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `className` | String | Fully qualified Java class |
| `methodName` | String | Method name |
| `parameterTypes` | Array\<String\> | Parameter types |
| `isStatic` | Boolean | Static method |

**Designer:** Tab Definition (class, method), Tab Parameters, Tab Test.

#### G33: Rule-Connect-HBase

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `tableName` | String | HBase table |
| `rowKeyPattern` | String | Row key pattern |
| `columnFamily` | String | Column family |
| `operation` | ENUM(`GET`, `PUT`, `SCAN`, `DELETE`) | Thao tác |

**Designer:** Tab Definition (table, column family), Tab Operation, Tab Test.

#### G34: Rule-Connect-Cassandra

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `keyspace` | String | Cassandra keyspace |
| `table` | String | Table name |
| `cqlStatement` | String | CQL query |
| `consistencyLevel` | ENUM(`ONE`, `QUORUM`, `ALL`) | Consistency |

**Designer:** Tab Definition (keyspace, table), Tab CQL (query editor), Tab Test.

#### G35: Rule-Connect-OData

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `serviceUrl` | String | OData service URL |
| `entitySet` | String | Entity set name |
| `operation` | ENUM(`READ`, `CREATE`, `UPDATE`, `DELETE`, `QUERY`) | Thao tác |
| `filter` | String | OData $filter expression |
| `select` | Array\<String\> | $select fields |

**Designer:** Tab Definition (URL, entity set), Tab Query ($filter, $select, $expand), Tab Test.

#### G36: Rule-Connect-JMS

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `destination` | String | Queue/Topic name |
| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Loại destination |
| `messageType` | ENUM(`TEXT`, `MAP`, `BYTES`, `OBJECT`) | Message type |
| `jmsTransport` | String | JMS transport reference |
| `correlationId` | String | Correlation ID property |

**Designer:** Tab Definition (destination, type), Tab Message (body mapping), Tab Test.

#### G37: Rule-Connect-MQ

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `queueManager` | String | IBM MQ Queue Manager |
| `queueName` | String | Queue name |
| `mqServer` | String | MQ server reference |
| `messageFormat` | String | Message format |
| `replyToQueue` | String | Reply queue (cho request-reply) |

**Designer:** Tab Definition (QM, queue), Tab Message (format, headers), Tab Test.

#### G38: Rule-Connect-dotNet

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `assemblyName` | String | .NET assembly |
| `className` | String | Class name |
| `methodName` | String | Method name |
| `parameterTypes` | Array\<String\> | Parameter types |

**Designer:** Tab Definition (assembly, class, method), Tab Parameters, Tab Test.

---

### Yêu Cầu G39–G46: Nhóm Service Listeners (SOAP, File, JMS, MQ, Email, HTTP, Java, EJB)



> **Ghi chú:** Service listeners expose endpoints để nhận request từ bên ngoài. Cấu trúc Designer tương tự Rule-Service-REST — gồm tabs Service, Request Mapping, Response Mapping, Security, Test.

#### G39: Rule-Service-SOAP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `servicePackage` | String | Service package |
| `wsdlName` | String | WSDL definition |
| `operationName` | String | SOAP operation |
| `primaryPageClass` | String | Primary page class |
| `executionActivity` | String | Processing activity |
| `soapAction` | String | SOAPAction header |

**Designer:** Tab Service (package, WSDL, operation), Tab Request (SOAP body mapping), Tab Response, Tab Security.

#### G40: Rule-Service-File

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `listenerName` | String | File listener name |
| `watchDirectory` | String | Directory to watch |
| `filePattern` | String | File name pattern (glob) |
| `processingActivity` | String | Activity xử lý file |
| `postProcessing` | ENUM(`DELETE`, `MOVE`, `ARCHIVE`) | Xử lý file sau khi process |

**Designer:** Tab Listener (directory, pattern), Tab Processing (activity, post-processing), Tab Test.

#### G41: Rule-Service-JMS

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `listenerName` | String | JMS listener name |
| `destination` | String | Queue/Topic |
| `ackMode` | ENUM(`AUTO_ACKNOWLEDGE`, `CLIENT_ACKNOWLEDGE`, `DUPS_OK`) | Acknowledgment mode |
| `processingActivity` | String | Activity xử lý message |
| `messageSelector` | String | JMS message selector |

**Designer:** Tab Listener (destination, ack mode), Tab Processing (activity, selector), Tab Test.

#### G42: Rule-Service-MQ

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `queueName` | String | IBM MQ queue |
| `mqServer` | String | MQ server reference |
| `processingActivity` | String | Activity xử lý |
| `messageFormat` | String | Expected message format |

**Designer:** Tab Listener (queue, server), Tab Processing (activity, format), Tab Test.

#### G43: Rule-Service-Email

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `emailAccount` | String | Email account (IMAP/POP3) |
| `processingActivity` | String | Activity xử lý email |
| `subjectFilter` | String | Filter theo subject |
| `senderFilter` | String | Filter theo sender |
| `createCaseType` | String | Tự động tạo Case từ email |

**Designer:** Tab Account (email config), Tab Filters (subject, sender), Tab Processing (activity, case creation), Tab Test.

#### G44: Rule-Service-HTTP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `servicePackage` | String | Service package |
| `method` | ENUM(`GET`, `POST`, `PUT`, `DELETE`) | HTTP method |
| `processingActivity` | String | Activity xử lý |
| `contentType` | ENUM(`JSON`, `XML`, `FORM`, `TEXT`) | Expected content type |

**Designer:** Tương tự Service-REST nhưng đơn giản hơn.

#### G45: Rule-Service-Java

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `className` | String | Java class implementing interface |
| `methodName` | String | Method name |
| `processingActivity` | String | Activity xử lý |

**Designer:** Tab Definition (class, method), Tab Processing (activity), Tab Test.

#### G46: Rule-Service-EJB

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `jndiName` | String | JNDI name |
| `processingActivity` | String | Activity xử lý |
| `transactionType` | ENUM(`REQUIRED`, `REQUIRES_NEW`, `NOT_SUPPORTED`) | Transaction |

**Designer:** Tab Definition (JNDI), Tab Processing (activity, transaction), Tab Test.

---

### Yêu Cầu G47–G53: Nhóm Data Mapping & Parsing





> **Ghi chú:** Mapping rules chuyển đổi dữ liệu từ Clipboard sang format ngoài (và ngược lại). Parsing rules parse dữ liệu đầu vào thành Clipboard properties.

#### G47: Rule-Map-Structured (Fixed-Length Export)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `recordLength` | Integer | Độ dài record (bytes) |
| `fields` | Array | Field definitions |
| `fields[].name` | String | Field name |
| `fields[].offset` | Integer | Vị trí bắt đầu |
| `fields[].length` | Integer | Độ dài field |
| `fields[].mapFrom` | String | Property nguồn |
| `fields[].padding` | ENUM(`LEFT_SPACE`, `RIGHT_SPACE`, `LEFT_ZERO`) | Padding |

**Designer:** Tab Definition (record length), Tab Fields (bảng offset/length/mapping), Tab Test (preview output).

#### G48: Rule-Map-XML (XML Generation)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootElementName` | String | Root XML element |
| `namespace` | String | XML namespace |
| `schema` | String | XSD schema |
| `mappings` | Array | Property → XPath mappings |

**Designer:** Tab Definition (root, namespace), Tab Mappings (property → XPath), Tab Test (preview XML).

#### G49: Rule-Map-JSON (JSON Serialization)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootClass` | String | Source class |
| `mappingDirection` | ENUM(`CLIPBOARD_TO_JSON`, `JSON_TO_CLIPBOARD`) | Hướng mapping |
| `fieldMappings` | Array | Property → JSON path mappings |
| `excludeNulls` | Boolean | Bỏ qua null values |
| `dateFormat` | String | Date format pattern |

**Designer:** Tab Definition (class, direction), Tab Mappings (property ↔ JSON path), Tab Test (preview JSON).

#### G50: Rule-Parse-Structured (Fixed-Length Parse)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `recordLength` | Integer | Độ dài record |
| `fields` | Array | Field definitions (offset, length, mapTo) |
| `encoding` | String | File encoding |
| `skipHeader` | Boolean | Bỏ qua header record |

**Designer:** Tab Definition (record length, encoding), Tab Fields (bảng offset/length/mapTo), Tab Test (upload file, preview).

#### G51: Rule-Parse-JSON (JSON Parser)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootClass` | String | Target class |
| `mappingDirection` | String | JSON_TO_CLIPBOARD |
| `fieldMappings` | Array | JSON path → Property mappings |
| `arrayHandling` | ENUM(`PAGE_LIST`, `FIRST_ONLY`, `CONCATENATE`) | Xử lý arrays |

**Designer:** Tab Definition (class), Tab Mappings (JSON path → property), Tab Test (paste JSON, preview).

#### G52: Rule-Parse-Excel (Excel Parser)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `templateFile` | String | Template Excel file |
| `sheetName` | String | Sheet name |
| `headerRow` | Integer | Header row number |
| `mappingRow` | Integer | Data start row |
| `columnMappings` | Array | Column → Property mappings |
| `maxRows` | Integer | Max rows to parse |

**Designer:** Tab Definition (template, sheet), Tab Column Mapping (column ↔ property), Tab Options (maxRows), Tab Test (upload Excel, preview).

#### G53: Rule-Parse-XML (XML Parser)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootElementName` | String | Root element |
| `namespace` | String | XML namespace |
| `mappings` | Array | XPath → Property mappings |
| `namespaceBindings` | Array | Namespace prefix bindings |
| `validationSchema` | String | XSD schema |
| `stripNamespaces` | Boolean | Bỏ namespace khi parse |

**Designer:** Tab Definition (root, namespace), Tab Mapping (XPath → property), Tab Namespaces, Tab Test (paste XML, preview).

---

### Yêu Cầu G54: Rule-Parse-Delimited — Delimited File Parser (CSV)

**Rule Type:** `Rule-Parse-Delimited`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file CSV/TSV hoặc bất kỳ delimited file nào thành Clipboard properties.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `delimiter` | String | Có | Ký tự phân cách (`,`, `\t`, `|`, `;`) |
| `escapeCharacter` | String | Không | Ký tự escape |
| `encoding` | String | Không | File encoding |
| `hasHeader` | Boolean | Không | File có header row |
| `fields` | Array\<Object\> | Có | Field mappings |
| `fields[].index` | Integer | Có | Column index (1-based) |
| `fields[].headerName` | String | Không | Header name |
| `fields[].mapTo` | String | Có | Property đích |
| `fields[].dataType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `skipLines` | Integer | Không | Số dòng bỏ qua |
| `maxRecords` | Integer | Không | Max records |

**Designer:** Tab Definition (delimiter, encoding, header), Tab Field Mapping (column → property), Tab Options (skip, max), Tab Test (upload CSV, preview).

---

### Yêu Cầu G55: Rule-Access-Role-Obj — Role-Based Access Control (RBAC)

**Rule Type:** `Rule-Access-Role-Obj`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa quyền truy cập mức đối tượng (object-level) cho một Access Role trên một Class cụ thể. Kiểm soát ai được đọc/ghi/xóa/chạy trên từng loại dữ liệu.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `accessRole` | String | Có | Tên Access Role (VD: `LoanOfficer`) |
| `appliesToClass` | String | Có | Class áp dụng |
| `permissions.read` | Integer (0-5) | Có | Quyền đọc (0=No, 5=Full) |
| `permissions.write` | Integer (0-5) | Có | Quyền ghi |
| `permissions.delete` | Integer (0-5) | Có | Quyền xóa |
| `permissions.executeActivities` | Integer (0-5) | Không | Quyền chạy Activities |
| `permissions.executeReports` | Integer (0-5) | Không | Quyền chạy Reports |
| `permissions.discover` | Integer (0-5) | Không | Quyền tìm kiếm |
| `propertyFilters` | Array\<Object\> | Không | Giới hạn quyền theo property |
| `conditionWhen` | String | Không | When rule — conditional access |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Role, class
- Tab 2: **Permissions** — Ma trận quyền CRUD (slider 0-5)
- Tab 3: **Property Filters** — Giới hạn quyền theo property
- Tab 4: **Conditions** — When rule

**Layout Chi Tiết:**

**Tab Permissions:** Ma trận: Read/Write/Delete/Execute/Discover — mỗi cái slider 0-5.
**Tab Property Filters:** Bảng: Property | Read Level | Write Level.
**Tab Conditions:** WhenRulePicker — quyền chỉ áp dụng khi condition true.

---

### Yêu Cầu G56: Rule-Access-Deny-Obj — Từ Chối Quyền Tuyệt Đối

**Rule Type:** `Rule-Access-Deny-Obj`
**Nhóm:** Security — RBAC
**Mục đích:** Từ chối quyền tuyệt đối cho một Access Role trên một Class — override mọi grant. Dùng để block hoàn toàn một role khỏi một loại dữ liệu.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `accessRole` | String | Có | Access Role bị deny |
| `appliesToClass` | String | Có | Class áp dụng |
| `permissions.delete` | Integer (0) | Không | Deny delete |
| `permissions.executeReports` | Integer (0) | Không | Deny reports |
| `permissions.write` | Integer (0) | Không | Deny write |

#### Mô Tả Màn Hình Designer

**Layout:** Tương tự G55 nhưng chỉ cho phép set permission = 0 (deny). Checkbox cho mỗi permission cần deny.

---

### Yêu Cầu G57: Rule-Access-Policy — Attribute-Based Access Control (ABAC)

**Rule Type:** `Rule-Access-Policy`
**Nhóm:** Security — ABAC
**Mục đích:** Kiểm soát truy cập dựa trên thuộc tính (attribute) — VD: ẩn trường Salary nếu user không phải Manager. Hỗ trợ property-level masking.







#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Policy |
| `appliesToClass` | String | Có | Class áp dụng |
| `action` | ENUM(`Read`, `Write`, `Delete`, `Execute`) | Có | Action kiểm soát |
| `condition.type` | ENUM(`PropertyLevel`, `RowLevel`, `ClassLevel`) | Có | Mức kiểm soát |
| `condition.targetProperty` | String | Không | Property bị kiểm soát (cho PropertyLevel) |
| `condition.when` | String | Có | When rule — condition |
| `condition.maskingStrategy` | ENUM(`ALL_ASTERISKS`, `PARTIAL_MASK`, `HIDE`, `REDACT`) | Không | Cách ẩn dữ liệu |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Class, action, condition type
- Tab 2: **Condition** — When rule, target property
- Tab 3: **Masking** — Masking strategy

**Layout Chi Tiết:**

**Tab Definition:**
- `appliesToClass` (ClassPicker), `action` (Dropdown), `condition.type` (Radio)

**Tab Condition:**
- `condition.targetProperty` (PropertyPicker — cho PropertyLevel)
- `condition.when` (WhenRulePicker)
- Preview: "Nếu {when} = false → áp dụng masking cho {targetProperty}"

**Tab Masking:**
- `maskingStrategy` (Dropdown: All Asterisks, Partial Mask, Hide, Redact)
- Preview: hiển thị sample data với masking áp dụng

---

### Yêu Cầu G58: Rule-Access-Setting — Cài Đặt Bảo Mật

**Rule Type:** `Rule-Access-Setting`
**Nhóm:** Security — Settings
**Mục đích:** Cấu hình bảo mật hệ thống — session timeout, password policy, IP whitelist.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên setting |
| `value` | String | Có | Giá trị |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Value (Text), Description (TextArea).

---

### Yêu Cầu G59: Rule-Access-When — Condition Bảo Mật

**Rule Type:** `Rule-Access-When`
**Nhóm:** Security — Conditions
**Mục đích:** When rule chuyên dùng cho access control — đánh giá dựa trên Operator attributes (role, division, skill level).




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên When rule |
| `conditions.logic` | String | Có | Logic string (VD: `A`) |
| `conditions.<ID>.property` | String | Có | Operator property (VD: `Operator.Role`) |
| `conditions.<ID>.operator` | ENUM(`==`, `!=`, `IN`, `NOT_IN`) | Có | Toán tử |
| `conditions.<ID>.value` | Any | Có | Giá trị so sánh |

**Designer:** Tương tự G10 (Rule-Obj-When) nhưng property picker giới hạn trong Operator context.

---

### Yêu Cầu G60: Rule-Access-Attribute — Thuộc Tính ABAC

**Rule Type:** `Rule-Access-Attribute`
**Nhóm:** Security — ABAC
**Mục đích:** Định nghĩa thuộc tính dùng trong ABAC policies — VD: ClearanceLevel, Department, Region.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên attribute |
| `attributeSource` | String | Có | Nguồn (VD: `Operator.ClearanceLevel`) |
| `dataType` | ENUM(`STRING`, `INTEGER`, `BOOLEAN`) | Có | Kiểu dữ liệu |

**Designer:** Form đơn giản: Name, Source (PropertyPicker trong Operator context), Data Type (Dropdown).

---

### Yêu Cầu G61: Rule-Access-Role-Name — Định Nghĩa Access Role

**Rule Type:** `Rule-Access-Role-Name`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa một Access Role — tên, mô tả, role cha (inheritance). Role được gán cho Operator thông qua Access Group.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Role (VD: `LoanManager`) |
| `description` | String | Không | Mô tả |
| `parentRole` | String | Không | Role cha (kế thừa quyền) |

#### Mô Tả Màn Hình Designer

**Tab Definition:** Name (Text), Description (TextArea), Parent Role (RolePicker — dropdown tree).
**Tab Permissions Summary:** Read-only view tổng hợp tất cả Rule-Access-Role-Obj gắn với role này.

---

### Yêu Cầu G62: Rule-Access-Privilege — Đặc Quyền

**Rule Type:** `Rule-Access-Privilege`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa một đặc quyền (privilege) — quyền hạn cụ thể có thể gán cho Role. VD: `ApproveHighValueLoan`, `ViewSalaryData`.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Privilege |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Description (TextArea).

---

### Yêu Cầu G63: Rule-Security-KEK — Key Encryption Key

**Rule Type:** `Rule-Security-KEK`
**Nhóm:** Security — SSO & Encryption
**Mục đích:** Quản lý master encryption key — dùng để mã hóa/giải mã các secrets (passwords, API keys) trong hệ thống.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên KEK |
| `keyStoreName` | String | Có | Keystore name |
| `alias` | String | Có | Key alias trong keystore |
| `algorithm` | ENUM(`AES-256`, `RSA-2048`, `RSA-4096`) | Không | Algorithm |

**Designer:** Tab Definition (keystore, alias, algorithm). Nút "Rotate Key" để tạo key mới.

---

### Yêu Cầu G64: Rule-Security-OIDCProfile — OpenID Connect Profile

**Rule Type:** `Rule-Security-OIDCProfile`
**Nhóm:** Security — SSO
**Mục đích:** Cấu hình SSO qua OpenID Connect — tích hợp với Azure AD, Okta, Keycloak, Google.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Profile |
| `discoveryUrl` | String | Có | OIDC Discovery URL |
| `clientId` | String | Có | Client ID |
| `clientSecret` | String | Có | Client Secret (encrypted) |
| `scopes` | Array\<String\> | Không | Scopes (VD: `openid`, `email`, `profile`) |
| `claimMappings` | Object | Không | Claim → Operator property mappings |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Provider** — Discovery URL, client credentials
- Tab 2: **Scopes** — Scopes selection
- Tab 3: **Claim Mappings** — Map OIDC claims to Operator properties
- Tab 4: **Test** — Test SSO flow

**Layout Chi Tiết:**

**Tab Provider:**
- `discoveryUrl` (Text — auto-fetch metadata khi blur)
- `clientId` (Text), `clientSecret` (Password field)
- Auto-detected: Authorization endpoint, Token endpoint, UserInfo endpoint

**Tab Scopes:**
- Checkbox list: openid, email, profile, address, phone + custom scopes

**Tab Claim Mappings:**
- Bảng: OIDC Claim | Operator Property
- VD: `email` → `Operator.Email`, `name` → `Operator.FullName`

**Tab Test:**
- Nút "Test Connection" — redirect to IdP login
- Show decoded ID token

---

### Yêu Cầu G65: Rule-Security-OAuthProvider — OAuth2 Provider

**Rule Type:** `Rule-Security-OAuthProvider`
**Nhóm:** Security — SSO
**Mục đích:** Cấu hình OAuth2 provider — cho social login (Google, Facebook) hoặc custom OAuth2 server.








#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Provider |
| `clientId` | String | Có | Client ID |
| `clientSecret` | String | Có | Client Secret (encrypted) |
| `authorizationUrl` | String | Có | Authorization endpoint |
| `tokenUrl` | String | Có | Token endpoint |
| `scopes` | Array\<String\> | Không | Scopes |
| `userInfoUrl` | String | Không | UserInfo endpoint |

**Designer:** Tương tự G64 nhưng manual endpoint config thay vì discovery URL.

---

### Yêu Cầu G66: Rule-Security-SAMLAuthProfile — SAML Authentication

**Rule Type:** `Rule-Security-SAMLAuthProfile`
**Nhóm:** Security — SSO
**Mục đích:** Cấu hình SSO qua SAML 2.0 — tích hợp với enterprise IdP (ADFS, Okta, PingFederate).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Profile |
| `idpMetadataUrl` | String | Có | IdP metadata URL |
| `nameIdFormat` | String | Không | NameID format |
| `assertionConsumerServiceUrl` | String | Không | ACS URL |
| `signRequests` | Boolean | Không | Ký SAML requests |
| `certificate` | String | Không | SP certificate |

**Designer:** Tab Provider (metadata URL, NameID format), Tab Certificates (SP cert, IdP cert), Tab Attribute Mappings, Tab Test.

---

### Yêu Cầu G67: Rule-Application — Định Nghĩa Ứng Dụng

**Rule Type:** `Rule-Application`
**Nhóm:** Organization — Application
**Mục đích:** Định nghĩa một Application — đơn vị tổ chức cao nhất chứa rulesets, classes, và cấu hình. Tương đương một project/module.








#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Application |
| `version` | String | Có | Version (VD: `01.01.01`) |
| `builtOn` | Array\<Object\> | Không | Applications kế thừa |
| `builtOn[].application` | String | Có | Tên app cha |
| `builtOn[].version` | String | Có | Version app cha |
| `applicationRulesets` | Array\<Object\> | Có | Rulesets thuộc app |
| `applicationRulesets[].name` | String | Có | Ruleset name |
| `applicationRulesets[].version` | String | Có | Ruleset version |
| `associatedClasses` | Array\<String\> | Không | Classes thuộc app |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, version, description
- Tab 2: **Built On** — Application stack (inheritance)
- Tab 3: **Rulesets** — Danh sách rulesets
- Tab 4: **Classes** — Associated classes

**Layout Chi Tiết:**

**Tab Definition:** Name (Text), Version (Text — format XX.XX.XX), Description (TextArea).
**Tab Built On:** Bảng: Application | Version. Nút "+ Add". Hiển thị dạng stack (app cha ở dưới).
**Tab Rulesets:** Bảng: Ruleset Name | Version. Nút "+ Add Ruleset". Drag-and-drop sắp xếp thứ tự ưu tiên.
**Tab Classes:** Multi-select ClassPicker.

---

### Yêu Cầu G68: Rule-Ruleset-Name — Tập Luật (Ruleset)

**Rule Type:** `Rule-Ruleset-Name`
**Nhóm:** Organization — Rulesets
**Mục đích:** Định nghĩa một Ruleset — container logic chứa các rules. Rulesets có version và được stack trong Application.


![Dev Studio — Danh sách Ruleset instances](../../../screenshots/132-ruleset-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Ruleset |
| `type` | ENUM(`APPLICATION`, `FRAMEWORK`, `COMPONENT`) | Có | Loại |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Type (Dropdown), Description (TextArea).

---

### Yêu Cầu G69: Rule-Ruleset-Version — Phiên Bản Tập Luật

**Rule Type:** `Rule-Ruleset-Version`
**Nhóm:** Organization — Rulesets
**Mục đích:** Định nghĩa một version cụ thể của Ruleset — quản lý lock/unlock, prerequisites.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Tên Ruleset |
| `version` | String | Có | Version (VD: `01.01.01`) |
| `isLocked` | Boolean | Có | Đã lock (production) |
| `prerequisiteRulesets` | Array\<Object\> | Không | Rulesets phụ thuộc |

**Designer:** Tab Definition (ruleset, version, lock status), Tab Prerequisites (bảng dependent rulesets), Tab Rules (read-only list rules trong version này).

---

### Yêu Cầu G70: Rule-Admin-Product — Đóng Gói Triển Khai (RAP)

**Rule Type:** `Rule-Admin-Product`
**Nhóm:** Organization — Deployment
**Mục đích:** Đóng gói ứng dụng để triển khai — bao gồm applications, data types, access groups. Tương đương deployment artifact.


![Dev Studio — Danh sách Product instances](../../../screenshots/140-product-instance-list.png)




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Product |
| `version` | String | Có | Version |
| `applications` | Array\<String\> | Có | Applications bao gồm |
| `includeDataTypes` | Array\<String\> | Không | Data types bao gồm |
| `includeOperators` | Boolean | Không | Bao gồm operators |
| `includeAccessGroups` | Boolean | Không | Bao gồm access groups |

**Designer:** Tab Definition (name, version), Tab Content (checkboxes: applications, data types, operators, access groups), Tab Export (nút "Generate RAP").

---

### Yêu Cầu G71: Rule-Admin-System-Settings — Dynamic System Settings (DSS)

**Rule Type:** `Rule-Admin-System-Settings`
**Nhóm:** Administration — System
**Mục đích:** Cấu hình hệ thống runtime — key-value pairs có thể thay đổi mà không cần restart. VD: MaxLoanLimit, EnableFeatureX.


![Dev Studio — Danh sách Dynamic System Settings instances](../../../screenshots/130-dynamic-system-settings-instance-list.png)


#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Ruleset chứa setting |
| `settingPurpose` | String | Có | Tên setting (key) |
| `valueType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`) | Có | Kiểu giá trị |
| `value` | String | Có | Giá trị |
| `description` | String | Không | Mô tả |

**Designer:** Form: Ruleset (Dropdown), Setting Purpose (Text), Value Type (Dropdown), Value (Text — validate theo type), Description (TextArea).

---

### Yêu Cầu G72: Rule-Admin-DB-Table — Database Table Mapping

**Rule Type:** `Rule-Admin-DB-Table`
**Nhóm:** Administration — Database
**Mục đích:** Mapping giữa Java Class và bảng database — chỉ định class nào lưu vào bảng nào, schema nào.


![Dev Studio — Danh sách Database Table instances](../../../screenshots/129-database-table-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Java class |
| `database` | String | Có | Database name |
| `tableName` | String | Có | Table name |
| `schema` | String | Không | Schema (cho multi-tenant) |

**Designer:** Form: Class (ClassPicker), Database (Dropdown), Table Name (Text), Schema (Text).

---

### Yêu Cầu G73: Rule-Admin-AuthProfile — Authentication Profile

**Rule Type:** `Rule-Admin-AuthProfile`
**Nhóm:** Administration — Security
**Mục đích:** Cấu hình authentication cho connectors — OAuth2, Basic Auth, API Key, Certificate.


![Dev Studio — Danh sách Authentication Service instances](../../../screenshots/127-authentication-service-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Profile |
| `authProtocol` | ENUM(`OAuth2`, `Basic`, `APIKey`, `Certificate`, `NTLM`, `Kerberos`) | Có | Protocol |
| `grantType` | ENUM(`CLIENT_CREDENTIALS`, `AUTHORIZATION_CODE`, `PASSWORD`, `IMPLICIT`) | Không | OAuth2 grant type |
| `tokenEndpoint` | String | Không | Token endpoint (OAuth2) |
| `clientId` | String | Không | Client ID |
| `clientSecret` | String | Không | Client Secret (encrypted) |
| `username` | String | Không | Username (Basic) |
| `password` | String | Không | Password (encrypted) |
| `apiKey` | String | Không | API Key (encrypted) |
| `apiKeyHeader` | String | Không | Header name cho API Key |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Protocol selection
- Tab 2: **Credentials** — Dynamic form theo protocol
- Tab 3: **Test** — Test authentication

**Layout Chi Tiết:**

**Tab Definition:** `authProtocol` (Radio buttons — mỗi loại hiện form khác nhau).
**Tab Credentials (dynamic):**
- OAuth2: Grant Type, Token Endpoint, Client ID, Client Secret, Scopes
- Basic: Username, Password
- API Key: Key value, Header name
- Certificate: Upload cert file, password
**Tab Test:** Nút "Test Authentication" — hiển thị success/failure + token info.

---

### Yêu Cầu G74: Rule-Admin-Feature — Feature Toggle

**Rule Type:** `Rule-Admin-Feature`
**Nhóm:** Administration — Feature Flags
**Mục đích:** Bật/tắt tính năng runtime — không cần deploy lại. Hỗ trợ per-user evaluation.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Feature |
| `description` | String | Không | Mô tả |
| `status` | ENUM(`ON`, `OFF`) | Có | Trạng thái |
| `evaluatePerUser` | Boolean | Không | Đánh giá theo từng user |
| `condition` | String | Không | When rule (cho conditional toggle) |

**Designer:** Form: Name (Text), Description (TextArea), Status (Toggle ON/OFF), Evaluate Per User (Checkbox), Condition (WhenRulePicker — optional).

---

### Yêu Cầu G75: Rule-Async-JobScheduler — Scheduled Job

**Rule Type:** `Rule-Async-JobScheduler`
**Nhóm:** Background Processing
**Mục đích:** Định nghĩa job chạy định kỳ — cron schedule, activity thực thi, node classification.


![Dev Studio — Danh sách Job Scheduler instances](../../../screenshots/135-job-scheduler-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Job |
| `schedule.type` | ENUM(`CRON`, `INTERVAL`, `ONCE`) | Có | Loại schedule |
| `schedule.expression` | String | Có | Cron expression hoặc interval |
| `executionContext.accessGroup` | String | Không | Access Group cho job |
| `activity` | String | Có | Activity thực thi |
| `nodeClassification` | Array\<String\> | Không | Node types được phép chạy |
| `enabled` | Boolean | Có | Bật/tắt |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Schedule** — Cron/interval config
- Tab 2: **Execution** — Activity, access group
- Tab 3: **History** — Lịch sử chạy

**Layout Chi Tiết:**

**Tab Schedule:**
- `schedule.type` (Radio: Cron, Interval, Once)
- Cron: expression builder (visual — chọn minute/hour/day/month/weekday)
- Interval: number + unit (seconds/minutes/hours)
- Once: datetime picker
- `enabled` (Toggle)
- Next run preview

**Tab Execution:**
- `activity` (ActivityPicker)
- `executionContext.accessGroup` (Dropdown)
- `nodeClassification` (Multi-select: WebUser, BackgroundProcessing, Search)

**Tab History:**
- Bảng read-only: Run Time | Duration | Status | Error Message
- Pagination

---

### Yêu Cầu G76: Rule-Async-QueueProcessor — Queue Processor

**Rule Type:** `Rule-Async-QueueProcessor`
**Nhóm:** Background Processing
**Mục đích:** Xử lý hàng đợi bất đồng bộ — dequeue messages, process bằng Activity, retry on failure, dead letter queue.


![Dev Studio — Danh sách Queue Processor instances](../../../screenshots/133-queue-processor-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Queue Processor |
| `queueType` | ENUM(`STANDARD`, `PRIORITY`, `FIFO`) | Có | Loại queue |
| `maxRetries` | Integer | Không | Số lần retry tối đa |
| `delayBetweenRetries` | ENUM(`FIXED`, `EXPONENTIAL`, `LINEAR`) | Không | Retry strategy |
| `activity` | String | Có | Activity xử lý message |
| `dlqActivity` | String | Không | Activity cho dead letter queue |
| `concurrency` | Integer | Không | Số threads xử lý đồng thời |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Queue type, activity
- Tab 2: **Retry** — Retry policy
- Tab 3: **Monitoring** — Queue depth, processing rate

**Layout Chi Tiết:**

**Tab Definition:**
- `queueType` (Dropdown), `activity` (ActivityPicker), `concurrency` (Number)

**Tab Retry:**
- `maxRetries` (Number), `delayBetweenRetries` (Dropdown + config)
- `dlqActivity` (ActivityPicker — xử lý messages thất bại sau max retries)

**Tab Monitoring:**
- Real-time metrics: Queue depth, Processing rate, Error rate
- Chart: messages processed over time

---

### Yêu Cầu G77: Rule-Obj-FieldValue — Giá Trị Hiển Thị & Đa Ngôn Ngữ

**Rule Type:** `Rule-Obj-FieldValue`
**Nhóm:** UX & Localization
**Mục đích:** Định nghĩa giá trị hiển thị cho một field value — hỗ trợ đa ngôn ngữ (i18n). VD: status `Pending-Approval` hiển thị là "Đang chờ phê duyệt" cho locale vi_VN.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `appliesTo` | String | Có | Class áp dụng |
| `fieldName` | String | Có | Property name |
| `fieldValue` | String | Có | Giá trị gốc |
| `localizedValue` | String | Có | Giá trị hiển thị (localized) |
| `language` | String | Có | Locale (VD: `vi_VN`, `en_US`) |

**Designer:** Form: Class (ClassPicker), Field (PropertyPicker), Value (Text), Localized Value (Text), Language (Dropdown — danh sách locales).

---

### Yêu Cầu G78: Rule-HTML-Paragraph — Rich Text Block

**Rule Type:** `Rule-HTML-Paragraph`
**Nhóm:** UX & Content
**Mục đích:** Khối văn bản rich-text tái sử dụng — dùng cho terms & conditions, help text, disclaimers. Hỗ trợ HTML formatting.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Paragraph |
| `content` | String (HTML) | Có | Nội dung HTML |
| `category` | ENUM(`Legal`, `Help`, `Marketing`, `System`, `Custom`) | Không | Phân loại |

**Designer:** Tab Editor (Rich text editor — WYSIWYG), Tab Source (HTML code editor), Tab Preview.

---

### Yêu Cầu G79: Rule-Obj-Report-Definition — Báo Cáo

**Rule Type:** `Rule-Obj-Report-Definition`
**Nhóm:** Reporting & Analytics
**Mục đích:** Định nghĩa báo cáo — columns, filters, sorting, summaries, grouping. Dùng cho dashboards, worklist, analytics.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Report |
| `appliesTo` | String | Có | Class nguồn dữ liệu |
| `columns` | Array\<Object\> | Có | Cột hiển thị |
| `columns[].property` | String | Có | Property |
| `columns[].heading` | String | Có | Tiêu đề cột |
| `columns[].sortable` | Boolean | Không | Cho phép sort |
| `summaries` | Array\<Object\> | Không | Tổng hợp |
| `summaries[].property` | String | Có | Property tổng hợp |
| `summaries[].function` | ENUM(`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) | Có | Hàm tổng hợp |
| `filters.logicString` | String | Không | Logic filter |
| `filters.conditions` | Object | Không | Filter conditions |
| `sorting` | Array\<Object\> | Không | Sort order |
| `sorting[].property` | String | Có | Property sort |
| `sorting[].direction` | ENUM(`ASC`, `DESC`) | Có | Hướng sort |
| `groupBy` | Array\<String\> | Không | Group by properties |
| `maxRows` | Integer | Không | Giới hạn rows |
| `chartType` | ENUM(`TABLE`, `BAR`, `PIE`, `LINE`, `AREA`, `DONUT`) | Không | Loại biểu đồ |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Columns** — Chọn và cấu hình cột
- Tab 2: **Filters** — Điều kiện lọc
- Tab 3: **Sorting & Grouping** — Sắp xếp, nhóm
- Tab 4: **Summary** — Tổng hợp (COUNT, SUM, AVG)
- Tab 5: **Chart** — Biểu đồ
- Tab 6: **Preview** — Xem trước với dữ liệu thật

**Layout Chi Tiết:**

**Tab Columns:**
- Bảng: Property (PropertyPicker) | Heading | Width | Sortable | Format
- Nút "+ Add Column"
- Drag-and-drop sắp xếp thứ tự cột

**Tab Filters:**
- Logic string editor (VD: `A AND B`)
- Bảng conditions: ID | Property | Operator | Value
- Nút "+ Add Filter"

**Tab Sorting & Grouping:**
- Sort: bảng Property | Direction (ASC/DESC), drag-and-drop
- Group By: multi-select PropertyPicker

**Tab Summary:**
- Bảng: Property | Function (COUNT/SUM/AVG/MIN/MAX)
- Nút "+ Add Summary"

**Tab Chart:**
- Chart type selector (icons: Table, Bar, Pie, Line, Area, Donut)
- X-axis property, Y-axis property
- Chart preview

**Tab Preview:**
- Render report với dữ liệu thật
- Pagination, export (CSV, PDF)

---

### Yêu Cầu G80: Rule-Agentic-Copilot — AI Persona Definition

**Rule Type:** `Rule-Agentic-Copilot`
**Nhóm:** AI & Generative Features
**Mục đích:** Định nghĩa AI persona — cấu hình LLM provider, system prompt, available tools, tracing. Dùng cho AI-assisted case processing.






#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên AI Persona |
| `persona` | ENUM(`REVIEWER`, `ADVISOR`, `ASSISTANT`, `ANALYST`, `CUSTOM`) | Có | Loại persona |
| `llmProvider` | String | Có | LLM provider (VD: `Azure OpenAI GPT-4o`) |
| `temperature` | Decimal (0-2) | Không | Temperature |
| `maxTokens` | Integer | Không | Max output tokens |
| `systemPrompt` | String | Có | System prompt |
| `availableTools` | Array\<String\> | Không | Tools AI có thể gọi |
| `tracingEnabled` | Boolean | Không | Bật tracing/logging |
| `guardrails` | Object | Không | Safety guardrails |
| `guardrails.maxCallsPerMinute` | Integer | Không | Rate limit |
| `guardrails.blockedTopics` | Array\<String\> | Không | Topics bị chặn |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Persona** — Tên, loại, LLM config
- Tab 2: **System Prompt** — Prompt editor
- Tab 3: **Tools** — Available tools
- Tab 4: **Guardrails** — Safety config
- Tab 5: **Test** — Chat test

**Layout Chi Tiết:**

**Tab Persona:**
- `name` (Text), `persona` (Dropdown)
- `llmProvider` (Dropdown — danh sách providers đã cấu hình)
- `temperature` (Slider 0-2), `maxTokens` (Number)

**Tab System Prompt:**
- Large text editor với syntax highlighting
- Variable placeholders: `{{CaseData}}`, `{{CustomerInfo}}`
- Nút "Generate from Template" (pre-built prompts cho mỗi persona type)

**Tab Tools:**
- Checkbox list: danh sách Activities, Connectors, DataTransforms có thể gọi
- Mỗi tool: Name | Description | Requires Approval (checkbox)

**Tab Guardrails:**
- Rate limit (Number), Blocked topics (tag input)
- Content filter level (Dropdown: Low, Medium, High)

**Tab Test:**
- Chat interface: nhập message, xem AI response
- Context: chọn sample Case data
- Trace panel: hiển thị tool calls, reasoning

---

### Yêu Cầu G81: Rule-Decision-AdaptiveModel — Mô Hình AI Học Máy

**Rule Type:** `Rule-Decision-AdaptiveModel`
**Nhóm:** AI & Decision
**Mục đích:** Định nghĩa adaptive model — tự học từ dữ liệu outcomes. Dùng cho churn prediction, risk scoring, next-best-action.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Model |
| `contextClass` | String | Có | Class chứa dữ liệu |
| `predictors` | Array\<Object\> | Có | Predictors (features) |
| `predictors[].property` | String | Có | Property |
| `predictors[].type` | ENUM(`NUMERIC`, `SYMBOLIC`, `TEXT`) | Có | Kiểu predictor |
| `outcomes.positive` | Array\<String\> | Có | Positive outcomes |
| `outcomes.negative` | Array\<String\> | Có | Negative outcomes |
| `performanceMetric` | ENUM(`AUC`, `ACCURACY`, `F1`, `LIFT`) | Không | Metric đánh giá |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Context class, metric
- Tab 2: **Predictors** — Feature selection
- Tab 3: **Outcomes** — Positive/negative outcomes
- Tab 4: **Performance** — Model metrics, charts

**Layout Chi Tiết:**

**Tab Predictors:** Bảng: Property (PropertyPicker) | Type | Importance (auto-calculated). Nút "+ Add Predictor".
**Tab Outcomes:** Two lists: Positive outcomes (tag input), Negative outcomes (tag input).
**Tab Performance:** AUC chart, Confusion matrix, Feature importance bar chart. Nút "Retrain Model".

---

### Yêu Cầu G82: Rule-Decision-Strategy — Chiến Lược NBA (Next Best Action)

**Rule Type:** `Rule-Decision-Strategy`
**Nhóm:** AI & Decision
**Mục đích:** Định nghĩa chiến lược quyết định — pipeline gồm các nodes (data source, filter, prioritize, champion/challenger). Dùng cho marketing offers, case routing optimization.






#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Strategy |
| `appliesTo` | String | Có | Context class |
| `nodes` | Array\<Object\> | Có | Strategy nodes |
| `nodes[].id` | String | Có | Node ID |
| `nodes[].type` | ENUM(`PropositionData`, `Filter`, `Prioritization`, `AdaptiveModel`, `ScoreCard`, `ChampionChallenger`, `Group`, `SetProperty`) | Có | Loại node |
| `nodes[].config` | Object | Có | Node-specific config |
| `connections` | Array\<Object\> | Có | Node connections |
| `connections[].from` | String | Có | Source node |
| `connections[].to` | String | Có | Target node |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Canvas** — Visual strategy builder (kéo thả nodes)
- Tab 2: **Test** — Simulate với sample data

**Layout Chi Tiết:**

**Tab Canvas:**
- Visual flow editor (tương tự Flow designer)
- Node palette: PropositionData, Filter, Prioritization, AdaptiveModel, ScoreCard, ChampionChallenger
- Kéo thả nodes, kết nối bằng arrows
- Click node → properties panel bên phải
- Filter node: When rule picker
- Prioritization: expression editor (VD: `.Propensity * .Margin`)

**Tab Test:**
- Nhập customer context data
- Nút "Simulate"
- Hiển thị: ranked list of propositions/actions

---

### Yêu Cầu G83: Rule-RuleTest-Case — Unit Test Case

**Rule Type:** `Rule-RuleTest-Case`
**Nhóm:** Testing
**Mục đích:** Định nghĩa test case cho một rule — setup clipboard data, execute rule, assert kết quả. Tương đương unit test.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Test Case |
| `targetRuleClass` | String | Có | Loại rule test (VD: `Rule-Obj-Activity`) |
| `targetRuleName` | String | Có | Tên rule cần test |
| `setup.clipboardPages` | Array\<Object\> | Không | Setup clipboard data |
| `setup.clipboardPages[].name` | String | Có | Page name |
| `setup.clipboardPages[].data` | Object | Có | JSON data |
| `assertions` | Array\<Object\> | Có | Assertions |
| `assertions[].type` | ENUM(`PROPERTY_EQUALS`, `PROPERTY_NOT_NULL`, `PROPERTY_NULL`, `PAGE_EXISTS`, `EXCEPTION_THROWN`) | Có | Loại assertion |
| `assertions[].property` | String | Không | Property path |
| `assertions[].expected` | Any | Không | Expected value |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Target** — Rule cần test
- Tab 2: **Setup** — Clipboard data setup
- Tab 3: **Assertions** — Expected results
- Tab 4: **Run** — Execute test, view results

**Layout Chi Tiết:**

**Tab Target:** `targetRuleClass` (Dropdown), `targetRuleName` (RulePicker).
**Tab Setup:** JSON editor cho mỗi clipboard page. Nút "+ Add Page".
**Tab Assertions:** Bảng: Type (Dropdown) | Property | Expected Value. Nút "+ Add Assertion".
**Tab Run:** Nút "Run Test". Results: Pass/Fail cho mỗi assertion. Stack trace nếu fail.

---

### Yêu Cầu G84: Rule-Admin-Patch — Hotfix Package

**Rule Type:** `Rule-Admin-Patch`
**Nhóm:** Administration — DevOps
**Mục đích:** Đóng gói hotfix — chứa danh sách rules cần patch. Dùng cho emergency fixes mà không cần full deployment.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Patch |
| `description` | String | Có | Mô tả lỗi và fix |
| `includedRules` | Array\<Object\> | Có | Rules trong patch |
| `includedRules[].class` | String | Có | Rule class |
| `includedRules[].name` | String | Có | Rule name |

**Designer:** Tab Definition (name, description), Tab Rules (multi-select rule picker), Tab Apply (nút "Apply Patch" + rollback option).

---

### Yêu Cầu G85: Rule-Obj-SLADefinition — Định Nghĩa SLA

**Rule Type:** `Rule-Obj-SLADefinition`
**Nhóm:** Case Management — SLA
**Mục đích:** Định nghĩa Service Level Agreement — goal (mục tiêu), deadline (hạn chót), passed-deadline (quá hạn). Mỗi mức có action riêng (notify, escalate, increase urgency).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên SLA |
| `appliesTo` | String | Có | Case Type áp dụng |
| `goal.days` | Integer | Không | Số ngày goal |
| `goal.hours` | Integer | Không | Số giờ goal |
| `goal.action` | String | Không | Activity khi đạt goal |
| `deadline.days` | Integer | Không | Số ngày deadline |
| `deadline.hours` | Integer | Không | Số giờ deadline |
| `deadline.action` | String | Không | Activity khi đạt deadline |
| `deadline.urgencyIncrease` | Integer | Không | Tăng urgency |
| `passedDeadline.repeats` | Boolean | Không | Lặp lại sau deadline |
| `passedDeadline.hoursInterval` | Integer | Không | Interval lặp (giờ) |
| `passedDeadline.action` | String | Không | Activity mỗi lần lặp |
| `passedDeadline.urgencyIncrease` | Integer | Không | Tăng urgency mỗi lần |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Goal** — Mục tiêu (yellow zone)
- Tab 2: **Deadline** — Hạn chót (red zone)
- Tab 3: **Passed Deadline** — Quá hạn (escalation)

**Layout Chi Tiết:**

**Tab Goal (Yellow):**
- Duration: Days (Number) + Hours (Number)
- Action: ActivityPicker
- Visual timeline indicator

**Tab Deadline (Red):**
- Duration: Days + Hours (phải > Goal)
- Action: ActivityPicker
- Urgency increase: Number

**Tab Passed Deadline:**
- Repeats (Checkbox)
- Interval: Hours (Number)
- Action: ActivityPicker
- Urgency increase per repeat: Number

**Visual:** Timeline bar hiển thị Goal → Deadline → Passed Deadline với color coding.

---

### Yêu Cầu G86: Rule-Obj-Ticket — Ticket (Flow Jump Point)

**Rule Type:** `Rule-Obj-Ticket`
**Nhóm:** Case Management — Flow Control
**Mục đích:** Định nghĩa điểm nhảy (jump point) trong Flow — cho phép nhảy đến một điểm cụ thể từ bất kỳ đâu. Dùng cho Withdraw, Cancel, Restart.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Ticket (VD: `WithdrawCase`) |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Description (TextArea). Ticket được reference trong Flow shapes.

---

### Yêu Cầu G87: Rule-Obj-AttachResource — Attachment Category

**Rule Type:** `Rule-Obj-AttachResource`
**Nhóm:** Case Management — Attachments
**Mục đích:** Định nghĩa loại attachment — category, required/optional, file type restrictions.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Attachment Category |
| `attachmentCategory` | String | Có | Category (VD: `IdentityDocument`) |
| `required` | Boolean | Không | Bắt buộc đính kèm |
| `allowedFileTypes` | Array\<String\> | Không | File types cho phép (VD: `pdf`, `jpg`, `png`) |
| `maxFileSizeMB` | Integer | Không | Kích thước tối đa (MB) |

**Designer:** Form: Name (Text), Category (Text), Required (Checkbox), Allowed Types (tag input), Max Size (Number).

---

### Yêu Cầu G88: Rule-Obj-Folder — Case Folder

**Rule Type:** `Rule-Obj-Folder`
**Nhóm:** Case Management — Organization
**Mục đích:** Nhóm nhiều Cases liên quan vào một Folder — VD: tất cả Cases vay vốn của cùng một khách hàng.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Folder |
| `description` | String | Không | Mô tả |
| `groupByProperty` | String | Không | Property dùng để nhóm (VD: `.CustomerID`) |

**Designer:** Form: Name (Text), Description (TextArea), Group By (PropertyPicker).

---

### Yêu Cầu G89: Rule-Obj-Cover — Parent-Child Case Relationship

**Rule Type:** `Rule-Obj-Cover`
**Nhóm:** Case Management — Hierarchy
**Mục đích:** Định nghĩa quan hệ parent-child giữa Cases — parent Case chứa nhiều child Cases. VD: Loan Application (parent) → Background Check + Valuation (children).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Cover |
| `childCaseTypes` | Array\<String\> | Có | Danh sách child Case Types |
| `autoCreateChildren` | Boolean | Không | Tự động tạo children khi parent created |
| `resolveParentWhen` | ENUM(`ALL_CHILDREN_RESOLVED`, `ANY_CHILD_RESOLVED`, `MANUAL`) | Không | Khi nào resolve parent |

**Designer:** Tab Definition (name), Tab Children (multi-select CaseTypePicker, auto-create toggle), Tab Resolution (resolve strategy).

---

### Yêu Cầu G90: Rule-Obj-WorkLink — Liên Kết Giữa Cases

**Rule Type:** `Rule-Obj-WorkLink`
**Nhóm:** Case Management — Relationships
**Mục đích:** Liên kết 2 Cases với nhau — VD: Case khiếu nại liên kết với Case khoản vay.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Link Type |
| `linkType` | ENUM(`RelatedTo`, `DependsOn`, `BlockedBy`, `DuplicateOf`, `ChildOf`) | Có | Loại liên kết |
| `description` | String | Không | Mô tả |

**Designer:** Form: Name (Text), Link Type (Dropdown), Description (TextArea).

---

### Yêu Cầu G91: Rule-Obj-ActivityType — Phân Loại Activity

**Rule Type:** `Rule-Obj-ActivityType`
**Nhóm:** Case Management — Metadata
**Mục đích:** Phân loại Activity — Utility, Connector, Framework. Dùng cho filtering và organization.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Activity Type |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Description (TextArea).

---

### Yêu Cầu G92: Rule-Router-ToSkilledGroup — Routing Theo Kỹ Năng

**Rule Type:** `Rule-Router-ToSkilledGroup`
**Nhóm:** Routing
**Mục đích:** Route assignment đến nhóm có kỹ năng phù hợp — VD: route đến underwriter có skill "ForeignLanguage_EN".

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Router |
| `requiredSkills` | Array\<String\> | Có | Danh sách skills yêu cầu |
| `minimumSkillLevel` | Integer | Không | Mức skill tối thiểu |
| `fallbackWorkbasket` | String | Không | Workbasket dự phòng |

**Designer:** Tab Skills (multi-select SkillPicker, minimum level slider), Tab Fallback (WorkbasketPicker).

---

### Yêu Cầu G93: Rule-Obj-Workbasket — Hàng Đợi Công Việc

**Rule Type:** `Rule-Obj-Workbasket`
**Nhóm:** Routing — Work Organization
**Mục đích:** Định nghĩa hàng đợi công việc (work queue) — gán cho nhóm/phòng ban. Assignments được route vào workbasket, members lấy việc từ đây.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Workbasket |
| `organization` | String | Có | Tổ chức |
| `division` | String | Không | Phòng ban |
| `unit` | String | Không | Đơn vị |
| `workGroup` | String | Không | Nhóm làm việc |
| `rolesAllowed` | Array\<String\> | Không | Roles được phép lấy việc |
| `contacts` | Array\<String\> | Không | Email liên hệ |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, tổ chức
- Tab 2: **Members** — Roles, work group
- Tab 3: **Monitoring** — Queue depth, avg wait time

**Layout Chi Tiết:**

**Tab Definition:** Name (Text), Organization (OrgPicker), Division (Text), Unit (Text).
**Tab Members:** Work Group (Text), Roles Allowed (multi-select RolePicker), Contacts (email tag input).
**Tab Monitoring:** Real-time: Queue depth, Avg wait time, Oldest item age.

---

### Yêu Cầu G94: Rule-Obj-Skill — Kỹ Năng Operator

**Rule Type:** `Rule-Obj-Skill`
**Nhóm:** Routing — Skills
**Mục đích:** Định nghĩa kỹ năng — gán cho Operators với rating. Dùng cho skill-based routing.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Skill |
| `description` | String | Không | Mô tả |
| `ratingScale.min` | Integer | Có | Rating tối thiểu |
| `ratingScale.max` | Integer | Có | Rating tối đa |

**Designer:** Form: Name (Text), Description (TextArea), Rating Scale: Min (Number) — Max (Number).

---

### Yêu Cầu G95: Rule-Obj-Corr — Correspondence (Email/Letter Template)

**Rule Type:** `Rule-Obj-Corr`
**Nhóm:** Messaging — Correspondence
**Mục đích:** Template email/thư tín — hỗ trợ merge fields từ Case data. Dùng cho notification, confirmation, marketing.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Correspondence |
| `channel` | ENUM(`Email`, `SMS`, `Letter`, `Push`) | Có | Kênh gửi |
| `subject` | String | Không | Tiêu đề (cho Email) |
| `body` | String (HTML) | Có | Nội dung (hỗ trợ merge fields `<<.PropertyName>>`) |
| `from` | String | Không | Sender |
| `cc` | Array\<String\> | Không | CC recipients |
| `attachments` | Array\<String\> | Không | Attachment rules |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Content** — Subject, body (rich text editor)
- Tab 2: **Recipients** — From, To, CC
- Tab 3: **Attachments** — File attachments
- Tab 4: **Preview** — Merge preview với sample data

**Layout Chi Tiết:**

**Tab Content:**
- `channel` (Dropdown)
- `subject` (Text — hỗ trợ merge fields `<<.X>>`)
- `body` (Rich text editor — WYSIWYG với merge field toolbar)
- Merge field picker: click property → insert `<<.PropertyName>>`

**Tab Recipients:**
- From (Text/PropertyPicker), To (PropertyPicker — email property), CC (multi-input)

**Tab Attachments:**
- Danh sách attachment rules, nút "+ Add Attachment"

**Tab Preview:**
- Chọn sample Case → render email với merged data
- Toggle: HTML / Plain text

---

### Yêu Cầu G96: Rule-File-Binary — Binary File Asset

**Rule Type:** `Rule-File-Binary`
**Nhóm:** File Assets
**Mục đích:** Lưu trữ file binary (hình ảnh, PDF, font) trong rule repository — dùng cho logo, icons, templates.







#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên file |
| `extension` | String | Có | File extension (VD: `png`, `pdf`) |
| `directory` | String | Không | Virtual directory |
| `contentBase64` | String | Có | File content (base64 encoded) |
| `mimeType` | String | Không | MIME type |

**Designer:** Tab Upload (drag-and-drop file upload, preview cho images), Tab Properties (name, directory, mime type).

---

### Yêu Cầu G97: Rule-File-Text — Text File Asset

**Rule Type:** `Rule-File-Text`
**Nhóm:** File Assets
**Mục đích:** Lưu trữ file text (JS, CSS, HTML, XML) trong rule repository — dùng cho custom scripts, stylesheets, templates.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên file |
| `extension` | String | Có | File extension (VD: `js`, `css`, `html`) |
| `content` | String | Có | File content (plain text) |

**Designer:** Code editor với syntax highlighting (auto-detect từ extension). Tab Properties (name, extension).

---

### Yêu Cầu G98: Rule-Obj-Validate — Validation Rule

**Rule Type:** `Rule-Obj-Validate`
**Nhóm:** Data Validation
**Mục đích:** Định nghĩa bộ validation rules cho một Class — kiểm tra required fields, format, business rules. Chạy trước khi save hoặc submit.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Validate rule |
| `validations` | Array\<Object\> | Có | Danh sách validations |
| `validations[].property` | String | Có | Property cần validate |
| `validations[].required` | Boolean | Không | Bắt buộc |
| `validations[].format` | ENUM(`REGEX`, `EMAIL`, `PHONE`, `URL`, `DATE`, `CUSTOM`) | Không | Format check |
| `validations[].pattern` | String | Không | Regex pattern (cho REGEX) |
| `validations[].condition` | String | Không | When rule (cho CUSTOM) |
| `validations[].errorMessage` | String | Có | Error message key |
| `validations[].minValue` | Any | Không | Giá trị tối thiểu |
| `validations[].maxValue` | Any | Không | Giá trị tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Validations** — Bảng validation rules
- Tab 2: **Test** — Nhập data, chạy validate

**Layout Chi Tiết:**

**Tab Validations:**
- Bảng: Property (PropertyPicker) | Required | Format | Pattern/Condition | Error Message
- Nút "+ Add Validation"
- Mỗi row expandable: hiện thêm min/max, custom condition

**Tab Test:**
- JSON editor: nhập sample data
- Nút "Validate"
- Hiển thị: danh sách errors (property + message)

**Validation Rules:**
- Phải có ít nhất 1 validation
- Error message phải có giá trị
- Regex pattern phải hợp lệ

---

### Yêu Cầu G99: Rule-Obj-DataTransform (đã mô tả tại G13)

> Xem G13 cho đặc tả đầy đủ.

---

### Yêu Cầu G100: Rule-Decision-Scorecard — Bảng Chấm Điểm

**Rule Type:** `Rule-Decision-Scorecard`
**Nhóm:** AI & Decision
**Mục đích:** Bảng chấm điểm — mỗi property có ranges với scores, tổng score quyết định kết quả. Dùng cho credit scoring, eligibility check.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Scorecard |
| `properties` | Array\<Object\> | Có | Properties chấm điểm |
| `properties[].property` | String | Có | Property |
| `properties[].ranges` | Array\<Object\> | Có | Ranges và scores |
| `properties[].ranges[].condition` | String | Có | Condition (VD: `< 25`) |
| `properties[].ranges[].score` | Integer | Có | Score |
| `finalScoreCutoffs` | Array\<Object\> | Có | Cutoff thresholds |
| `finalScoreCutoffs[].condition` | String | Có | Condition trên tổng score |
| `finalScoreCutoffs[].result` | String | Có | Kết quả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Scoring** — Properties và ranges
- Tab 2: **Cutoffs** — Final score thresholds
- Tab 3: **Test** — Nhập data, tính score

**Layout Chi Tiết:**

**Tab Scoring:** Accordion mỗi property → bảng ranges: Condition | Score. Nút "+ Add Property", "+ Add Range".
**Tab Cutoffs:** Bảng: Condition (VD: `< 50`) | Result (VD: `REJECT`). Ordered top-down.
**Tab Test:** Form nhập values → hiển thị per-property scores + total + result.

---

### Yêu Cầu G101: Rule-Decision-ContactPolicy — Chính Sách Liên Hệ

**Rule Type:** `Rule-Decision-ContactPolicy`
**Nhóm:** AI & Decision — NBA
**Mục đích:** Giới hạn số lần liên hệ khách hàng — VD: tối đa 2 email marketing/tuần.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Policy |
| `channel` | ENUM(`Email`, `SMS`, `Push`, `Call`, `All`) | Có | Kênh |
| `maxContacts` | Integer | Có | Số lần tối đa |
| `timePeriodDays` | Integer | Có | Trong khoảng thời gian (ngày) |

**Designer:** Form: Channel (Dropdown), Max Contacts (Number), Time Period (Number + "days").

---

### Yêu Cầu G102: Rule-Decision-PredictiveModel — PMML Model Import

**Rule Type:** `Rule-Decision-PredictiveModel`
**Nhóm:** AI & Decision
**Mục đích:** Import mô hình ML từ PMML/H2O — dùng cho prediction mà không cần retrain trong platform.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Model |
| `modelType` | ENUM(`PMML`, `H2O`, `ONNX`) | Có | Format |
| `modelFile` | String | Có | Model file reference |
| `outputProperty` | String | Có | Property nhận kết quả prediction |
| `inputMappings` | Array\<Object\> | Không | Input feature mappings |

**Designer:** Tab Upload (drag-and-drop model file), Tab Mappings (input features → properties), Tab Test (predict với sample data).

---

### Yêu Cầu G103: Rule-Decision-TextAnalyzer — NLP Text Analysis

**Rule Type:** `Rule-Decision-TextAnalyzer`
**Nhóm:** AI & Decision
**Mục đích:** Phân tích văn bản — sentiment analysis, entity extraction, topic classification.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Analyzer |
| `nlpProvider` | String | Có | NLP provider |
| `detectSentiment` | Boolean | Không | Phát hiện sentiment |
| `detectEntities` | Boolean | Không | Phát hiện entities |
| `detectTopics` | Boolean | Không | Phát hiện topics |
| `customDictionary` | String | Không | Custom dictionary reference |

**Designer:** Tab Definition (provider, features toggle), Tab Dictionary (custom terms), Tab Test (paste text, view analysis results).

---

### Yêu Cầu G104: Rule-Router-ToWorkbasket — Routing Đến Workbasket

**Rule Type:** `Rule-Router-ToWorkbasket`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến một Workbasket (hàng đợi nhóm) cụ thể.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `workbasket` | String | Có | Tên Workbasket đích |
| `fallbackWorkbasket` | String | Không | Workbasket dự phòng nếu đích không khả dụng |
| `priorityOverride` | Integer | Không | Ghi đè mức ưu tiên (1-100) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `workbasket` (WorkbasketPicker — dropdown danh sách Workbasket đã đăng ký)
- `fallbackWorkbasket` (WorkbasketPicker — optional)
- `priorityOverride` (Number input — optional)

---

### Yêu Cầu G105: Rule-Router-ToWorklist — Routing Đến Worklist Cá Nhân

**Rule Type:** `Rule-Router-ToWorklist`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến Worklist của một Operator cụ thể.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `operatorId` | String | Có | Operator ID hoặc property reference (VD: `Param.CurrentOperator`) |
| `usePropertyRef` | Boolean | Không | `true` nếu `operatorId` là property reference |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- Toggle: "Chọn Operator cố định" / "Dùng Property Reference"
- Nếu cố định: `operatorId` (OperatorPicker — dropdown)
- Nếu property ref: `operatorId` (PropertyPicker — chọn property chứa operator ID)

---

### Yêu Cầu G106: Rule-Router-ToReportingManager — Routing Đến Manager

**Rule Type:** `Rule-Router-ToReportingManager`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến reporting manager của operator hiện tại hoặc operator chỉ định.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `employeeOperatorId` | String | Có | Property reference chứa Operator ID (thường `Operator.ID`) |
| `managerLevel` | Integer | Không | Cấp manager (1 = trực tiếp, 2 = cấp trên nữa). Mặc định 1 |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `employeeOperatorId` (PropertyPicker — mặc định `Operator.ID`)
- `managerLevel` (Number input — mặc định 1)

---

### Yêu Cầu G107: Rule-Router-ToCaseWorker — Routing Đến Case Worker

**Rule Type:** `Rule-Router-ToCaseWorker`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến người đã từng làm việc trên Case (Creator, Previous Worker, hoặc worker tại Step cụ thể).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `role` | ENUM(`Creator`, `PreviousWorker`, `SpecificStep`) | Có | Vai trò của worker cần route đến |
| `specificStepName` | String | Không | Tên Step cụ thể (bắt buộc khi `role` = `SpecificStep`) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `role` (Dropdown: Creator / Previous Worker / Specific Step)
- `specificStepName` (Text input — hiển thị khi chọn `SpecificStep`, có autocomplete từ Flow steps)

---

### Yêu Cầu G108: Rule-Declare-Collection — Validation Collection

**Rule Type:** `Rule-Declare-Collection`
**Nhóm:** Advanced Logic & Declarative
**Mục đích:** Nhóm nhiều Validate rules thành một collection — chạy tuần tự, dừng khi gặp lỗi hoặc chạy hết.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `steps` | Array\<CollectionStep\> | Có | Danh sách Validate rules |
| `steps[].ruleType` | String | Có | Loại rule (thường `Rule-Obj-Validate`) |
| `steps[].name` | String | Có | Tên rule |
| `stopOnFirstError` | Boolean | Không | Dừng khi gặp lỗi đầu tiên. Mặc định `false` |

#### Mô Tả Màn Hình Designer

**Layout:** Form + Ordered List.
- `stopOnFirstError` (Checkbox)
- Section "Validation Steps": Ordered list — mỗi item là RuleReference picker (chỉ hiển thị `Rule-Obj-Validate`). Có nút "Add Step", drag-and-drop sắp xếp thứ tự. Nút "Remove" cho mỗi item.

---

### Yêu Cầu G109: Rule-Organization — Định Nghĩa Tổ Chức

**Rule Type:** `Rule-Organization`
**Nhóm:** Organization & Application
**Mục đích:** Định nghĩa tổ chức cấp cao nhất trong hệ thống phân cấp Organization → Division → Unit.





#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên tổ chức |
| `description` | String | Không | Mô tả |
| `associatedDomain` | String | Không | Domain liên kết (VD: `fecredit.com.vn`) |
| `defaultLocale` | String | Không | Locale mặc định (VD: `vi_VN`) |
| `defaultTimezone` | String | Không | Timezone (VD: `Asia/Ho_Chi_Minh`) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- Section "General": `name` (Text), `description` (TextArea)
- Section "Settings": `associatedDomain` (Text), `defaultLocale` (Dropdown), `defaultTimezone` (Dropdown)

---

### Yêu Cầu G110: Rule-OrgDivision — Phòng Ban

**Rule Type:** `Rule-OrgDivision`
**Nhóm:** Organization & Application
**Mục đích:** Định nghĩa phòng ban (Division) trong tổ chức.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên phòng ban |
| `organization` | String | Có | Tổ chức cha |
| `costCenter` | String | Không | Mã trung tâm chi phí |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `organization` (OrgPicker — dropdown danh sách Organization)
- `name` (Text), `costCenter` (Text), `description` (TextArea)

---

### Yêu Cầu G111: Rule-OrgUnit — Đơn Vị

**Rule Type:** `Rule-OrgUnit`
**Nhóm:** Organization & Application
**Mục đích:** Định nghĩa đơn vị (Unit) trong phòng ban.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên đơn vị |
| `division` | String | Có | Phòng ban cha |
| `reportingManager` | String | Không | Operator ID của manager |
| `workGroup` | String | Không | Work group liên kết |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `division` (DivisionPicker — dropdown)
- `name` (Text), `reportingManager` (OperatorPicker), `workGroup` (Text)

---

### Yêu Cầu G112: Rule-Admin-Agent — Background Agent

**Rule Type:** `Rule-Admin-Agent`
**Nhóm:** System Administration
**Mục đích:** Định nghĩa background agent chạy định kỳ (legacy pattern — xem G75 JobScheduler cho phiên bản mới hơn).


![Dev Studio — Danh sách Agent Schedule instances](../../../screenshots/123-agent-schedule-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Ruleset chứa agent |
| `intervalSeconds` | Integer | Có | Khoảng cách giữa các lần chạy (giây) |
| `activity` | String | Có | Activity reference để thực thi |
| `enabled` | Boolean | Có | Bật/tắt agent |
| `nodeClassification` | Array\<String\> | Không | Loại node được phép chạy |
| `maxConcurrent` | Integer | Không | Số instance chạy đồng thời tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `rulesetName` (RulesetPicker), `activity` (ActivityPicker), `enabled` (Toggle)
- Tab 2: **Schedule** — `intervalSeconds` (Number + helper text "VD: 3600 = 1 giờ"), `maxConcurrent` (Number)
- Tab 3: **Node** — `nodeClassification` (Multi-select chips: WebUser, BackgroundProcessing, Search)

---

### Yêu Cầu G113: Rule-Admin-PurgeArchive — Purge & Archive

**Rule Type:** `Rule-Admin-PurgeArchive`
**Nhóm:** System Administration
**Mục đích:** Cấu hình purge/archive cho dữ liệu cũ — tự động di chuyển hoặc xóa records quá hạn.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `archiveAgeDays` | Integer | Có | Số ngày trước khi archive |
| `targetStorage` | ENUM(`S3_ARCHIVE`, `DB_ARCHIVE`, `DELETE`) | Có | Đích lưu trữ |
| `purgeCondition` | String | Không | When Rule reference — điều kiện bổ sung |
| `appliesTo` | String | Có | Class áp dụng (VD: `Work-Loan`) |
| `batchSize` | Integer | Không | Số records xử lý mỗi batch. Mặc định 500 |
| `schedule` | String | Không | CRON expression cho lịch chạy |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `appliesTo` (ClassPicker), `archiveAgeDays` (Number), `targetStorage` (Dropdown)
- Tab 2: **Conditions** — `purgeCondition` (WhenRulePicker), Preview: hiển thị số records sẽ bị ảnh hưởng
- Tab 3: **Schedule** — `schedule` (CRON editor), `batchSize` (Number)

---

### Yêu Cầu G114: Rule-Admin-Email-Account — Email Account

**Rule Type:** `Rule-Admin-Email-Account`
**Nhóm:** System Administration
**Mục đích:** Cấu hình email account (SMTP gửi / IMAP nhận) cho hệ thống.





#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `smtpHost` | String | Có | SMTP server hostname |
| `smtpPort` | Integer | Có | SMTP port (25, 465, 587) |
| `useSSL` | Boolean | Có | Sử dụng SSL/TLS |
| `useTLS` | Boolean | Không | Sử dụng STARTTLS |
| `username` | String | Có | Username đăng nhập |
| `password` | String | Có | Password (encrypted) |
| `fromAddress` | String | Có | Địa chỉ gửi mặc định |
| `fromDisplayName` | String | Không | Tên hiển thị |
| `imapHost` | String | Không | IMAP server (cho nhận email) |
| `imapPort` | Integer | Không | IMAP port |
| `imapFolder` | String | Không | Folder theo dõi (mặc định `INBOX`) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **SMTP (Gửi)** — `smtpHost` (Text), `smtpPort` (Number), `useSSL`/`useTLS` (Toggles), `username` (Text), `password` (Password input), `fromAddress` (Email input), `fromDisplayName` (Text)
- Tab 2: **IMAP (Nhận)** — `imapHost` (Text), `imapPort` (Number), `imapFolder` (Text)
- Tab 3: **Test** — Nút "Send Test Email" (nhập địa chỉ đích), kết quả: thành công/thất bại + log

---

### Yêu Cầu G115: Rule-Admin-Service-Package — Service Package

**Rule Type:** `Rule-Admin-Service-Package`
**Nhóm:** System Administration
**Mục đích:** Nhóm các Service rules (REST, SOAP, JMS...) thành package — quản lý authentication, versioning, và access control tập trung.






#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên package |
| `requiresAuthentication` | Boolean | Có | Yêu cầu xác thực |
| `accessGroup` | String | Không | Access Group cho unauthenticated requests |
| `version` | String | Không | Phiên bản package |
| `rateLimitPerMinute` | Integer | Không | Giới hạn request/phút |
| `corsAllowedOrigins` | Array\<String\> | Không | CORS allowed origins |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `version` (Text), `requiresAuthentication` (Toggle)
- Tab 2: **Security** — `accessGroup` (AccessGroupPicker), `rateLimitPerMinute` (Number), `corsAllowedOrigins` (Tag input — nhập nhiều origins)

---

### Yêu Cầu G116: Rule-UI-Portal — Định Nghĩa Portal

**Rule Type:** `Rule-UI-Portal`
**Nhóm:** Advanced UI
**Mục đích:** Định nghĩa Portal — màn hình chính cho một role (User Portal, Developer Studio, Admin Console).


#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Portal |
| `type` | ENUM(`USER`, `DEVELOPER`, `ADMIN`) | Có | Loại Portal |
| `role` | String | Không | Access Role mặc định |
| `harnessName` | String | Có | Harness rule chứa layout chính |
| `navigationRule` | String | Không | Navigation rule cho menu |
| `themeRef` | String | Không | Theme rule reference |
| `logoUrl` | String | Không | URL logo hiển thị |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `type` (Dropdown), `role` (AccessRolePicker)
- Tab 2: **Layout** — `harnessName` (HarnessPicker), `navigationRule` (NavigationPicker)
- Tab 3: **Branding** — `themeRef` (ThemePicker), `logoUrl` (File upload / URL input)
- Tab 4: **Preview** — Hiển thị preview Portal layout

---

### Yêu Cầu G117: Rule-UI-Component — Custom Component

**Rule Type:** `Rule-UI-Component`
**Nhóm:** Advanced UI
**Mục đích:** Đăng ký custom React/Web Component vào hệ thống — cho phép mở rộng UI bằng component tùy chỉnh.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên component |
| `framework` | ENUM(`REACT`, `WEB_COMPONENT`) | Có | Framework |
| `scriptFile` | String | Có | Đường dẫn file JS (Rule-File-Text reference) |
| `cssFile` | String | Không | Đường dẫn file CSS |
| `inputProps` | Array\<PropDef\> | Không | Danh sách input properties |
| `inputProps[].name` | String | Có | Tên prop |
| `inputProps[].type` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `OBJECT`, `ARRAY`) | Có | Kiểu dữ liệu |
| `inputProps[].required` | Boolean | Không | Bắt buộc |
| `outputEvents` | Array\<String\> | Không | Danh sách events component phát ra |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `framework` (Dropdown), `scriptFile` (FilePicker), `cssFile` (FilePicker)
- Tab 2: **Properties** — Bảng `inputProps`: Name, Type (Dropdown), Required (Checkbox). Nút "Add Property"
- Tab 3: **Events** — Danh sách `outputEvents` (Tag input)
- Tab 4: **Preview** — Render component với sample props

---

### Yêu Cầu G118: Rule-UI-Control — Legacy UI Control

**Rule Type:** `Rule-UI-Control`
**Nhóm:** Advanced UI
**Mục đích:** Định nghĩa legacy UI control (HTML + JS) — dùng cho backward compatibility với controls không phải React.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên control |
| `htmlSource` | String | Có | HTML template source |
| `jsFunction` | String | Không | JavaScript function name |
| `cssClass` | String | Không | CSS class áp dụng |
| `supportedDataTypes` | Array\<String\> | Không | Kiểu dữ liệu hỗ trợ (TEXT, INTEGER, DATE...) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **HTML** — `htmlSource` (CodeEditor — HTML syntax highlighting)
- Tab 2: **JavaScript** — `jsFunction` (CodeEditor — JS syntax highlighting)
- Tab 3: **Settings** — `cssClass` (Text), `supportedDataTypes` (Multi-select chips)
- Tab 4: **Preview** — Render control với sample data

---

### Yêu Cầu G119: Rule-Message — System Message

**Rule Type:** `Rule-Message`
**Nhóm:** UX & Localization
**Mục đích:** Định nghĩa system message / error message — hỗ trợ đa ngôn ngữ và placeholders.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Mã message (VD: `MSG_InvalidPhone`) |
| `category` | ENUM(`ERROR`, `WARNING`, `INFO`, `SUCCESS`) | Có | Loại message |
| `messageText` | String | Có | Nội dung (hỗ trợ placeholders `{1}`, `{2}`, `{3}`) |
| `localizations` | Map\<String, String\> | Không | Bản dịch theo locale (VD: `{"vi_VN": "Số điện thoại không hợp lệ"}`) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `name` (Text — readonly sau khi tạo)
- `category` (Dropdown — color coded: ERROR=red, WARNING=orange, INFO=blue, SUCCESS=green)
- `messageText` (TextArea — với placeholder helper: nút chèn `{1}`, `{2}`)
- Section "Localizations": Bảng key-value — Locale (Dropdown), Message Text (TextArea). Nút "Add Language"

---

### Yêu Cầu G120: Rule-UITemplate — Layout Template

**Rule Type:** `Rule-UITemplate`
**Nhóm:** Advanced UI
**Mục đích:** Định nghĩa layout template cho forms — xác định regions (vùng) mà Section có thể đặt content vào.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên template |
| `regions` | Array\<Region\> | Có | Danh sách vùng |
| `regions[].name` | String | Có | Tên vùng (VD: `header`, `main`, `sidebar`) |
| `regions[].gridArea` | String | Có | CSS grid area name |
| `cssGridTemplate` | String | Có | CSS grid-template-areas (VD: `"header header" "main sidebar"`) |
| `cssGridColumns` | String | Không | CSS grid-template-columns (VD: `3fr 1fr`) |
| `cssGridRows` | String | Không | CSS grid-template-rows |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Visual Editor** — Grid editor kéo thả: hiển thị grid layout, kéo thả regions vào ô. Tự động sinh `cssGridTemplate`
- Tab 2: **Code** — Hiển thị CSS grid code (editable)
- Tab 3: **Preview** — Render template với placeholder content trong mỗi region

---

### Yêu Cầu G121: Rule-Deployment-Pipeline — CI/CD Pipeline

**Rule Type:** `Rule-Deployment-Pipeline`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Định nghĩa CI/CD pipeline — các stages triển khai từ DEV đến PROD.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên pipeline |
| `stages` | Array\<PipelineStage\> | Có | Danh sách stages |
| `stages[].name` | String | Có | Tên stage (VD: `DEV`, `QA`, `UAT`, `PROD`) |
| `stages[].autoPromote` | Boolean | Có | Tự động promote sang stage tiếp theo |
| `stages[].approvers` | Array\<String\> | Không | Danh sách approver (bắt buộc nếu `autoPromote` = false) |
| `stages[].preDeployActivity` | String | Không | Activity chạy trước deploy |
| `stages[].postDeployActivity` | String | Không | Activity chạy sau deploy |
| `notificationOnFailure` | String | Không | Email/Slack webhook khi fail |

#### Mô Tả Màn Hình Designer

**Layout:** Visual Pipeline Editor.
- Hiển thị stages dạng cột ngang (giống Kanban), mỗi cột là một stage
- Mỗi stage card: Name, Auto-promote toggle, Approvers list (nếu manual)
- Nút "Add Stage" ở cuối
- Drag-and-drop sắp xếp thứ tự stages
- Panel chi tiết khi click vào stage: pre/post deploy activities, notification config

---

### Yêu Cầu G122: Rule-Deployment-Profile — Deployment Profile

**Rule Type:** `Rule-Deployment-Profile`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Deployment profile — chỉ định repository, products, và cấu hình triển khai.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên profile |
| `repositoryId` | String | Có | Repository đích |
| `includedProducts` | Array\<String\> | Có | Danh sách Product (RAP) rules |
| `targetSystem` | String | Không | Target system reference |
| `deploymentMode` | ENUM(`FULL`, `INCREMENTAL`) | Không | Chế độ deploy |

#### Mô Tả Màn Hình Designer

**Layout:** Form.
- `name` (Text), `repositoryId` (Dropdown — danh sách repositories)
- `includedProducts` (Multi-select ProductPicker)
- `targetSystem` (SystemPicker), `deploymentMode` (Radio: Full / Incremental)

---

### Yêu Cầu G123: Rule-Admin-AgileStudio — Agile Project Config

**Rule Type:** `Rule-Admin-AgileStudio`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Cấu hình Agile project management — sprint duration, project prefix, backlog settings.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên project |
| `projectPrefix` | String | Có | Prefix cho stories/bugs (VD: `BPM`) |
| `sprintDurationWeeks` | Integer | Có | Thời lượng sprint (tuần) |
| `defaultPriority` | ENUM(`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`) | Không | Mức ưu tiên mặc định |
| `boardColumns` | Array\<String\> | Không | Cột trên Kanban board |

#### Mô Tả Màn Hình Designer

**Layout:** Form.
- `name` (Text), `projectPrefix` (Text — uppercase only)
- `sprintDurationWeeks` (Number — 1-4), `defaultPriority` (Dropdown)
- `boardColumns` (Ordered tag input — mặc định: To Do, In Progress, Review, Done)

---

### Yêu Cầu G124: Rule-RuleTest-Suite — Test Suite

**Rule Type:** `Rule-RuleTest-Suite`
**Nhóm:** Testing & QA
**Mục đích:** Nhóm nhiều test cases thành suite — chạy batch và báo cáo kết quả tổng hợp.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên test suite |
| `testCases` | Array\<String\> | Có | Danh sách Rule-RuleTest-Case references |
| `runInParallel` | Boolean | Không | Chạy song song. Mặc định `false` |
| `stopOnFirstFailure` | Boolean | Không | Dừng khi gặp failure đầu tiên |
| `tags` | Array\<String\> | Không | Tags phân loại (VD: `smoke`, `regression`) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Test Cases** — Multi-select TestCasePicker. Hiển thị danh sách với checkbox. Nút "Add Test Case"
- Tab 2: **Settings** — `runInParallel` (Toggle), `stopOnFirstFailure` (Toggle), `tags` (Tag input)
- Tab 3: **Run** — Nút "Run All". Progress bar. Results summary: Passed/Failed/Skipped counts. Chi tiết từng test case: status, duration, error message

---

### Yêu Cầu G125: Rule-Admin-Release — Release Management

**Rule Type:** `Rule-Admin-Release`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Quản lý release — target date, scope (epics/stories), và trạng thái release.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên release (VD: `Release 2.1`) |
| `targetDate` | Date | Có | Ngày target release |
| `scope` | Array\<String\> | Không | Danh sách epics/stories |
| `status` | ENUM(`PLANNING`, `IN_PROGRESS`, `TESTING`, `RELEASED`, `CANCELLED`) | Có | Trạng thái |
| `releaseNotes` | String | Không | Ghi chú release (Rich text) |
| `deploymentProfileRef` | String | Không | Deployment Profile reference |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `targetDate` (DatePicker), `status` (Dropdown — color coded)
- Tab 2: **Scope** — Multi-select story/epic picker. Hiển thị progress: % stories completed
- Tab 3: **Release Notes** — `releaseNotes` (Rich Text Editor)
- Tab 4: **Deploy** — `deploymentProfileRef` (ProfilePicker). Nút "Deploy to Next Stage"


### Yêu Cầu G126: Rule-Admin-System — Định Nghĩa Hệ Thống (System Node)


**Rule Type:** `Rule-Admin-System`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa một System (cụm server) trong topology triển khai. Mỗi System chứa nhiều Node, quản lý cấu hình cluster, load balancing, và node classification.





#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên system (VD: `Production-Cluster-01`) |

| `description` | String | Không | Mô tả mục đích |

| `productionLevel` | ENUM(`DEVELOPMENT`, `QA`, `STAGING`, `PRODUCTION`) | Có | Mức môi trường |

| `nodes` | Array\<NodeRef\> | Không | Danh sách node references |

| `nodes[].nodeId` | String | Có | ID node |

| `nodes[].host` | String | Có | Hostname/IP |

| `nodes[].port` | Integer | Có | Port |

| `nodes[].classification` | Array\<String\> | Không | Node types: `WebUser`, `BackgroundProcessing`, `Search`, `RealTime` |

| `loadBalancerUrl` | String | Không | URL load balancer |

| `databaseConfig` | Object | Có | Cấu hình database connection |

| `databaseConfig.jdbcUrl` | String | Có | JDBC URL |

| `databaseConfig.schema` | String | Có | Schema name |

| `searchConfig` | Object | Không | Elasticsearch/OpenSearch config |

| `kafkaConfig` | Object | Không | Kafka cluster config |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `name` (Text), `description` (TextArea), `productionLevel` (Dropdown — color coded)

- Tab 2: **Nodes** — Bảng danh sách nodes: Node ID | Host | Port | Classification | Status. Nút "+ Add Node"

- Tab 3: **Database** — `jdbcUrl` (Text), `schema` (Text), Connection Pool settings. Nút "Test Connection"

- Tab 4: **Infrastructure** — `loadBalancerUrl`, `searchConfig`, `kafkaConfig`

- Tab 5: **Monitoring** — Dashboard nhúng: Node health, JVM metrics, Active sessions


---


### Yêu Cầu G127: Rule-Admin-System-Node — Node Trong Cluster


**Rule Type:** `Rule-Admin-System-Node`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa một Node (instance JVM) trong System. Quản lý classification, agent schedules, và resource allocation.


![Dev Studio — Danh sách System Node instances](../../../screenshots/138-system-node-instance-list.png)

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `nodeId` | String | Có | ID duy nhất (VD: `node-01`) |

| `systemRef` | String | Có | Reference đến Rule-Admin-System |

| `host` | String | Có | Hostname hoặc IP address |

| `port` | Integer | Có | HTTP port (VD: `8080`) |

| `classification` | Array\<String\> | Có | Vai trò: `WebUser`, `BackgroundProcessing`, `Search`, `RealTime`, `BatchProcessing` |

| `jvmArgs` | String | Không | JVM arguments (VD: `-Xmx4g -XX:+UseZGC`) |

| `maxThreads` | Integer | Không | Số Virtual Threads tối đa |

| `agentSchedules` | Array\<AgentRef\> | Không | Danh sách agents chạy trên node |

| `status` | ENUM(`RUNNING`, `STOPPED`, `QUIESCED`, `FAILED`) | Có | Trạng thái hiện tại |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `nodeId` (readonly), `host`, `port`, `classification` (Multi-select chips), `status` (Badge)

- Tab 2: **JVM** — `jvmArgs` (Code editor), `maxThreads` (Slider). JVM metrics display

- Tab 3: **Agents** — Bảng: Agent Name | Enabled (Toggle) | Interval | Last Run | Status. Nút "Run Now"

- Tab 4: **Requestors** — Active sessions: Requestor ID | Operator | Type | Duration | Actions (Kill)


---


### Yêu Cầu G128: Rule-Admin-RequestorPool — Quản Lý Connection Pool


**Rule Type:** `Rule-Admin-RequestorPool`

**Nhóm:** System Administration

**Mục đích:** Cấu hình pool requestor cho batch processing và background agents.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên pool |

| `requestorType` | String | Có | Loại requestor (`BATCH`, `BROWSER`, `API`) |

| `minSize` | Integer | Có | Số requestor tối thiểu |

| `maxSize` | Integer | Có | Số requestor tối đa |

| `idleTimeoutMinutes` | Integer | Không | Timeout idle (phút) |

| `maxLifetimeMinutes` | Integer | Không | Thời gian sống tối đa |

| `accessGroup` | String | Có | Access Group mặc định |

| `recyclePolicy` | ENUM(`AFTER_EACH_USE`, `ON_TIMEOUT`, `NEVER`) | Không | Chính sách tái sử dụng |


#### Mô Tả Màn Hình Designer


**Layout:** Form đơn giản.

- `name`, `requestorType` (Dropdown), `minSize`/`maxSize` (Number — validation: min ≤ max)

- `idleTimeoutMinutes`/`maxLifetimeMinutes` (Number), `accessGroup` (Picker), `recyclePolicy` (Radio)

- **Pool Status Panel:** Current/Active/Idle/Waiting counts. Usage bar chart


---


### Yêu Cầu G129: Rule-Admin-RequestorType — Loại Requestor


**Rule Type:** `Rule-Admin-RequestorType`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa loại requestor — BROWSER cho user, BATCH cho background, API cho service calls.


![Dev Studio — Danh sách Requestor Type instances](../../../screenshots/131-requestor-type-instance-list.png)

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên loại (`BROWSER`, `BATCH`, `API`, `PORTAL`) |

| `description` | String | Không | Mô tả |

| `timeoutMinutes` | Integer | Có | Session timeout (phút) |

| `maxInstances` | Integer | Không | Giới hạn số instance đồng thời |

| `authenticationRequired` | Boolean | Có | Yêu cầu xác thực |

| `defaultAccessGroup` | String | Không | Access Group mặc định |

| `clipboardSizeLimit` | Integer | Không | Giới hạn clipboard (KB) |


#### Mô Tả Màn Hình Designer


**Layout:** Form đơn giản.

- `name`, `description`, `timeoutMinutes`, `maxInstances`, `authenticationRequired` (Toggle), `defaultAccessGroup` (Picker), `clipboardSizeLimit` (Number — KB)


---


### Yêu Cầu G130: Rule-Admin-DB-Name — Database Connection


**Rule Type:** `Rule-Admin-DB-Name`

**Nhóm:** System Administration

**Mục đích:** Cấu hình kết nối database — JDBC URL, connection pool, schema mapping.


![Dev Studio — Danh sách Database instances](../../../screenshots/128-database-instance-list.png)


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên database (VD: `PegaDATA`) |

| `databaseType` | ENUM(`POSTGRESQL`, `ORACLE`, `MSSQL`, `MYSQL`) | Có | Loại database |

| `jdbcUrl` | String | Có | JDBC connection URL |

| `username` | String | Có | Database username |

| `password` | String | Có | Encrypted password |

| `schema` | String | Không | Default schema |

| `connectionPool.minIdle` | Integer | Có | Minimum idle connections |

| `connectionPool.maxActive` | Integer | Có | Maximum active connections |

| `connectionPool.maxWaitMs` | Integer | Không | Max wait time (ms) |

| `connectionPool.validationQuery` | String | Không | Health check query |

| `sslEnabled` | Boolean | Không | Bật SSL/TLS |

| `sslCertRef` | String | Không | Reference đến Rule-Admin-Cert |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Connection** — `name`, `databaseType` (Dropdown + icon), `jdbcUrl` (monospace), `username`, `password` (masked), `schema`. Nút "Test Connection"

- Tab 2: **Pool** — `minIdle`, `maxActive`, `maxWaitMs`, `validationQuery`. Pool metrics

- Tab 3: **SSL** — `sslEnabled` (Toggle), `sslCertRef` (CertPicker)

- Tab 4: **Tables** — Class-to-Table mappings: Class Name | Table Name | Schema | Row Count


---


### Yêu Cầu G131: Rule-Admin-Dictionary — Data Dictionary


**Rule Type:** `Rule-Admin-Dictionary`

**Nhóm:** System Administration

**Mục đích:** Quản lý từ điển dữ liệu — định nghĩa chuẩn cho property names, types, validation rules.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên dictionary entry |

| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`) | Có | Kiểu dữ liệu chuẩn |

| `maxLength` | Integer | Không | Độ dài tối đa (cho TEXT) |

| `precision` | Integer | Không | Số chữ số thập phân |

| `validationPattern` | String | Không | Regex pattern |

| `allowedValues` | Array\<String\> | Không | Danh sách giá trị cho phép |

| `description` | String | Không | Mô tả nghiệp vụ |

| `category` | String | Không | Phân loại (`Financial`, `Personal`, `Address`) |


#### Mô Tả Màn Hình Designer


- **List View:** Bảng: Name | Type | Category | Used By (count). Filter + Search

- **Detail View:** `name`, `dataType` (Dropdown), `maxLength`/`precision`, `validationPattern`, `allowedValues` (Tag input), `description`, `category`


---


### Yêu Cầu G132: Rule-Admin-Security-Dictionary — Password Policy


**Rule Type:** `Rule-Admin-Security-Dictionary`

**Nhóm:** Security & Administration

**Mục đích:** Định nghĩa chính sách mật khẩu — complexity, expiration, lockout.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên policy |

| `minLength` | Integer | Có | Độ dài tối thiểu |

| `requireUppercase` | Boolean | Có | Yêu cầu chữ hoa |

| `requireLowercase` | Boolean | Có | Yêu cầu chữ thường |

| `requireDigit` | Boolean | Có | Yêu cầu số |

| `requireSpecialChar` | Boolean | Có | Yêu cầu ký tự đặc biệt |

| `expirationDays` | Integer | Không | Số ngày hết hạn (0 = không) |

| `historyCount` | Integer | Không | Số mật khẩu cũ không trùng |

| `lockoutAttempts` | Integer | Không | Số lần thử sai trước khi khóa |

| `lockoutDurationMinutes` | Integer | Không | Thời gian khóa (phút) |


#### Mô Tả Màn Hình Designer


- **Complexity:** `minLength`, 4 toggles (uppercase/lowercase/digit/special). Password strength preview

- **Expiration:** `expirationDays`, `historyCount`

- **Lockout:** `lockoutAttempts`, `lockoutDurationMinutes`


---


### Yêu Cầu G133: Rule-Admin-Cert — Certificate Store


**Rule Type:** `Rule-Admin-Cert`

**Nhóm:** Security & Administration

**Mục đích:** Quản lý SSL/TLS certificates — import, renewal tracking, mapping cho connectors.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên certificate |

| `certType` | ENUM(`TRUSTSTORE`, `KEYSTORE`, `CLIENT_CERT`) | Có | Loại |

| `format` | ENUM(`JKS`, `PKCS12`, `PEM`) | Có | Định dạng |

| `alias` | String | Không | Alias trong keystore |

| `expirationDate` | DateTime | Không | Ngày hết hạn |

| `issuer` | String | Không | Tổ chức phát hành |

| `autoRenew` | Boolean | Không | Tự động gia hạn |

| `keystorePassword` | String | Có | Encrypted password |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Info** — `name`, `certType`, `format`, `alias`. Hiển thị: Issuer, Subject, Expiration (warning nếu < 30 ngày)

- Tab 2: **Upload** — Drag-and-drop zone. `keystorePassword` (Password). Nút "Import"

- Tab 3: **Usage** — Connectors/endpoints sử dụng cert


---


### Yêu Cầu G134: Rule-Admin-JNDI-Server — JNDI Server Configuration


**Rule Type:** `Rule-Admin-JNDI-Server`

**Nhóm:** System Administration

**Mục đích:** Cấu hình JNDI server cho lookup resources.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên JNDI server |

| `providerUrl` | String | Có | JNDI provider URL |

| `initialContextFactory` | String | Có | Factory class name |

| `securityPrincipal` | String | Không | Username |

| `securityCredentials` | String | Không | Encrypted password |

| `resources[].jndiName` | String | Có | JNDI lookup name |

| `resources[].resourceType` | ENUM(`DATASOURCE`, `JMS_QUEUE`, `JMS_TOPIC`, `JMS_CONNECTION_FACTORY`, `EJB`) | Có | Loại resource |


#### Mô Tả Màn Hình Designer


- `name`, `providerUrl` (monospace), `initialContextFactory`, credentials

- **Resources Table:** JNDI Name | Type | Status. Nút "Test Lookup", "+ Add Resource"


---


### Yêu Cầu G135: Rule-Admin-JMS-Transport — JMS Transport


**Rule Type:** `Rule-Admin-JMS-Transport`

**Nhóm:** Integration & Messaging

**Mục đích:** Cấu hình JMS transport — connection factory, queue/topic, listener settings.





#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên transport |

| `connectionFactoryJndi` | String | Có | JNDI name ConnectionFactory |

| `jndiServerRef` | String | Có | Reference đến JNDI Server |

| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Có | Loại destination |

| `destinationName` | String | Có | Queue/Topic name |

| `acknowledgementMode` | ENUM(`AUTO_ACKNOWLEDGE`, `CLIENT_ACKNOWLEDGE`, `DUPS_OK_ACKNOWLEDGE`) | Không | Chế độ ACK |

| `maxConcurrentListeners` | Integer | Không | Số listener tối đa |

| `deliveryMode` | ENUM(`PERSISTENT`, `NON_PERSISTENT`) | Không | Chế độ gửi |


#### Mô Tả Màn Hình Designer


- `name`, `jndiServerRef` (Picker), `connectionFactoryJndi`, `destinationType` (Radio), `destinationName`

- `acknowledgementMode`, `deliveryMode` (Dropdowns), `maxConcurrentListeners` (Slider)

- **Test Panel:** "Send Test Message" + "Receive Test Message"


---


### Yêu Cầu G136: Rule-Admin-MQ-Server — IBM MQ Server


**Rule Type:** `Rule-Admin-MQ-Server`

**Nhóm:** Integration & Messaging

**Mục đích:** Cấu hình kết nối IBM MQ — queue manager, channel, connection parameters.




#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên MQ server config |

| `queueManager` | String | Có | Queue Manager name |

| `host` | String | Có | MQ server hostname |

| `port` | Integer | Có | Listener port (mặc định 1414) |

| `channel` | String | Có | Server connection channel |

| `sslCipherSpec` | String | Không | SSL cipher specification |

| `sslCertRef` | String | Không | Reference đến Cert |

| `maxConnections` | Integer | Không | Số kết nối tối đa |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Connection** — `name`, `queueManager`, `host`, `port` (default 1414), `channel`. Nút "Test Connection"

- Tab 2: **SSL** — `sslCipherSpec` (Dropdown), `sslCertRef` (CertPicker)

- Tab 3: **Pool** — `maxConnections`. Connection pool metrics


---


### Yêu Cầu G137: Rule-Admin-MQ-Message — MQ Message Definition


**Rule Type:** `Rule-Admin-MQ-Message`

**Nhóm:** Integration & Messaging

**Mục đích:** Định nghĩa cấu trúc message cho IBM MQ.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên message definition |

| `mqServerRef` | String | Có | Reference đến MQ Server |

| `queueName` | String | Có | Target queue name |

| `messageFormat` | ENUM(`TEXT`, `BYTES`, `MQSTR`, `MQHRF2`) | Có | Định dạng |

| `encoding` | String | Không | Character encoding |

| `correlationIdProperty` | String | Không | Property chứa correlation ID |

| `replyToQueue` | String | Không | Reply queue name |

| `expiryMs` | Integer | Không | Message expiry (ms) |

| `headerMappings[].headerName` | String | Có | MQ header name |

| `headerMappings[].mapFrom` | String | Có | Property path |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `name`, `mqServerRef` (Picker), `queueName`, `messageFormat`, `encoding`

- Tab 2: **Headers** — `correlationIdProperty`, `replyToQueue`, `expiryMs`. Header mappings table

- Tab 3: **Test** — "Send Test Message". Message preview + Response panel


---


### Yêu Cầu G138: Rule-Decision-DecisionTree — Cây Quyết Định (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Decision-DecisionTree`

**Nhóm:** Decision & Logic

**Mục đích:** Cây quyết định đa nhánh — đánh giá tuần tự các điều kiện theo cấu trúc cây (if/else-if/else) để trả về kết quả. Phù hợp cho logic phân loại phức tạp hơn Decision Table.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên decision tree |

| `appliesTo` | String | Có | Class áp dụng |

| `resultType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `PROPERTY_REF`) | Có | Kiểu kết quả |

| `rootNode` | TreeNode | Có | Node gốc của cây |

| `rootNode.condition.property` | String | Có | Property so sánh |

| `rootNode.condition.operator` | ENUM(`==`, `!=`, `>`, `<`, `>=`, `<=`, `IN`, `NOT_IN`, `BETWEEN`, `IS_TRUE`, `IS_BLANK`) | Có | Toán tử |

| `rootNode.condition.value` | Any | Có | Giá trị so sánh |

| `rootNode.trueBranch` | TreeNode \| ResultLeaf | Có | Nhánh TRUE |

| `rootNode.falseBranch` | TreeNode \| ResultLeaf | Có | Nhánh FALSE |

| `rootNode.otherwiseBranch` | ResultLeaf | Không | Nhánh mặc định |

| `testData` | Array\<TestCase\> | Không | Dữ liệu test nhúng |


#### Mô Tả Màn Hình Designer — Decision Tree Visual Editor


**Layout:** Canvas trực quan dạng cây (70%) + Properties panel (30%).


**Canvas Area:**

- Cây flowchart dọc (top-down)

- **Condition Node** = hình thoi (diamond): Property | Operator | Value

- **Result Leaf** = hình chữ nhật bo tròn, màu xanh lá

- Connectors: TRUE (trái, xanh) / FALSE (phải, đỏ) / Otherwise (dưới, xám)

- Click node → highlight + mở Properties panel

- Right-click → "Add Condition", "Add Result", "Delete", "Convert to Sub-tree"


**Properties Panel:** PropertyPicker, Operator dropdown, Value input (dynamic theo type)


**Toolbar:** `resultType` (Dropdown), "Expand/Collapse All", "Auto Layout", "Test" (nhập values → highlight path → show result)


---


### Yêu Cầu G139: Rule-Decision-Scorecard — Bảng Chấm Điểm (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Decision-Scorecard`

**Nhóm:** Decision & Analytics

**Mục đích:** Tính điểm tổng hợp (score) dựa trên nhiều tiêu chí có trọng số. Dùng cho credit scoring, risk assessment, lead prioritization.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên scorecard |

| `appliesTo` | String | Có | Class áp dụng |

| `baseScore` | Decimal | Có | Điểm cơ sở (VD: `500`) |

| `resultProperty` | String | Có | Property lưu kết quả score |

| `scoringFactors` | Array\<ScoringFactor\> | Có | Danh sách yếu tố chấm điểm |

| `scoringFactors[].property` | String | Có | Property đánh giá |

| `scoringFactors[].weight` | Decimal | Có | Trọng số (0.0 - 1.0) |

| `scoringFactors[].ranges` | Array\<ScoreRange\> | Có | Khoảng giá trị → điểm |

| `scoringFactors[].ranges[].min` | Any | Không | Giá trị min |

| `scoringFactors[].ranges[].max` | Any | Không | Giá trị max |

| `scoringFactors[].ranges[].score` | Decimal | Có | Điểm cho khoảng |

| `aggregation` | ENUM(`SUM`, `WEIGHTED_SUM`, `AVERAGE`, `WEIGHTED_AVERAGE`) | Có | Phương pháp tổng hợp |

| `resultCategories` | Array\<Category\> | Không | Phân loại kết quả (minScore, maxScore, label, color) |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Scoring Factors** — Bảng: Property | Weight | Ranges (expandable sub-table: Min|Max|Score|Label). Nút "+ Add Factor"

- Tab 2: **Configuration** — `baseScore`, `aggregation`, `resultProperty`

- Tab 3: **Categories** — Bảng: Min Score | Max Score | Label | Color. Preview: horizontal bar chart

- Tab 4: **Test** — Nhập values → bar chart per factor, tổng điểm, category badge


---


### Yêu Cầu G140: Rule-Decision-ContactPolicy — Chính Sách Liên Hệ Khách Hàng


**Rule Type:** `Rule-Decision-ContactPolicy`

**Nhóm:** Decision & Campaign (Next-Best-Action)

**Mục đích:** Quản lý chính sách liên hệ khách hàng — giới hạn tần suất, kênh ưu tiên, suppression rules.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên policy |

| `channel` | ENUM(`EMAIL`, `SMS`, `PUSH`, `IN_APP`, `CALL`, `ALL`) | Có | Kênh áp dụng |

| `maxContactsPerDay` | Integer | Không | Tối đa/ngày |

| `maxContactsPerWeek` | Integer | Không | Tối đa/tuần |

| `maxContactsPerMonth` | Integer | Không | Tối đa/tháng |

| `cooldownHours` | Integer | Không | Thời gian chờ giữa 2 lần (giờ) |

| `suppressionRules[].condition` | String | Có | When rule reference |

| `suppressionRules[].reason` | String | Có | Lý do suppress |

| `priorityOrder` | Array\<String\> | Không | Thứ tự ưu tiên kênh |

| `optOutRespect` | Boolean | Có | Tôn trọng opt-out |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Limits** — `channel`, frequency limits, `cooldownHours`. Visual timeline

- Tab 2: **Suppression** — Bảng: Condition | Reason. Toggle `optOutRespect`

- Tab 3: **Priority** — Drag-and-drop list sắp xếp kênh


---


### Yêu Cầu G141: Rule-Decision-Context — Decision Context


**Rule Type:** `Rule-Decision-Context`

**Nhóm:** Decision & Analytics

**Mục đích:** Định nghĩa ngữ cảnh cho decision strategies — customer context, available actions, constraints cho NBA engine.




#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên context |

| `customerClass` | String | Có | Class đại diện khách hàng |

| `contextProperties[].property` | String | Có | Property path |

| `contextProperties[].role` | ENUM(`PREDICTOR`, `OUTCOME`, `FILTER`, `GROUP_BY`) | Có | Vai trò |

| `contextProperties[].dataType` | ENUM(`NUMERIC`, `SYMBOLIC`, `TEXT`, `BOOLEAN`) | Có | Kiểu dữ liệu |

| `availableActions[].name` | String | Có | Tên action |

| `availableActions[].channel` | String | Có | Kênh thực hiện |

| `availableActions[].propositionClass` | String | Có | Class chứa propositions |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Context Properties** — `customerClass` (ClassPicker). Bảng: Property | Role | Data Type

- Tab 2: **Actions** — Bảng: Action Name | Channel | Proposition Class

- Tab 3: **Preview** — Decision context diagram


---


### Yêu Cầu G142: Rule-Decision-PredictiveModel — Mô Hình Dự Đoán (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Decision-PredictiveModel`

**Nhóm:** AI & Analytics

**Mục đích:** Tích hợp mô hình ML (PMML/H2O/ONNX/Custom REST) vào decision flow.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên model |

| `appliesTo` | String | Có | Class áp dụng |

| `modelType` | ENUM(`PMML`, `H2O_MOJO`, `ONNX`, `CUSTOM_REST`, `ADAPTIVE`) | Có | Loại model |

| `modelFile` | String | Không | Path/URL model file |

| `restEndpoint` | String | Không | REST endpoint (cho CUSTOM_REST) |

| `predictors[].name` | String | Có | Tên predictor |

| `predictors[].property` | String | Có | Property mapping |

| `predictors[].dataType` | ENUM(`NUMERIC`, `SYMBOLIC`, `BOOLEAN`) | Có | Kiểu dữ liệu |

| `predictors[].missingValueStrategy` | ENUM(`DEFAULT`, `MEAN`, `MODE`, `SKIP`) | Không | Xử lý missing |

| `outcomes.targetProperty` | String | Có | Property lưu kết quả |

| `outcomes.positiveLabels` | Array\<String\> | Có | Nhãn positive |

| `outcomes.negativeLabels` | Array\<String\> | Có | Nhãn negative |

| `performanceMetric` | ENUM(`AUC`, `ACCURACY`, `F1`, `LIFT`, `KS`) | Không | Metric đánh giá |

| `monitoringConfig.sampleRate` | Decimal | Không | Tỷ lệ sampling |

| `monitoringConfig.alertThreshold` | Decimal | Không | Ngưỡng cảnh báo |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Model** — `modelType` (Dropdown + icon), file upload / URL. Nút "Upload/Test Endpoint"

- Tab 2: **Predictors** — Bảng: Predictor Name | Mapped Property | Type | Missing Strategy. Nút "Auto-Map"

- Tab 3: **Outcomes** — `targetProperty`, `positiveLabels`/`negativeLabels` (Tag input), `performanceMetric`

- Tab 4: **Monitoring** — `sampleRate` (Slider), `alertThreshold`. Dashboard: AUC chart, prediction distribution, feature importance

- Tab 5: **Test** — Nhập predictors → prediction result, confidence, feature contributions (waterfall chart)


---


### Yêu Cầu G143: Rule-Decision-TextAnalyzer — Phân Tích Văn Bản (NLP)


**Rule Type:** `Rule-Decision-TextAnalyzer`

**Nhóm:** AI & Analytics

**Mục đích:** Phân tích văn bản tự do — sentiment, entity extraction, topic classification.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên analyzer |

| `appliesTo` | String | Có | Class áp dụng |

| `inputProperty` | String | Có | Property chứa text |

| `analysisTypes` | Array\<ENUM\> | Có | `SENTIMENT`, `ENTITY_EXTRACTION`, `TOPIC_CLASSIFICATION`, `LANGUAGE_DETECTION`, `KEYWORD_EXTRACTION` |

| `sentimentConfig.outputProperty` | String | Có | Property lưu sentiment |

| `sentimentConfig.scale` | ENUM(`BINARY`, `THREE_WAY`, `FIVE_POINT`) | Có | Thang đo |

| `entityConfig.entityTypes` | Array\<String\> | Có | `PERSON`, `ORGANIZATION`, `LOCATION`, `DATE`, `AMOUNT`, `PRODUCT` |

| `entityConfig.outputPageList` | String | Có | PageList lưu entities |

| `topicConfig.topics[].name` | String | Có | Tên topic |

| `topicConfig.topics[].keywords` | Array\<String\> | Có | Keywords |

| `topicConfig.outputProperty` | String | Có | Property lưu topic |

| `llmProvider` | String | Không | LLM provider (nếu dùng AI) |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Input** — `inputProperty`, `analysisTypes` (Multi-select checkboxes + icons)

- Tab 2: **Sentiment** (conditional) — `outputProperty`, `scale` (Radio). Sample preview

- Tab 3: **Entities** (conditional) — `entityTypes` (chips), `outputPageList`. Highlighted entities preview

- Tab 4: **Topics** (conditional) — Bảng: Topic Name | Keywords. `outputProperty`

- Tab 5: **Test** — TextArea → all analysis results: sentiment badge, entity highlights, topic + confidence


---


### Yêu Cầu G144: Rule-Obj-DataTransform — Chuyển Đổi Dữ Liệu (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-DataTransform`

**Nhóm:** Core Data Processing

**Mục đích:** Thao tác dữ liệu trên Clipboard — set values, copy pages, loop, conditional logic, call other transforms. Thay thế Activity cho hầu hết data manipulation. Tương đương Data Transform trong Pega.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên data transform |

| `appliesTo` | String | Có | Class áp dụng |

| `sourcePage` | String | Không | Source page (nếu khác Primary) |

| `targetPage` | String | Không | Target page (nếu khác Primary) |

| `isTestable` | Boolean | Không | Cho phép unit test |

| `actions` | Array\<DTAction\> | Có | Danh sách actions tuần tự |

| `actions[].type` | ENUM (xem bảng Action Types) | Có | Loại action |

| `actions[].target` | String | Có | Target property path |

| `actions[].source` | String \| Expression | Không | Source value/expression |

| `actions[].relation` | ENUM(`SET`, `APPEND`, `REMOVE`, `UPDATE`) | Không | Quan hệ (cho Page/PageList) |

| `actions[].whenCondition` | String | Không | When rule — chỉ thực hiện nếu TRUE |

| `actions[].isDisabled` | Boolean | Không | Tạm tắt action |


**Bảng Action Types Chi Tiết:**


| Action Type | Mô Tả | Target | Source |

|-------------|--------|--------|--------|

| `SET` | Gán giá trị | Property path | Literal / Expression / Property ref |

| `SET_DEFAULT` | Gán nếu blank | Property path | Literal / Expression |

| `REMOVE` | Xóa property/page | Property path | — |

| `APPEND_TO_PAGE_LIST` | Thêm page vào PageList | PageList path | Source page |

| `UPDATE_PAGE_LIST` | Cập nhật pages | PageList path | Filter condition |

| `REMOVE_FROM_PAGE_LIST` | Xóa pages | PageList path | Filter condition |

| `SORT_PAGE_LIST` | Sắp xếp | PageList path | Sort property + direction |

| `FOR_EACH_PAGE` | Loop qua PageList | PageList path | Embedded actions |

| `APPLY_DATA_TRANSFORM` | Gọi DT khác | Target page | DT name |

| `CALL_ACTIVITY` | Gọi Activity | — | Activity name |

| `SET_PAGE` | Copy/Create page | Page path | Source page / Class |

| `WHEN_ELSE` | Conditional block | — | When rule + true/false actions |


#### Mô Tả Màn Hình Designer — Data Transform Editor


**Layout:** Bảng dạng spreadsheet — mỗi row = 1 action.


**Columns:** Row # (drag handle) | Action (Dropdown) | Target (PropertyPicker) | Source (Dynamic input) | When (WhenRulePicker) | Enabled (Checkbox)


**Đặc biệt:**

- FOR_EACH_PAGE: Row expand → indented sub-table (nested actions)

- WHEN_ELSE: Row expand → "When TRUE" + "Otherwise" sections

- Drag-and-drop rows. Drag vào FOR_EACH/WHEN_ELSE để nest


**Toolbar:** "+ Add Action", "Group" (nhóm thành When-Else), "Test" (JSON clipboard → diff view before/after), "Undo/Redo"


---


### Yêu Cầu G145: Rule-Obj-Flow — Sơ Đồ Luồng BPMN (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Flow`

**Nhóm:** Process & Logic

**Mục đích:** Định nghĩa luồng xử lý dạng BPMN — chuỗi shapes (Assignment, Decision, Sub-process, Utility, End) kết nối bằng connectors. Rule type quan trọng nhất cho workflow automation.




#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên flow |

| `appliesTo` | String | Có | Case Type class |

| `startShape` | String | Có | ID Start shape |

| `shapes` | Array\<FlowShape\> | Có | Danh sách shapes |

| `shapes[].id` | String | Có | ID duy nhất |

| `shapes[].type` | ENUM (xem bảng Shape Types) | Có | Loại shape |

| `shapes[].label` | String | Không | Nhãn hiển thị |

| `shapes[].coordinates` | Object{x, y} | Có | Vị trí trên canvas |

| `shapes[].config` | Object | Không | Cấu hình riêng theo type |

| `connectors` | Array\<Connector\> | Có | Danh sách kết nối |

| `connectors[].id` | String | Có | ID connector |

| `connectors[].from` | String | Có | Source shape ID |

| `connectors[].to` | String | Có | Target shape ID |

| `connectors[].whenRule` | String | Không | When rule cho conditional routing |

| `connectors[].isDefault` | Boolean | Không | Là default path |

| `flowType` | ENUM(`SCREEN_FLOW`, `CASE_FLOW`, `UTILITY_FLOW`) | Có | Loại flow |

| `exceptionHandler` | String | Không | Flow xử lý exception |


**Bảng Shape Types Chi Tiết:**


| Shape Type | Icon | Mô Tả | Config chính |

|------------|------|--------|-------------|

| `START` | ▶ | Điểm bắt đầu | — |

| `END` | ⏹ | Điểm kết thúc | `statusToSet` |

| `ASSIGNMENT` | 👤 | Giao việc cho user | `flowAction`, `router`, `sla` |

| `DECISION` | ◆ | Rẽ nhánh | `decisionType` (When/DT/Tree) |

| `SUB_PROCESS` | ⊞ | Gọi Flow con | `subFlowName`, `isSpinOff` |

| `UTILITY` | ⚙ | Chạy Activity/DT | `utilityType`, `ruleName` |

| `SPLIT_FOR_EACH` | ⫘ | Split parallel | `pageListProperty` |

| `SPLIT_JOIN` | ⫗ | Join parallel | `joinType` (ALL/ANY/SOME) |

| `NOTIFY` | 🔔 | Gửi notification | `correspondenceRef`, `channel` |

| `WAIT` | ⏳ | Chờ event/timer | `waitType`, `duration` |

| `TICKET` | 🎫 | Jump point | `ticketName` |


#### Mô Tả Màn Hình Designer — Flow Designer (Visual BPMN Editor)


**Layout:** Canvas toàn màn hình + Toolbar trên + Properties panel phải (300px).


**Canvas Area:**

- Nền grid (dotted) — snap-to-grid. Shapes hiển thị icon + label + status badge

- Connectors: Bezier curves + mũi tên. Conditional connectors có ◆ icon

- Swimlanes: horizontal bands (optional). Zoom: Ctrl+Scroll. Mini-map góc phải dưới


**Toolbar:**

- **Shape Palette:** Drag-and-drop: Start | End | Assignment | Decision | Sub-Process | Utility | Split/Join | Notify | Wait | Ticket

- "Auto Layout", "Validate" (unreachable shapes, missing connectors, infinite loops), "Run" (test mode), "Undo/Redo", Toggle "Swimlanes"


**Properties Panel (phải):**

- **ASSIGNMENT:** `flowAction` (Picker), `router` (Type + Value), `sla` (SLAPicker), Instructions

- **DECISION:** `decisionType` (Radio), Rule picker, branch preview

- **SUB_PROCESS:** `subFlowName` (FlowPicker), `isSpinOff` (Toggle)

- **UTILITY:** `utilityType` (Radio: Activity/DT), Rule picker

- **Connector:** `label`, `whenRule` (WhenRulePicker), `isDefault` (Toggle)


**Validation:** 1 START, ≥1 END, all shapes reachable, DECISION ≥2 outgoing, SPLIT_FOR_EACH has matching SPLIT_JOIN


---


### Yêu Cầu G146: Rule-Obj-Activity — Mã Xử Lý Tuần Tự (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Activity`

**Nhóm:** Process & Logic

**Mục đích:** Chuỗi steps tuần tự — mỗi step gọi method từ Method Catalog. Activity là "assembly language" của platform. Ưu tiên Data Transform cho data manipulation.







#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên activity |

| `appliesTo` | String | Có | Class áp dụng |

| `parameters[].name` | String | Có | Tên tham số |

| `parameters[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `PAGE`, `PAGE_LIST`) | Có | Kiểu |

| `parameters[].required` | Boolean | Có | Bắt buộc |

| `steps` | Array\<ActivityStep\> | Có | Danh sách steps |

| `steps[].stepId` | String | Có | ID step |

| `steps[].method` | String | Có | Method name |

| `steps[].params` | Object | Không | Parameters (key-value) |

| `steps[].whenCondition` | String | Không | When rule |

| `steps[].jumpCondition.onSuccess` | String | Không | Step nhảy khi OK |

| `steps[].jumpCondition.onException` | String | Không | Step nhảy khi lỗi |

| `steps[].isDisabled` | Boolean | Không | Tạm tắt |


**Method Catalog (Quan trọng):**


| Method | Mô Tả | Params chính |

|--------|--------|-------------|

| `Property-Set` | Gán giá trị | `Target`, `Value` |

| `Property-Set-Message` | Gán error message | `Property`, `Message` |

| `Obj-Save` | Lưu vào DB | `WriteNow`, `WithErrors` |

| `Obj-Open-By-Handle` | Mở object | `Handle` |

| `Obj-Delete` | Xóa object | `Immediate` |

| `Obj-Browse` | Tìm kiếm | `ObjClass`, `WhereClause` |

| `Page-New` | Tạo page | `PageName`, `ClassName` |

| `Page-Remove` | Xóa page | `PageName` |

| `Page-Copy` | Copy page | `Source`, `Target` |

| `Call` | Gọi Activity khác | `ActivityName`, `StepPage` |

| `Connect-REST` | Gọi REST | `ConnectorName` |

| `Connect-SQL` | Gọi SQL | `ConnectorName` |

| `Queue-For-Agent` | Đưa vào queue | `QueueClass` |


#### Mô Tả Màn Hình Designer — Activity Editor


**Tabs:**

- Tab 1: **Parameters** — Bảng: Name | Type | Required | Default. Nút "+ Add Parameter"

- Tab 2: **Steps** — Bảng spreadsheet (xem bên dưới)

- Tab 3: **Pages & Classes** — Page Name | Class | Purpose


**Steps Table Columns:**

1. **Step #** (drag handle)

2. **Method** (searchable Dropdown — icon theo category)

3. **Step Page** (PropertyPicker)

4. **Params** (Dynamic form theo method)

5. **When** (WhenRulePicker)

6. **Jump** — On Success: Step # | On Exception: Step #

7. **Description** (collapsible)

8. **Enabled** (Checkbox)


**Toolbar:** "+ Add Step", "Test" (run with test data), "Trace" (highlight từng step khi chạy)


---


### Yêu Cầu G147: Rule-HTML-Section — Form Layout & Controls (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-HTML-Section`

**Nhóm:** User Interface (Constellation DX)

**Mục đích:** Định nghĩa cấu trúc form/layout cho UI — layout containers, field controls, visibility conditions. Building block chính cho mọi màn hình Constellation UI.






#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên section |

| `appliesTo` | String | Có | Class áp dụng |

| `sectionType` | ENUM(`FORM`, `VIEW`, `LIST`, `DETAILS`, `SUMMARY`, `CONFIRM`) | Có | Loại section |

| `rootLayout` | LayoutNode | Có | Layout gốc (cây lồng nhau) |

| `rootLayout.type` | ENUM (xem Layout Types) | Có | Loại layout |

| `rootLayout.children` | Array\<LayoutNode \| FieldNode\> | Có | Các node con |

| `rootLayout.visibility.whenRule` | String | Không | When rule |

| `rootLayout.visibility.mode` | ENUM(`SHOW`, `HIDE`, `DISABLE`) | Không | Hành vi |


**Bảng Layout Types:**


| Layout Type | Mô Tả |

|-------------|--------|

| `SingleColumn` | 1 cột |

| `TwoColumn` | 2 cột (ratio: 50/50, 30/70, 70/30) |

| `ThreeColumn` | 3 cột |

| `Inline` | Fields nằm ngang |

| `Tabs` | Tab container |

| `Accordion` | Collapsible sections |

| `Grid` | Data grid (bảng) |

| `Repeating` | Repeating dynamic layout |

| `Card` | Card container |

| `Modal` | Modal dialog |


**Bảng Control Types:**


| Control | Mô Tả | Config chính |

|---------|--------|-------------|

| `TextInput` | Ô nhập text | `maxLength`, `placeholder`, `mask` |

| `TextArea` | Nhiều dòng | `rows`, `maxLength` |

| `NumberInput` | Ô nhập số | `min`, `max`, `step`, `format` |

| `CurrencyInput` | Tiền tệ | `currency`, `locale` |

| `DatePicker` | Chọn ngày | `minDate`, `maxDate`, `format` |

| `DateTimePicker` | Ngày giờ | `minDate`, `maxDate` |

| `Dropdown` | Chọn 1 | `options[]` / `dataPageRef` |

| `MultiSelect` | Chọn nhiều | `options[]` / `dataPageRef` |

| `RadioButtons` | Radio group | `options[]`, `layout` |

| `Checkbox` | Checkbox đơn | — |

| `Toggle` | Toggle switch | `onLabel`, `offLabel` |

| `FileUpload` | Upload file | `accept`, `maxSize`, `multiple` |

| `RichTextEditor` | Rich text | `toolbar[]` |

| `AutoComplete` | Autocomplete | `dataPageRef`, `displayProperty` |

| `Signature` | Chữ ký | `width`, `height` |

| `Rating` | Đánh giá sao | `maxStars` |

| `Slider` | Thanh trượt | `min`, `max`, `step` |

| `PhoneInput` | SĐT quốc tế | `defaultCountry` |

| `EmailInput` | Email | — |

| `ReadOnly` | Hiển thị only | `format` |

| `Button` | Nút bấm | `action`, `variant` |

| `SectionInclude` | Nhúng Section | `sectionName` |


#### Mô Tả Màn Hình Designer — Section Editor (Form Builder)


**Layout:** Canvas WYSIWYG (giữa) + Component palette (trái 250px) + Properties panel (phải 300px).


**Component Palette (trái):**

- **Layouts:** SingleColumn, TwoColumn, ThreeColumn, Tabs, Accordion, Grid, Card

- **Fields:** TextInput, NumberInput, DatePicker, Dropdown, Checkbox, FileUpload, RichText...

- **Advanced:** SectionInclude, Repeating, Modal, Button

- Drag-and-drop vào canvas


**Canvas (giữa — WYSIWYG):**

- Form preview gần giống thực tế. Drop zones highlight khi drag

- Click field → blue border + resize handles. Double-click → inline edit label

- Drag field giữa layout containers. Right-click → Cut, Copy, Paste, Delete, Wrap in Layout


**Properties Panel (phải):**

- **Field:** `propertyReference` (PropertyPicker), `label`, `required` (Toggle), `readOnly` (Toggle), Control config, Visibility (whenRule + mode), Validation, Styling (cssClass, width)

- **Layout:** Type, ratio/gap config, Visibility


**Toolbar:** Toggle "Preview" (end-user view), Toggle "Mobile" (responsive), "Source" (JSON), "Undo/Redo"


---


### Yêu Cầu G148: Rule-Obj-CaseType — Định Nghĩa Case Type (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-CaseType`

**Nhóm:** Core Case Management

**Mục đích:** Blueprint hoàn chỉnh cho một loại Case — Stages, Processes, Steps, Status mapping, lifecycle. Rule type trung tâm của BPM Platform, tương đương Case Type trong Pega Infinity '25.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên Case Type (VD: `Work-Loan`) |

| `displayName` | String | Có | Tên hiển thị |

| `icon` | String | Không | Icon/emoji |

| `caseIdPrefix` | String | Có | Prefix cho Case ID (VD: `C-`, `L-`) |

| `stages` | Array\<StageDef\> | Có | Danh sách Stages |

| `stages[].id` | String | Có | Stage ID |

| `stages[].name` | String | Có | Tên stage |

| `stages[].transitionType` | ENUM(`AUTO`, `MANUAL`, `CONDITIONAL`) | Có | Loại chuyển tiếp |

| `stages[].transitionCondition` | String | Không | When rule (cho CONDITIONAL) |

| `stages[].processes` | Array\<ProcessDef\> | Có | Processes trong stage |

| `stages[].processes[].name` | String | Có | Tên process |

| `stages[].processes[].flowRule` | String | Có | Reference đến Flow |

| `stages[].processes[].executionMode` | ENUM(`SEQUENTIAL`, `PARALLEL`) | Không | Chế độ chạy |

| `stages[].entryAction` | String | Không | Activity/DT khi vào stage |

| `stages[].exitAction` | String | Không | Activity/DT khi rời stage |

| `caseStatusMap` | Array\<StatusMapping\> | Có | Mapping stage → status |

| `caseStatusMap[].stage` | String | Có | Stage ID |

| `caseStatusMap[].status` | String | Có | Status (VD: `New`, `Open`, `Pending-Approval`, `Resolved-Completed`) |

| `caseStatusMap[].statusCategory` | ENUM(`NEW`, `OPEN`, `PENDING`, `RESOLVED`) | Có | Category |

| `initialStatus` | String | Có | Status ban đầu (phải là `New`) |

| `resolvedStatuses` | Array\<String\> | Có | Resolved statuses |

| `alternateStages` | Array\<AlternateStageDef\> | Không | Alternate stages (Withdraw, Reject) |

| `childCaseTypes` | Array\<ChildCaseDef\> | Không | Child case types |

| `childCaseTypes[].caseType` | String | Có | Reference child Case Type |

| `childCaseTypes[].creationMode` | ENUM(`MANUAL`, `AUTO_AT_STAGE`, `CONDITIONAL`) | Có | Khi nào tạo child |

| `slaRef` | String | Không | Default SLA |

| `securityPolicies` | Array\<String\> | Không | Access policy references |

| `auditEnabled` | Boolean | Có | Bật audit trail |

| `lockingMode` | ENUM(`OPTIMISTIC`, `PESSIMISTIC`, `NONE`) | Không | Chế độ lock |


#### Mô Tả Màn Hình Designer — Case Type Designer (Constellation UI)


> **Tuân thủ:** Case Type Conventions (Section 8.1 trong steering).


**Header:**

- Icon (EmojiPicker) + `displayName` (Editable — large font) + Version badge

- Nút "Save" (primary), "Run" (tạo test case), "Actions" (Delete, Export, Clone)

- **Tabs:** Workflow | Data Model | Views | Settings


**Tab 1: Workflow (Life Cycle Designer)**


*Pipeline Canvas (horizontal scrollable):*

- Stages dạng cột ngang (Kanban pipeline)

- **Stage Column:** Header = name (editable) + transition badge (Auto ⚡ / Manual 👆 / Conditional ❓). Menu ⋮. Body = Processes xếp dọc

- **Process Card:** Header = name + mode icon (Sequential ➡ / Parallel ⫘). Body = Step cards

- **Step Card:** Icon theo type (👤 Assignment, ⚙ Automation, ✅ Approval, 📧 Email, 🔄 Sub-process) + Label

- Nút "+ Add Step" cuối process, "+ Add Stage" cuối pipeline

- **Alternate Stages:** Bên dưới pipeline, cards nhỏ hơn, màu khác (đỏ Reject, xám Withdraw)


*Context Panel (Right Drawer — 350px):*

- **Stage:** `name`, `transitionType`, `transitionCondition`, `entryAction`/`exitAction`, status mapping

- **Process:** `name`, `flowRule` (FlowPicker), `executionMode` (Toggle)

- **Step:** type, FlowAction, Router, SLA, View (SectionPicker)


**Tab 2: Data Model**

- Bảng: Field Name | Type | Mode | Required | Description. Nút "+ Add Field"

- Filter: All / Custom / System / Inherited. Search bar


**Tab 3: Views**

- Section cards: Name | Type (Create/Perform/Review/Confirm) | Used in Steps

- Nút "+ Create View" → Section Editor (G147)


**Tab 4: Settings**

- **General:** `caseIdPrefix`, `lockingMode`, `auditEnabled`

- **SLA:** `slaRef` (SLAPicker)

- **Security:** Access Policy picker

- **Child Cases:** Bảng: Child Type | Creation Mode | Stage


---


### Yêu Cầu G149: Rule-Obj-Class — Định Nghĩa Class (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Class`

**Nhóm:** Core Data Model




> **Xem thêm:** G1 cho JSONB schema cơ bản. Phần này bổ sung Designer Screen chi tiết.


#### Mô Tả Màn Hình Designer Mở Rộng — Class Explorer & Editor


**Layout:** Split view — Class Tree (trái 300px) + Class Detail (phải).


**Class Tree Panel (trái):**

- Cây phân cấp: `@baseclass` → `Work-` 💼, `Data-` 📊, `Embed-` 📎, `Code-` 🔧, `Rule-` ⚙

- Expand/collapse, Search, Right-click (New Subclass, Delete, View Rules)

- Color: Abstract = italic, Concrete = bold, System = grey


**Class Detail Tabs:**

- Tab 1: **Definition** — `className`, `classType`, `parentClass` (tree dropdown), `patternInheritance` (Toggle + inheritance chain diagram), `directInheritance`, `description`, `implementsInterfaces`. **Inheritance Diagram:** Current → Parent → ... → @baseclass

- Tab 2: **Properties** — Bảng: Name | Type | Mode | Page Class | Source (Own/Inherited). Filter, "+ Add Property", bulk actions

- Tab 3: **Rules** — Grouped by type: Activities | DTs | Flows | Sections | When Rules... Click → navigate

- Tab 4: **Database** — Table mapping, exposed columns, "Generate DDL"


---


### Yêu Cầu G150: Rule-Obj-Property — Định Nghĩa Property (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Property`

**Nhóm:** Core Data Model

**Mục đích:** Định nghĩa trường dữ liệu thuộc Class — đơn vị dữ liệu nhỏ nhất.






#### Bảng Properties (JSONB Content Schema) — Mở Rộng


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `propertyName` | String | Có | Tên property |

| `appliesTo` | String | Có | Class chứa property |

| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`, `IDENTIFIER`, `PASSWORD`) | Có | Kiểu dữ liệu |

| `mode` | ENUM(`SINGLE_VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `JAVA_OBJECT`) | Có | Mode lưu trữ |

| `pageClass` | String | Không | Class (bắt buộc nếu mode ≠ SINGLE_VALUE) |

| `maxLength` | Integer | Không | Độ dài tối đa (TEXT) |

| `precision` | Integer | Không | Số thập phân (DECIMAL) |

| `defaultValue` | Any | Không | Giá trị mặc định |

| `required` | Boolean | Không | Bắt buộc |

| `uiControl` | String | Không | Control mặc định |

| `validationRule` | String | Không | Validate rule reference |

| `allowedValues.type` | ENUM(`FIELD_VALUE`, `DATA_PAGE`, `EXPRESSION`) | Không | Nguồn allowed values |

| `allowedValues.source` | String | Không | Source reference |

| `isExposed` | Boolean | Không | Expose thành DB column |

| `exposedColumnName` | String | Không | Tên column |

| `isEncrypted` | Boolean | Không | Mã hóa khi lưu |

| `isPrivate` | Boolean | Không | Ẩn khỏi trace |

| `historyTracking` | Boolean | Không | Theo dõi lịch sử |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **General** — `propertyName` (camelCase), `dataType` (Dropdown + icon), `mode` (Radio), `pageClass` (conditional), `description`. Type-specific: TEXT→maxLength, DECIMAL→precision

- Tab 2: **Constraints** — `required`, `defaultValue`, `validationRule` (Picker), `allowedValues` (Type radio + source picker + preview)

- Tab 3: **UI** — `uiControl` (Dropdown filtered by dataType). Control preview

- Tab 4: **Advanced** — `isExposed` + `exposedColumnName`, `isEncrypted` (warning), `isPrivate` (warning), `historyTracking`

- Tab 5: **Where Used** — Sections | DTs | Activities | When Rules | Reports (grouped, clickable)


---


### Yêu Cầu G151: Rule-Declare-Pages — Data Page (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Declare-Pages`

**Nhóm:** Data Virtualization

**Mục đích:** Data Page — lớp cache thông minh cho dữ liệu tham chiếu. Tự động load từ nguồn (REST, SQL, Activity, Report) và cache theo scope. Tương đương Data Page (D_ prefix) trong Pega.




#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên (phải bắt đầu `D_`) |

| `structure` | ENUM(`PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Cấu trúc |

| `objectClass` | String | Có | Class dữ liệu |

| `scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`) | Có | Phạm vi cache |

| `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | Chế độ truy cập |

| `refreshStrategy.type` | ENUM(`RELOAD_IF_OLDER_THAN`, `RELOAD_ONCE_PER_INTERACTION`, `DO_NOT_RELOAD`, `MANUAL`) | Có | Loại refresh |

| `refreshStrategy.minutes` | Integer | Không | Cache time (phút) |

| `dataSource.type` | ENUM(`REST_CONNECTOR`, `SQL_CONNECTOR`, `ACTIVITY`, `REPORT_DEFINITION`, `DATA_TRANSFORM`, `LOOKUP`) | Có | Loại nguồn |

| `dataSource.connectorName` | String | Không | Connector name |

| `dataSource.activityName` | String | Không | Activity name |

| `dataSource.reportName` | String | Không | Report name |

| `dataSource.requestDataTransform` | String | Không | DT chuẩn bị request |

| `dataSource.responseDataTransform` | String | Không | DT map response |

| `parameters[].name` | String | Có | Tên tham số |

| `parameters[].type` | String | Có | Kiểu |

| `parameters[].required` | Boolean | Có | Bắt buộc |

| `loadOnStartup` | Boolean | Không | Load khi khởi tạo |

| `editDataTransform` | String | Không | DT khi save editable |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `name` (auto-prefix D_), `structure` (Radio + icon), `objectClass` (ClassPicker), `scope` (Dropdown + tooltip), `accessMode` (Toggle), `loadOnStartup`. **Scope Diagram:** Thread ⊂ Requestor ⊂ Node

- Tab 2: **Data Source** — `type` (Dropdown + icon: 🌐 REST, 🗄 SQL, ⚙ Activity, 📊 Report, 🔄 DT, 🔍 Lookup). Conditional fields theo type. Nút "Test Data Source" → JSON preview

- Tab 3: **Parameters** — Bảng: Name | Type | Required | Default

- Tab 4: **Refresh** — `refreshStrategy.type`, `minutes` (conditional). Cache status panel

- Tab 5: **Test** — Nhập params → Load → JSON tree / Table view. Load time, record count


---


### Yêu Cầu G152: Rule-Declare-DecisionTable — Bảng Quyết Định (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Declare-DecisionTable`

**Nhóm:** Decision & Logic

**Mục đích:** Bảng quyết định dạng ma trận — conditions (columns) × rows → results. Hỗ trợ First Hit, All Hits, Best Hit. Tương đương Decision Table trong Pega.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên |

| `appliesTo` | String | Có | Class áp dụng |

| `evaluationStrategy` | ENUM(`FIRST_HIT`, `ALL_HITS`, `BEST_HIT`) | Có | Chiến lược |

| `conditions[].property` | String | Có | Property so sánh |

| `conditions[].operator` | ENUM(`==`, `!=`, `>`, `<`, `>=`, `<=`, `IN`, `NOT_IN`, `BETWEEN`, `CONTAINS`, `STARTS_WITH`, `IS_BLANK`) | Có | Toán tử |

| `conditions[].dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`) | Có | Kiểu |

| `resultColumns[].property` | String | Có | Property kết quả |

| `resultColumns[].dataType` | String | Có | Kiểu kết quả |

| `rows[].conditions` | Array\<Any\> | Có | Giá trị điều kiện |

| `rows[].results` | Array\<Any\> | Có | Giá trị kết quả |

| `rows[].priority` | Integer | Không | Ưu tiên (BEST_HIT) |

| `defaultResults` | Array\<Any\> | Không | Kết quả mặc định |


#### Mô Tả Màn Hình Designer — Decision Table Editor


**Layout:** Bảng spreadsheet (giống Excel).


**Table:**

- **Condition columns** (header xanh nhạt): Property + Operator icon

- **Result columns** (header xanh lá nhạt): Property name

- **Data rows:** Editable inline. Empty cell = wildcard (any)

- **Default row:** Background vàng, label "Otherwise"


**Toolbar:**

- `evaluationStrategy` (Dropdown + tooltip)

- "+ Add Condition Column", "+ Add Result Column", "+ Add Row"

- "Delete Row/Column", "Move Up/Down" (quan trọng cho FIRST_HIT)

- "Test" → nhập values → highlight matched rows → show result

- "Import CSV" / "Export CSV"


**Đặc biệt:** Drag rows (ảnh hưởng FIRST_HIT), drag columns, cell validation (đỏ nếu invalid), conflict detection (vàng nếu trùng conditions)


---


### Yêu Cầu G153: Rule-Obj-FlowAction — Hành Động Trong Assignment (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-FlowAction`

**Nhóm:** Process & Logic

**Mục đích:** Hành động user thực hiện tại Assignment step — form (Section), pre/post processing, action buttons. Cầu nối giữa Flow và Section.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên flow action |

| `appliesTo` | String | Có | Class áp dụng |

| `sectionName` | String | Có | Section hiển thị |

| `preProcessing.dataTransform` | String | Không | DT chạy trước |

| `preProcessing.activity` | String | Không | Activity chạy trước |

| `postProcessing.dataTransform` | String | Không | DT chạy sau |

| `postProcessing.activity` | String | Không | Activity chạy sau |

| `postProcessing.validateRule` | String | Không | Validate trước commit |

| `actionButtons` | Array\<ActionButton\> | Có | Nút hành động |

| `actionButtons[].label` | String | Có | Nhãn (VD: `Approve`) |

| `actionButtons[].action` | ENUM(`SUBMIT`, `REJECT`, `SAVE`, `CANCEL`, `CUSTOM`) | Có | Loại |

| `actionButtons[].variant` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Không | Style |

| `actionButtons[].confirmMessage` | String | Không | Xác nhận |

| `actionButtons[].postActivity` | String | Không | Activity riêng cho button |

| `enableSaveForLater` | Boolean | Không | Lưu tạm |

| `enableAttachments` | Boolean | Không | Đính kèm file |

| `instructions` | String | Không | Hướng dẫn |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Form** — `sectionName` (Picker + preview), `instructions` (RichText). Form preview nhúng

- Tab 2: **Processing** — Pre: DT → Activity → Show Form. Post: Validate → DT → Activity → Continue. Execution order diagrams

- Tab 3: **Actions** — Bảng buttons: Label | Type | Variant | Confirm | Post Activity. Drag reorder. Button preview. Toggles: `enableSaveForLater`, `enableAttachments`


---


### Yêu Cầu G154: Rule-Obj-SLADefinition — SLA (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-SLADefinition`

**Nhóm:** SLA & Escalation

**Mục đích:** Goal, Deadline, Passed-Deadline với actions tự động (notification, escalation, urgency increase).


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên SLA |

| `appliesTo` | String | Có | Class áp dụng |

| `slaType` | ENUM(`ASSIGNMENT`, `CASE`, `STAGE`) | Có | Áp dụng cho |

| `goal.days` / `hours` / `minutes` | Integer | Không | Thời gian goal |

| `goal.useBusinessCalendar` | Boolean | Không | Lịch làm việc |

| `goal.action` | String | Không | Activity/Notification |

| `goal.urgencyIncrease` | Integer | Không | Tăng urgency |

| `deadline.days` / `hours` / `minutes` | Integer | Không | Thời gian deadline |

| `deadline.useBusinessCalendar` | Boolean | Không | Lịch làm việc |

| `deadline.action` | String | Không | Activity/Notification |

| `deadline.urgencyIncrease` | Integer | Không | Tăng urgency |

| `passedDeadline.repeats` | Boolean | Không | Lặp lại |

| `passedDeadline.intervalHours` | Integer | Không | Chu kỳ lặp |

| `passedDeadline.action` | String | Không | Activity/Notification |

| `passedDeadline.urgencyIncrease` | Integer | Không | Tăng urgency mỗi lần |

| `passedDeadline.maxRepeats` | Integer | Không | Tối đa lần lặp |


#### Mô Tả Màn Hình Designer — SLA Editor


**Visual Timeline (trên cùng):**

- Horizontal bar: 🟢 Goal (xanh) → 🟡 Deadline (vàng) → 🔴 Passed Deadline (đỏ + repeating arrows)

- Mỗi milestone: thời gian, action icon, urgency badge. Drag milestones để thay đổi


**Form Sections:**

- **Goal** (border xanh): days/hours/minutes, `useBusinessCalendar`, `action` (Picker), `urgencyIncrease` (Slider)

- **Deadline** (border vàng): tương tự Goal

- **Passed Deadline** (border đỏ): `repeats` (Toggle), `intervalHours`, `maxRepeats`, `action`, `urgencyIncrease`


**Validation:** Goal < Deadline. Ít nhất 1 milestone phải có


---


### Yêu Cầu G155: Rule-Obj-Report-Definition — Báo Cáo (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Report-Definition`

**Nhóm:** Reporting & Analytics

**Mục đích:** Báo cáo — columns, filters, sorting, grouping, summaries, charts. Hỗ trợ List, Summary, Chart.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên report |

| `appliesTo` | String | Có | Class nguồn |

| `reportType` | ENUM(`LIST`, `SUMMARY`, `CHART`) | Có | Loại |

| `columns[].property` | String | Có | Property path |

| `columns[].heading` | String | Có | Tiêu đề cột |

| `columns[].sortable` | Boolean | Không | Cho phép sort |

| `columns[].format` | String | Không | Format hiển thị |

| `filters.logicString` | String | Không | Logic (VD: `A AND (B OR C)`) |

| `filters.conditions.<id>.property` | String | Có | Property filter |

| `filters.conditions.<id>.operator` | ENUM(`==`, `!=`, `>`, `<`, `IN`, `BETWEEN`, `LIKE`, `IS_NULL`, `LAST_N_DAYS`, `THIS_MONTH`) | Có | Toán tử |

| `filters.conditions.<id>.isPrompted` | Boolean | Không | User nhập khi chạy |

| `sorting[].property` | String | Có | Sort property |

| `sorting[].direction` | ENUM(`ASC`, `DESC`) | Có | Hướng |

| `groupBy` | Array\<String\> | Không | Group by (SUMMARY) |

| `summaries[].property` | String | Có | Property tổng hợp |

| `summaries[].function` | ENUM(`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `COUNT_DISTINCT`) | Có | Hàm |

| `chartConfig.chartType` | ENUM(`BAR`, `LINE`, `PIE`, `DONUT`, `AREA`, `STACKED_BAR`, `SCATTER`) | Không | Loại chart |

| `chartConfig.xAxis` | String | Không | Trục X |

| `chartConfig.yAxis` | String | Không | Trục Y |

| `maxRows` | Integer | Không | Giới hạn (mặc định 500) |

| `exportFormats` | Array\<ENUM\> | Không | `CSV`, `EXCEL`, `PDF` |


#### Mô Tả Màn Hình Designer — Report Designer


**Layout:** Column picker (trái 250px) + Preview (giữa) + Properties (phải 300px).


**Column Picker:** Property tree, drag-and-drop vào Preview, search, grouped


**Preview:** LIST = table preview. SUMMARY = grouped table. CHART = interactive chart


**Properties Panel:** Column: heading, width, sortable, format, linkTo. Report-level: type, maxRows, pagination, exportFormats


**Tabs bên dưới:** Filters (visual builder + logic string) | Sorting (drag reorder) | Grouping + Summaries (SUMMARY only) | Chart config (CHART only)


**Toolbar:** "Run" (real data), "Export", "Schedule" (cron), "Save as Dashboard Widget"


---


### Yêu Cầu G156: Rule-Connect-REST — REST Connector (Tham Chiếu Chéo)


**Rule Type:** `Rule-Connect-REST`

**Nhóm:** Integration


> **Xem chi tiết đầy đủ tại:** Yêu Cầu G23 trong phần Integration Connectors.


**Bổ sung tính năng nâng cao:**


1. **Request Builder:** Headers (Key-Value), Query Params (encode toggle), Body Builder (JSON editor / Form Data / XML / "Map from Clipboard")

2. **Response Mapping:** JSON Path Mapper (visual tree → drag to PropertyPicker), Error Handling (Status Code Range → Action table), Response DT

3. **Testing Console:** "Send Request" → full HTTP request/response display, status badge, response time, history (10 recent)


---


### Yêu Cầu G157: Rule-Obj-Validate — Quy Tắc Kiểm Tra (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Validate`

**Nhóm:** Data Quality & Validation

**Mục đích:** Tập hợp validation rules — required, format, range, cross-field, custom conditions.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên validate rule |

| `appliesTo` | String | Có | Class áp dụng |

| `validations[].property` | String | Có | Property cần validate |

| `validations[].type` | ENUM(`REQUIRED`, `FORMAT`, `RANGE`, `LENGTH`, `CUSTOM`, `CROSS_FIELD`, `UNIQUE`) | Có | Loại |

| `validations[].format` | ENUM(`REGEX`, `EMAIL`, `PHONE`, `URL`, `DATE`, `NUMERIC`) | Không | Format (cho FORMAT) |

| `validations[].pattern` | String | Không | Regex (cho REGEX) |

| `validations[].min` / `max` | Any | Không | Range |

| `validations[].minLength` / `maxLength` | Integer | Không | Length |

| `validations[].condition` | String | Không | When rule (CUSTOM) |

| `validations[].crossFieldExpression` | String | Không | Expression (CROSS_FIELD) |

| `validations[].errorMessage` | String | Có | Message lỗi |

| `validations[].severity` | ENUM(`ERROR`, `WARNING`, `INFO`) | Không | Mức độ |

| `validations[].whenCondition` | String | Không | Conditional validation |

| `stopOnFirstError` | Boolean | Không | Dừng khi gặp lỗi đầu |


#### Mô Tả Màn Hình Designer


**Table Columns:** # | Property (Picker) | Type (Dropdown) | Config (dynamic) | Error Message | Severity (🔴/🟡/🔵) | When | Enabled


**Toolbar:** "+ Add Validation", `stopOnFirstError` (Toggle), "Test" (nhập values → pass/fail per rule), "Import from Class" (auto-generate)


---


### Yêu Cầu G158: Rule-Obj-Corr — Correspondence / Email Template (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Corr`

**Nhóm:** Notification & Communication

**Mục đích:** Template cho email, SMS, push, in-app, letter. Merge fields, rich HTML, attachments, multi-language.





#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên correspondence |

| `appliesTo` | String | Có | Class áp dụng |

| `channel` | ENUM(`EMAIL`, `SMS`, `PUSH`, `IN_APP`, `LETTER`) | Có | Kênh gửi |

| `subject` | String | Không | Tiêu đề (EMAIL) — hỗ trợ `<<.PropertyName>>` |

| `body` | String | Có | Nội dung (HTML/plain text) |

| `bodyFormat` | ENUM(`HTML`, `PLAIN_TEXT`, `RICH_TEXT`) | Có | Định dạng |

| `mergeFields[].placeholder` | String | Có | `<<.Customer.FullName>>` |

| `mergeFields[].property` | String | Có | Property path |

| `mergeFields[].format` | String | Không | Format |

| `mergeFields[].defaultValue` | String | Không | Default nếu blank |

| `recipients.to[].type` | ENUM(`PROPERTY`, `STATIC`, `OPERATOR`, `WORK_GROUP`) | Có | Nguồn email |

| `recipients.to[].value` | String | Có | Value |

| `attachments[].type` | ENUM(`CASE_ATTACHMENT`, `GENERATED_PDF`, `STATIC_FILE`) | Có | Loại |

| `attachments[].source` | String | Có | Source reference |

| `fromAddress` | String | Không | Email gửi |

| `locale` | String | Không | Ngôn ngữ mặc định |

| `localizedVersions[].locale` | String | Có | Locale code |

| `localizedVersions[].subject` | String | Không | Subject bản dịch |

| `localizedVersions[].body` | String | Có | Body bản dịch |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Content** — `channel` (Dropdown + icon), `subject` (Text + "Insert Merge Field"). Body: WYSIWYG Rich Text Editor (HTML) hoặc TextArea + char counter (SMS/PUSH). Merge Fields sidebar

- Tab 2: **Recipients** (EMAIL) — TO/CC/BCC tables: Type | Value. `fromAddress`, `replyTo`

- Tab 3: **Attachments** — Bảng: Type | Source | Description

- Tab 4: **Localization** — Locale dropdown, side-by-side: Original | Translation. "+ Add Language"

- Tab 5: **Preview & Test** — Rendered template preview (email client mockup). "Send Test" → email address → send status


---


### Tổng Kết Phần G Mở Rộng (G126-G158)


Phần mở rộng bổ sung chi tiết cho **33 Rule Types** (G126-G158), nâng tổng số Rule Types được đặc tả chi tiết trong BRD lên **158 Rule Types**:


- **System Administration (G126-G137):** System, Node, RequestorPool, RequestorType, Database, Dictionary, Password Policy, Certificate, JNDI, JMS, MQ Server, MQ Message

- **Decision & Analytics (G138-G143):** Decision Tree, Scorecard, Contact Policy, Decision Context, Predictive Model, Text Analyzer

- **Core Processing (G144-G148):** Data Transform (Action Types), Flow (Shape Types + Flow Designer), Activity (Method Catalog), Section (Layout Types + Control Types + Form Builder), Case Type (Constellation UI Designer)

- **Data Model (G149-G150):** Class (Class Explorer), Property (full editor)

- **Data & Decision (G151-G152):** Data Page (Data Source types), Decision Table (Spreadsheet Editor)

- **Process & SLA (G153-G154):** FlowAction, SLA Definition (Visual Timeline)

- **Reporting & Communication (G155-G158):** Report Definition (Report Designer), REST Connector (cross-ref G23), Validate Rule, Correspondence (Rich Editor + Localization)


> **Lưu ý cho Developer:** Mỗi Designer Screen mô tả đủ chi tiết để implement thành React component trong Dev Studio. Các shared components (PropertyPicker, ClassPicker, WhenRulePicker, DataTransformPicker, ActivityPicker, FlowPicker, SectionPicker, ConnectorPicker...) nên được xây dựng tái sử dụng.


---

## PHẦN H: CLIPBOARD & DATA VIRTUALIZATION

> **Mục đích:** Phần này đặc tả cơ chế Clipboard (bộ nhớ phiên làm việc) và Data Virtualization (Data Pages) — hai thành phần cốt lõi quản lý dữ liệu runtime trong BPM Platform. Clipboard sử dụng ScopedValue (Java 21) để truyền context an toàn qua Virtual Threads. Data Pages cung cấp lớp cache thông minh cho dữ liệu tham chiếu.

### Yêu Cầu H1: Clipboard Architecture — Bộ Nhớ Phiên Làm Việc

**User Story:** Là một Platform Developer, tôi muốn hệ thống cung cấp Clipboard làm bộ nhớ phiên làm việc trong mỗi request, để các Rule (Activity, Data Transform, Flow) có thể đọc/ghi dữ liệu tạm thời mà không cần truyền tham số qua từng lớp.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL triển khai Clipboard dưới dạng `ScopedValue<ClipboardContext>` (Java 21 Preview) để truyền context an toàn qua Virtual Threads.
2. THE Clipboard SHALL lưu trữ dữ liệu dạng cây phân cấp: `Page` (node gốc) → `PageGroup` / `PageList` → `Property` (leaf), tương đương cấu trúc JSON lồng nhau.
3. THE Clipboard SHALL hỗ trợ 3 loại Page chính:
   - `Primary Page` — Page chính của Case đang xử lý (VD: `pyWorkPage`)
   - `Data Page` — Page chứa dữ liệu tham chiếu có cache (VD: `D_CustomerList`)
   - `Temporary Page` — Page tạm tạo bởi Activity hoặc Data Transform
4. WHEN một HTTP request bắt đầu, THE BPM_Platform SHALL khởi tạo ClipboardContext mới với `ScopedValue.where()` và bind vào Virtual Thread hiện tại.
5. WHEN HTTP request kết thúc, THE BPM_Platform SHALL tự động giải phóng ClipboardContext — không cần cleanup thủ công nhờ ScopedValue lifecycle.
6. THE Clipboard SHALL hỗ trợ đọc/ghi property bằng dot-notation path: `pyWorkPage.Customer.Address.City`.
7. IF một property path không tồn tại khi đọc, THEN THE Clipboard SHALL trả về `Optional.empty()` thay vì throw exception.
8. THE Clipboard SHALL hỗ trợ PageList operations: `add()`, `remove(index)`, `get(index)`, `size()`, `stream()`.
9. THE Clipboard SHALL hỗ trợ PageGroup operations: `put(key, page)`, `get(key)`, `remove(key)`, `keys()`.

#### Cấu Trúc ClipboardContext

```
ClipboardContext (ScopedValue-bound)
├── primaryPage: Map<String, Object>          ← pyWorkPage (Case data)
├── dataPages: Map<String, DataPageEntry>     ← D_CustomerList, D_BranchList...
├── tempPages: Map<String, Map<String, Object>> ← Temporary pages
├── operatorContext: OperatorInfo              ← Current user info
├── requestContext: RequestInfo               ← Request metadata
└── parameterPage: Map<String, Object>        ← Input parameters
```

### Yêu Cầu H2: Clipboard Property Access — Đọc/Ghi Dữ Liệu

**User Story:** Là một Rule Developer, tôi muốn đọc/ghi property trên Clipboard bằng dot-notation path, để các Rule có thể thao tác dữ liệu một cách nhất quán.

#### Tiêu Chí Chấp Nhận

1. THE Clipboard SHALL hỗ trợ đọc property bằng method `getValue(String path)` trả về `Optional<Object>`.
2. THE Clipboard SHALL hỗ trợ ghi property bằng method `setValue(String path, Object value)` — tự động tạo intermediate nodes nếu chưa tồn tại.
3. THE Clipboard SHALL hỗ trợ xóa property bằng method `removeValue(String path)`.
4. THE Clipboard SHALL hỗ trợ kiểm tra tồn tại bằng method `hasValue(String path)` trả về `boolean`.
5. WHEN path chứa index (VD: `Customer.Addresses(1).City`), THE Clipboard SHALL truy cập phần tử trong PageList theo index (1-based).
6. WHEN path chứa key (VD: `Customer.Phones(Mobile).Number`), THE Clipboard SHALL truy cập phần tử trong PageGroup theo key.
7. THE Clipboard SHALL hỗ trợ type-safe getters: `getString(path)`, `getInteger(path)`, `getDecimal(path)`, `getBoolean(path)`, `getDateTime(path)`.
8. IF type conversion thất bại, THEN THE Clipboard SHALL throw `ClipboardTypeConversionException` với message mô tả rõ path, expected type, và actual type.

### Yêu Cầu H3: Data Page — Data Virtualization Layer

**User Story:** Là một Application Developer, tôi muốn Data Pages cung cấp lớp truy cập dữ liệu có cache, để giảm số lần gọi database/API và tăng hiệu năng.

#### Tiêu Chí Chấp Nhận

1. THE Data_Page SHALL được định nghĩa bằng Rule Type `Rule-Declare-Pages` (xem G3) với các thuộc tính: `name`, `scope`, `dataSource`, `refreshStrategy`, `ttl`.
2. THE Data_Page SHALL hỗ trợ 3 scope levels:
   - `THREAD` — Cache trong phạm vi request hiện tại (trên Clipboard)
   - `NODE` — Cache trong phạm vi JVM instance (Caffeine cache)
   - `CLUSTER` — Cache chia sẻ giữa các nodes (Redis hoặc PostgreSQL)
3. THE Data_Page SHALL hỗ trợ 4 loại data source:
   - `ACTIVITY` — Gọi Activity để load dữ liệu
   - `DATA_TRANSFORM` — Gọi Data Transform để tạo dữ liệu
   - `CONNECTOR` — Gọi Connector (REST, SQL, Kafka) để fetch dữ liệu
   - `REPORT_DEFINITION` — Chạy Report query để load dữ liệu
4. WHEN Data Page được truy cập lần đầu, THE BPM_Platform SHALL tự động gọi data source để load dữ liệu (lazy loading).
5. WHEN Data Page đã có cache và chưa hết TTL, THE BPM_Platform SHALL trả về dữ liệu từ cache mà không gọi lại data source.
6. THE Data_Page SHALL hỗ trợ refresh strategies: `RELOAD_ONCE` (load 1 lần, không refresh), `RELOAD_ON_INTERVAL` (refresh theo TTL), `RELOAD_ON_TRIGGER` (refresh khi nhận event).
7. WHEN Data Page có scope `NODE`, THE BPM_Platform SHALL sử dụng Caffeine cache với configurable TTL (mặc định 10 phút).
8. THE Data_Page SHALL hỗ trợ parameterized loading: `D_CustomerById` nhận tham số `customerId` và cache theo key `{pageName}:{paramHash}`.

### Yêu Cầu H4: Data Flow Giữa Các Page — Page Copying & Merging

**User Story:** Là một Rule Developer, tôi muốn copy và merge dữ liệu giữa các Page trên Clipboard, để Data Transform và Activity có thể tổng hợp dữ liệu từ nhiều nguồn.

#### Tiêu Chí Chấp Nhận

1. THE Clipboard SHALL hỗ trợ `copyPage(sourcePath, targetPath)` — deep copy toàn bộ Page từ source sang target.
2. THE Clipboard SHALL hỗ trợ `mergePage(sourcePath, targetPath, MergeStrategy)` với 3 strategies:
   - `OVERWRITE` — Ghi đè target bằng source
   - `APPEND` — Thêm properties từ source vào target (không ghi đè existing)
   - `DEEP_MERGE` — Merge đệ quy, ưu tiên source cho conflicts
3. WHEN copy/merge Page chứa PageList, THE Clipboard SHALL copy toàn bộ elements trong list.
4. THE Clipboard SHALL hỗ trợ `adoptPage(pageName, externalData)` — import dữ liệu từ JSON/Map bên ngoài vào Clipboard dưới dạng Page mới.
5. THE Clipboard SHALL phát event `clipboard.page.updated` qua EventBus khi một Page được cập nhật, để các Declare Expression có thể recalculate.

### Yêu Cầu H5: Clipboard Serialization — Lưu Trữ & Khôi Phục

**User Story:** Là một Platform Developer, tôi muốn serialize/deserialize Clipboard data sang JSON, để lưu trữ case data vào PostgreSQL JSONB và khôi phục khi cần.

#### Tiêu Chí Chấp Nhận

1. THE Clipboard SHALL hỗ trợ `serializePage(pageName)` trả về `String` (JSON).
2. THE Clipboard SHALL hỗ trợ `deserializePage(pageName, jsonString)` để khôi phục Page từ JSON.
3. FOR ALL valid Page objects, serializing rồi deserializing SHALL tạo ra Page tương đương với Page gốc (round-trip property).
4. THE Clipboard SHALL sử dụng Jackson ObjectMapper với cấu hình: `FAIL_ON_UNKNOWN_PROPERTIES = false`, `WRITE_DATES_AS_TIMESTAMPS = false`, date format `ISO-8601`.
5. WHEN serialize Page chứa circular references, THE Clipboard SHALL detect và throw `ClipboardSerializationException` thay vì StackOverflow.
6. THE Clipboard SHALL hỗ trợ selective serialization: chỉ serialize các properties được đánh dấu `persistent = true` trong Class definition.

---

## PHẦN I: EVENT-DRIVEN ARCHITECTURE

> **Mục đích:** Phần này đặc tả kiến trúc Event-Driven của BPM Platform — bao gồm EventBus nội bộ (Spring ApplicationEvents + Virtual Threads), danh mục Domain Events, Event Handlers, và tích hợp Kafka cho async processing.

### Yêu Cầu I1: EventBus Architecture — Bus Sự Kiện Nội Bộ

**User Story:** Là một Platform Architect, tôi muốn hệ thống có EventBus nội bộ để các module giao tiếp loosely-coupled, để thêm/bớt module mà không ảnh hưởng lẫn nhau.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL triển khai EventBus dựa trên Spring `ApplicationEventPublisher` với Virtual Thread executor cho async event handling.
2. THE EventBus SHALL hỗ trợ 2 chế độ phát sự kiện:
   - `SYNC` — Handler chạy trong cùng thread, cùng transaction với publisher
   - `ASYNC` — Handler chạy trong Virtual Thread riêng, transaction riêng
3. THE EventBus SHALL đảm bảo thứ tự xử lý (ordering) cho events cùng `aggregateId` khi chạy ASYNC.
4. WHEN một event handler throw exception trong chế độ SYNC, THE EventBus SHALL propagate exception lên publisher.
5. WHEN một event handler throw exception trong chế độ ASYNC, THE EventBus SHALL log lỗi, ghi vào bảng `failed_events`, và retry theo RetryPolicy (xem Phần L).
6. THE EventBus SHALL hỗ trợ event filtering: handler có thể đăng ký lắng nghe theo event type, aggregate type, hoặc custom predicate.
7. THE EventBus SHALL ghi audit log cho mỗi event được phát: `eventId`, `eventType`, `aggregateId`, `timestamp`, `publisherModule`, `payload` (JSONB).

### Yêu Cầu I2: Domain Events Catalog — Danh Mục Sự Kiện Nghiệp Vụ

**User Story:** Là một Application Developer, tôi muốn có danh mục đầy đủ các Domain Events, để biết event nào cần lắng nghe khi xây dựng tính năng mới.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL định nghĩa tất cả Domain Events dưới dạng Java Records trong package `vn.com.fecredit.bpm.core.event`.
2. THE BPM_Platform SHALL hỗ trợ các nhóm Domain Events sau:

**Case Events (module pega-case):**
| Event | Trigger | Payload |
|-------|---------|---------|
| `CaseCreatedEvent` | Case mới được tạo | caseId, caseType, createdBy |
| `CaseStageEnteredEvent` | Case chuyển sang Stage mới | caseId, stageName, previousStage |
| `CaseStatusChangedEvent` | Status thay đổi | caseId, oldStatus, newStatus |
| `CaseAssignedEvent` | Case được giao cho operator/queue | caseId, assigneeId, workQueue |
| `CaseResolvedEvent` | Case kết thúc | caseId, resolution, resolvedBy |
| `CaseDataUpdatedEvent` | Dữ liệu Case thay đổi | caseId, changedProperties |
| `CaseEscalatedEvent` | Case bị escalate do SLA | caseId, slaName, escalationLevel |

**Workflow Events (module pega-workflow):**
| Event | Trigger | Payload |
|-------|---------|---------|
| `FlowStartedEvent` | Flow bắt đầu chạy | flowInstanceId, flowName, caseId |
| `FlowCompletedEvent` | Flow hoàn thành | flowInstanceId, flowName, outcome |
| `AssignmentCreatedEvent` | Assignment mới | assignmentId, caseId, assignee |
| `AssignmentCompletedEvent` | Assignment hoàn thành | assignmentId, completedBy, action |

**Rule Events (module pega-core):**
| Event | Trigger | Payload |
|-------|---------|---------|
| `RuleCreatedEvent` | Rule mới được tạo | ruleId, ruleType, className |
| `RuleUpdatedEvent` | Rule được cập nhật | ruleId, ruleType, version |
| `RuleDeletedEvent` | Rule bị xóa | ruleId, ruleType |
| `ClassHierarchyChangedEvent` | Class hierarchy thay đổi | className, changeType |
| `RulesetVersionLockedEvent` | Ruleset version bị lock | rulesetName, version |

**Security Events (module pega-security):**
| Event | Trigger | Payload |
|-------|---------|---------|
| `UserLoginEvent` | User đăng nhập | operatorId, ipAddress, portal |
| `UserLogoutEvent` | User đăng xuất | operatorId |
| `AccessDeniedEvent` | Truy cập bị từ chối | operatorId, resource, action |
| `PasswordChangedEvent` | Đổi mật khẩu | operatorId |

**SLA Events (module pega-sla):**
| Event | Trigger | Payload |
|-------|---------|---------|
| `SLAGoalReachedEvent` | Đạt Goal time | caseId, slaName |
| `SLADeadlineReachedEvent` | Đạt Deadline | caseId, slaName |
| `SLAPassedDeadlineEvent` | Quá Deadline | caseId, slaName |

3. EACH Domain Event SHALL implement interface `BpmDomainEvent` với các method: `eventId()`, `eventType()`, `aggregateId()`, `timestamp()`, `metadata()`.
4. THE BPM_Platform SHALL sử dụng Java Records cho tất cả Domain Events để đảm bảo immutability.

### Yêu Cầu I3: Event Handlers — Xử Lý Sự Kiện

**User Story:** Là một Module Developer, tôi muốn đăng ký Event Handler dễ dàng bằng annotation, để xử lý sự kiện từ các module khác mà không cần coupling trực tiếp.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ đăng ký Event Handler bằng annotation `@BpmEventListener` trên method trong Spring Bean.
2. THE `@BpmEventListener` SHALL hỗ trợ các thuộc tính: `async` (boolean, mặc định true), `order` (int, thứ tự xử lý), `condition` (SpEL expression filter).
3. WHEN nhiều handlers đăng ký cho cùng event type, THE EventBus SHALL gọi theo thứ tự `order` (ascending).
4. THE BPM_Platform SHALL hỗ trợ `@TransactionalEventListener` cho handlers cần chạy sau khi transaction commit.
5. WHEN handler được đánh dấu `async = true`, THE EventBus SHALL chạy handler trong Virtual Thread riêng biệt.
6. THE BPM_Platform SHALL cung cấp `EventHandlerRegistry` để liệt kê tất cả handlers đã đăng ký, phục vụ debugging và monitoring.

### Yêu Cầu I4: Kafka Integration — Async Event Streaming

**User Story:** Là một Integration Architect, tôi muốn tích hợp Kafka để stream events ra bên ngoài, để các hệ thống khác có thể subscribe và xử lý events từ BPM Platform.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ cấu hình Kafka outbound bridge: chọn Domain Events nào cần publish lên Kafka topic.
2. THE Kafka bridge SHALL sử dụng Transactional Outbox pattern: ghi event vào bảng `outbox_events` trong cùng transaction, sau đó background job publish lên Kafka.
3. THE BPM_Platform SHALL đảm bảo at-least-once delivery cho Kafka messages.
4. THE Kafka bridge SHALL serialize events sang JSON với schema: `{ "eventId", "eventType", "aggregateId", "timestamp", "payload", "metadata" }`.
5. THE BPM_Platform SHALL hỗ trợ Kafka inbound listener: nhận events từ Kafka topic và dispatch vào EventBus nội bộ.
6. WHEN Kafka consumer nhận message trùng `eventId` (duplicate), THE BPM_Platform SHALL bỏ qua message đó (idempotent consumer).
7. THE BPM_Platform SHALL sử dụng `aggregateId` làm Kafka message key để đảm bảo ordering trong cùng partition.
8. THE Kafka bridge SHALL hỗ trợ Dead Letter Topic (DLT) cho messages không xử lý được sau max retries.

### Yêu Cầu I5: Event Sourcing Support — Lưu Trữ Sự Kiện (Tùy Chọn)

**User Story:** Là một Platform Architect, tôi muốn hỗ trợ Event Sourcing cho các Case Type cần audit trail chi tiết, để có thể replay toàn bộ lịch sử thay đổi của Case.

#### Tiêu Chí Chấp Nhận

1. WHERE Event Sourcing được bật cho một Case Type, THE BPM_Platform SHALL lưu tất cả Domain Events vào bảng `event_store` thay vì chỉ lưu state cuối cùng.
2. THE `event_store` SHALL có schema: `event_id` (UUID PK), `aggregate_id` (String), `aggregate_type` (String), `event_type` (String), `event_data` (JSONB), `version` (Long), `timestamp` (Timestamp), `metadata` (JSONB).
3. THE BPM_Platform SHALL hỗ trợ rebuild Case state từ event stream bằng method `replayEvents(aggregateId)`.
4. THE BPM_Platform SHALL hỗ trợ snapshot mechanism: lưu state snapshot mỗi N events (configurable, mặc định 100) để tăng tốc replay.
5. WHEN replay events, THE BPM_Platform SHALL load snapshot gần nhất rồi apply các events sau snapshot.
6. THE BPM_Platform SHALL đảm bảo optimistic concurrency: mỗi event có `version` tăng dần, reject nếu version conflict.

---

## PHẦN J: MULTI-TENANCY & TENANT ISOLATION

> **Mục đích:** Phần này đặc tả kiến trúc Multi-Tenancy của BPM Platform — hỗ trợ nhiều tenant (tổ chức/đơn vị) trên cùng một deployment, với data isolation nghiêm ngặt.

### Yêu Cầu J1: Tenant Architecture — Kiến Trúc Đa Tenant

**User Story:** Là một Platform Architect, tôi muốn hệ thống hỗ trợ multi-tenancy, để một deployment duy nhất phục vụ nhiều đơn vị kinh doanh (Division/Unit) của FE Credit.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ multi-tenancy với chiến lược schema-per-tenant: mỗi tenant có PostgreSQL schema riêng biệt.
2. THE BPM_Platform SHALL có schema `shared` chứa dữ liệu dùng chung: tenant registry, system rules, global configurations.
3. WHEN một tenant mới được tạo, THE BPM_Platform SHALL tự động tạo schema mới và chạy Flyway migration cho schema đó.
4. THE BPM_Platform SHALL hỗ trợ tối thiểu 50 tenants đồng thời trên một deployment.
5. THE BPM_Platform SHALL cung cấp Admin API để quản lý tenants: `POST /api/admin/tenants` (tạo), `GET /api/admin/tenants` (liệt kê), `PUT /api/admin/tenants/{id}` (cập nhật), `DELETE /api/admin/tenants/{id}` (vô hiệu hóa).

### Yêu Cầu J2: Tenant Context Propagation — Truyền Ngữ Cảnh Tenant

**User Story:** Là một Platform Developer, tôi muốn tenant context được tự động truyền qua tất cả các lớp xử lý, để mọi query và operation đều scoped đúng tenant.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng `ScopedValue<TenantContext>` (Java 21) để truyền tenant context qua Virtual Threads, song song với ClipboardContext.
2. WHEN một HTTP request đến, THE BPM_Platform SHALL xác định tenant từ: JWT claim `tenant_id`, HTTP header `X-Tenant-ID`, hoặc subdomain.
3. THE BPM_Platform SHALL set PostgreSQL `search_path` theo tenant schema trước mỗi database operation.
4. IF tenant context không xác định được từ request, THEN THE BPM_Platform SHALL trả về HTTP 400 với message `Tenant context is required`.
5. THE BPM_Platform SHALL đảm bảo tenant context được propagate qua: EventBus async handlers, Kafka messages, scheduled jobs, và background tasks.
6. WHEN phát event qua Kafka, THE BPM_Platform SHALL include `tenantId` trong message metadata.

### Yêu Cầu J3: Data Isolation — Cách Ly Dữ Liệu

**User Story:** Là một Security Architect, tôi muốn dữ liệu giữa các tenant được cách ly hoàn toàn, để không có rủi ro data leakage giữa các đơn vị.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL đảm bảo mọi SQL query đều scoped trong tenant schema — không có cross-schema query ngoại trừ từ schema `shared`.
2. THE BPM_Platform SHALL sử dụng connection pool riêng cho mỗi tenant (HikariCP per-tenant) hoặc dynamic schema switching.
3. THE Caffeine cache SHALL sử dụng composite key `{tenantId}:{cacheKey}` để tránh cache pollution giữa tenants.
4. THE BPM_Platform SHALL cung cấp `TenantAwareRepository` base class — tự động inject tenant filter vào tất cả JPA queries.
5. IF một operation cố gắng truy cập dữ liệu ngoài tenant scope, THEN THE BPM_Platform SHALL throw `TenantIsolationViolationException` và ghi security audit log.
6. THE BPM_Platform SHALL hỗ trợ cross-tenant data sharing có kiểm soát: chỉ dữ liệu trong schema `shared` và được đánh dấu `shared = true`.

### Yêu Cầu J4: Tenant Configuration — Cấu Hình Riêng Tenant

**User Story:** Là một Tenant Admin, tôi muốn cấu hình riêng cho tenant của mình (theme, SLA defaults, notification settings), để tùy chỉnh trải nghiệm mà không ảnh hưởng tenant khác.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tenant-level configuration override: tenant config ghi đè system config.
2. THE BPM_Platform SHALL lưu tenant config trong bảng `tenant_config` (trong tenant schema) với cấu trúc: `config_key` (String PK), `config_value` (JSONB), `description` (String).
3. THE BPM_Platform SHALL hỗ trợ các nhóm config: `theme` (UI customization), `sla` (SLA defaults), `notification` (channels, templates), `security` (password policy, session timeout), `integration` (endpoint overrides).
4. WHEN resolve config value, THE BPM_Platform SHALL tìm theo thứ tự: Tenant Config → Application Config → System Default.
5. THE BPM_Platform SHALL cung cấp UI trong Admin Console để Tenant Admin quản lý config.

---

## PHẦN K: MONITORING, OBSERVABILITY & LOGGING

> **Mục đích:** Phần này đặc tả yêu cầu về giám sát, quan sát, và ghi log cho BPM Platform — đảm bảo vận hành ổn định và khả năng troubleshoot nhanh chóng.


### Yêu Cầu K1: Structured Logging — Ghi Log Có Cấu Trúc

**User Story:** Là một DevOps Engineer, tôi muốn hệ thống ghi log có cấu trúc (structured logging) dạng JSON, để dễ dàng tìm kiếm và phân tích log bằng ELK Stack hoặc Loki.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng SLF4J + Logback với JSON encoder cho tất cả log output.
2. THE BPM_Platform SHALL include các trường bắt buộc trong mỗi log entry: `timestamp` (ISO-8601), `level`, `logger`, `message`, `traceId`, `spanId`, `tenantId`, `operatorId`, `module`.
3. THE BPM_Platform SHALL sử dụng MDC (Mapped Diagnostic Context) để tự động inject `traceId`, `tenantId`, `operatorId` vào mọi log entry trong request scope.
4. WHEN sử dụng Virtual Threads, THE BPM_Platform SHALL đảm bảo MDC context được propagate chính xác qua `ScopedValue` hoặc custom `ThreadLocal` wrapper.
5. THE BPM_Platform SHALL hỗ trợ dynamic log level change qua API: `PUT /api/admin/logging/{loggerName}?level=DEBUG` mà không cần restart.
6. THE BPM_Platform SHALL KHÔNG ghi PII (Personally Identifiable Information) vào log — các trường nhạy cảm phải được mask (VD: `email: j***@example.com`).
7. THE BPM_Platform SHALL hỗ trợ log rotation: max file size 100MB, max history 30 ngày, tổng dung lượng tối đa 5GB.

### Yêu Cầu K2: Metrics & Health Checks — Chỉ Số Hiệu Năng

**User Story:** Là một Operations Engineer, tôi muốn hệ thống expose metrics và health checks, để giám sát hiệu năng và phát hiện sự cố sớm.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL expose metrics qua Spring Boot Actuator endpoint `/actuator/prometheus` ở format Prometheus.
2. THE BPM_Platform SHALL thu thập các nhóm metrics sau:

**JVM Metrics:**
| Metric | Mô Tả |
|--------|-------|
| `jvm_threads_live` | Số Virtual Threads đang chạy |
| `jvm_memory_used_bytes` | Memory usage theo area (heap, non-heap) |
| `jvm_gc_pause_seconds` | GC pause duration |

**Business Metrics:**
| Metric | Mô Tả |
|--------|-------|
| `bpm_cases_created_total` | Tổng số Cases đã tạo (counter, label: caseType, tenant) |
| `bpm_cases_resolved_total` | Tổng số Cases đã resolve (counter, label: caseType, resolution) |
| `bpm_cases_active_count` | Số Cases đang active (gauge, label: caseType, stage) |
| `bpm_assignments_pending_count` | Số Assignments đang chờ xử lý (gauge, label: workQueue) |
| `bpm_rule_resolution_duration_seconds` | Thời gian Rule Resolution (histogram) |
| `bpm_flow_execution_duration_seconds` | Thời gian chạy Flow (histogram, label: flowName) |
| `bpm_data_page_load_duration_seconds` | Thời gian load Data Page (histogram, label: pageName) |
| `bpm_sla_breaches_total` | Tổng số SLA breaches (counter, label: slaName, level) |

**Integration Metrics:**
| Metric | Mô Tả |
|--------|-------|
| `bpm_connector_requests_total` | Tổng số connector calls (counter, label: connectorType, status) |
| `bpm_connector_duration_seconds` | Thời gian connector call (histogram, label: connectorName) |
| `bpm_kafka_messages_published_total` | Tổng messages published (counter, label: topic) |
| `bpm_kafka_messages_consumed_total` | Tổng messages consumed (counter, label: topic) |

3. THE BPM_Platform SHALL expose health check endpoint `/actuator/health` với các health indicators: `db` (PostgreSQL), `kafka` (Kafka broker), `cache` (Caffeine), `diskSpace`.
4. THE BPM_Platform SHALL hỗ trợ readiness probe (`/actuator/health/readiness`) và liveness probe (`/actuator/health/liveness`) cho Kubernetes.
5. WHEN bất kỳ health indicator nào trả về `DOWN`, THE BPM_Platform SHALL ghi log WARN và phát event `system.health.degraded`.

### Yêu Cầu K3: Distributed Tracing — Truy Vết Phân Tán

**User Story:** Là một Platform Developer, tôi muốn hệ thống hỗ trợ distributed tracing, để theo dõi một request xuyên suốt các module và service.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Micrometer Tracing (Spring Boot 3.5) với OpenTelemetry exporter.
2. THE BPM_Platform SHALL tự động tạo `traceId` và `spanId` cho mỗi HTTP request đến.
3. THE BPM_Platform SHALL propagate trace context qua: HTTP headers (`traceparent`), Kafka message headers, EventBus async handlers.
4. THE BPM_Platform SHALL tạo span cho các operation quan trọng: Rule Resolution, Flow execution, Connector call, Data Page load, Database query.
5. EACH span SHALL include attributes: `bpm.module`, `bpm.tenant`, `bpm.caseId` (nếu có), `bpm.ruleType` (nếu có).
6. THE BPM_Platform SHALL export traces sang OpenTelemetry Collector (configurable endpoint).
7. THE BPM_Platform SHALL hỗ trợ sampling strategy: mặc định 10% requests, 100% cho requests có lỗi.

### Yêu Cầu K4: Audit Trail — Nhật Ký Kiểm Toán

**User Story:** Là một Compliance Officer, tôi muốn hệ thống ghi nhật ký kiểm toán đầy đủ cho mọi thao tác quan trọng, để đáp ứng yêu cầu compliance và forensic analysis.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL ghi audit log vào bảng `audit_log` cho mọi thao tác: tạo/sửa/xóa Rule, tạo/cập nhật/resolve Case, đăng nhập/đăng xuất, thay đổi quyền, thay đổi cấu hình.
2. THE `audit_log` SHALL có schema: `id` (UUID PK), `timestamp` (Timestamp), `tenant_id` (String), `operator_id` (String), `action` (String), `resource_type` (String), `resource_id` (String), `old_value` (JSONB), `new_value` (JSONB), `ip_address` (String), `trace_id` (String).
3. THE audit_log SHALL là immutable — không cho phép UPDATE hoặc DELETE trên bảng này.
4. THE BPM_Platform SHALL hỗ trợ audit log retention policy: configurable (mặc định 365 ngày), tự động archive sang cold storage sau retention period.
5. THE BPM_Platform SHALL cung cấp API tìm kiếm audit log: `GET /api/admin/audit?operatorId=&action=&resourceType=&from=&to=` với pagination.
6. THE BPM_Platform SHALL cung cấp UI Audit Viewer trong Admin Console với filter, search, và export CSV.

### Yêu Cầu K5: Alerting — Cảnh Báo Tự Động

**User Story:** Là một Operations Engineer, tôi muốn hệ thống tự động cảnh báo khi phát hiện bất thường, để phản ứng kịp thời trước khi ảnh hưởng người dùng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ cấu hình alert rules dựa trên metrics thresholds.
2. THE BPM_Platform SHALL hỗ trợ các alert channels: Email, Webhook (Slack/Teams), và In-app notification cho Admin.
3. THE BPM_Platform SHALL cung cấp built-in alert rules:
   - `cases_backlog_high` — Số Cases pending vượt ngưỡng (configurable, mặc định 1000)
   - `sla_breach_rate_high` — Tỷ lệ SLA breach vượt 10%
   - `connector_error_rate_high` — Tỷ lệ lỗi connector vượt 5%
   - `db_connection_pool_exhausted` — Connection pool usage vượt 90%
   - `jvm_memory_high` — Heap usage vượt 85%
4. WHEN alert condition được trigger, THE BPM_Platform SHALL gửi notification qua configured channels và ghi event `system.alert.triggered`.
5. THE BPM_Platform SHALL hỗ trợ alert suppression: không gửi lại cùng alert trong cooldown period (configurable, mặc định 15 phút).

---

## PHẦN L: ERROR HANDLING & RESILIENCE

> **Mục đích:** Phần này đặc tả chiến lược xử lý lỗi và khả năng chịu lỗi (resilience) của BPM Platform — đảm bảo hệ thống hoạt động ổn định ngay cả khi có lỗi từ external systems.


### Yêu Cầu L1: Error Taxonomy — Phân Loại Lỗi

**User Story:** Là một Platform Developer, tôi muốn hệ thống có phân loại lỗi rõ ràng và nhất quán, để xử lý lỗi đúng cách tại mỗi tầng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL định nghĩa error hierarchy dưới dạng Java Sealed Classes trong package `vn.com.fecredit.bpm.core.exception`:

```
BpmException (sealed, abstract)
├── BpmValidationException        — Lỗi validation input (HTTP 400)
├── BpmNotFoundException          — Resource không tìm thấy (HTTP 404)
├── BpmAuthenticationException    — Lỗi xác thực (HTTP 401)
├── BpmAuthorizationException     — Lỗi phân quyền (HTTP 403)
├── BpmConflictException          — Conflict (optimistic lock, duplicate) (HTTP 409)
├── BpmRuleExecutionException     — Lỗi khi chạy Rule (HTTP 500)
├── BpmIntegrationException       — Lỗi kết nối external system (HTTP 502)
├── BpmTimeoutException           — Timeout (HTTP 504)
└── BpmInternalException          — Lỗi nội bộ không xác định (HTTP 500)
```

2. EACH BpmException SHALL chứa: `errorCode` (String, format `BPM-XXXX`), `message` (String), `details` (Map<String, Object>), `traceId` (String).
3. THE BPM_Platform SHALL có `GlobalExceptionHandler` (`@RestControllerAdvice`) map mỗi exception type sang HTTP status code và JSON error response.
4. THE error response format SHALL tuân theo RFC 7807 (Problem Details): `{ "type", "title", "status", "detail", "instance", "errorCode", "traceId", "timestamp" }`.
5. THE BPM_Platform SHALL KHÔNG expose stack trace hoặc internal details trong error response ở môi trường production.
6. WHEN exception xảy ra, THE BPM_Platform SHALL ghi log với level phù hợp: WARN cho 4xx, ERROR cho 5xx.

### Yêu Cầu L2: Circuit Breaker — Ngắt Mạch Bảo Vệ

**User Story:** Là một Integration Architect, tôi muốn hệ thống áp dụng Circuit Breaker cho mọi external call, để tránh cascading failure khi external system gặp sự cố.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Resilience4j CircuitBreaker cho tất cả Connector calls (REST, SQL, Kafka, SOAP, File).
2. THE CircuitBreaker SHALL có 3 trạng thái: `CLOSED` (hoạt động bình thường), `OPEN` (ngắt mạch, reject calls), `HALF_OPEN` (thử lại một số calls).
3. THE CircuitBreaker SHALL chuyển từ CLOSED sang OPEN khi failure rate vượt ngưỡng (configurable, mặc định 50%) trong sliding window (mặc định 10 calls).
4. WHILE CircuitBreaker ở trạng thái OPEN, THE BPM_Platform SHALL trả về `BpmIntegrationException` với message mô tả connector đang bị circuit break.
5. THE CircuitBreaker SHALL chuyển từ OPEN sang HALF_OPEN sau wait duration (configurable, mặc định 30 giây).
6. WHILE CircuitBreaker ở trạng thái HALF_OPEN, THE BPM_Platform SHALL cho phép tối đa N calls thử (mặc định 3). Nếu thành công → CLOSED, nếu thất bại → OPEN.
7. THE BPM_Platform SHALL expose CircuitBreaker state qua metrics: `bpm_circuit_breaker_state` (gauge, label: connectorName, state).
8. THE BPM_Platform SHALL hỗ trợ cấu hình CircuitBreaker per-connector qua Rule-Admin-System-Settings.

### Yêu Cầu L3: Retry Policy — Chính Sách Thử Lại

**User Story:** Là một Application Developer, tôi muốn hệ thống tự động retry khi gặp lỗi tạm thời (transient errors), để tăng reliability mà không cần code retry logic thủ công.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Resilience4j Retry cho Connector calls và Kafka publishing.
2. THE Retry SHALL hỗ trợ 3 backoff strategies: `FIXED` (delay cố định), `EXPONENTIAL` (delay tăng theo hàm mũ), `RANDOM` (delay ngẫu nhiên trong khoảng).
3. THE Retry SHALL có cấu hình mặc định: maxAttempts = 3, waitDuration = 1s, backoff multiplier = 2 (cho EXPONENTIAL).
4. THE Retry SHALL chỉ retry cho retryable exceptions: `BpmIntegrationException`, `BpmTimeoutException`, `java.net.ConnectException`, `java.net.SocketTimeoutException`.
5. THE Retry SHALL KHÔNG retry cho non-retryable exceptions: `BpmValidationException`, `BpmAuthenticationException`, `BpmAuthorizationException`.
6. WHEN tất cả retry attempts thất bại, THE BPM_Platform SHALL throw exception cuối cùng và ghi log ERROR với tổng số attempts.
7. THE BPM_Platform SHALL expose retry metrics: `bpm_retry_calls_total` (counter, label: connectorName, outcome: success/failure/retry_exhausted).

### Yêu Cầu L4: Timeout Management — Quản Lý Timeout

**User Story:** Là một Platform Developer, tôi muốn mọi external call đều có timeout rõ ràng, để tránh thread bị block vô thời hạn.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Resilience4j TimeLimiter cho tất cả Connector calls.
2. THE BPM_Platform SHALL có timeout defaults: REST connector = 30s, SQL connector = 60s, Kafka publish = 10s, SOAP connector = 60s.
3. THE BPM_Platform SHALL hỗ trợ override timeout per-connector qua Rule properties.
4. WHEN timeout xảy ra, THE BPM_Platform SHALL throw `BpmTimeoutException` với thông tin connector name và configured timeout.
5. THE BPM_Platform SHALL hỗ trợ global request timeout: mỗi HTTP request phải hoàn thành trong 120s (configurable), sau đó trả về HTTP 504.

### Yêu Cầu L5: Dead Letter Queue — Hàng Đợi Lỗi

**User Story:** Là một Operations Engineer, tôi muốn messages/events không xử lý được sau max retries được chuyển vào Dead Letter Queue, để có thể review và reprocess sau.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL lưu failed events/messages vào bảng `dead_letter_queue` khi tất cả retry attempts thất bại.
2. THE `dead_letter_queue` SHALL có schema: `id` (UUID PK), `source` (String — EventBus/Kafka/Connector), `event_type` (String), `payload` (JSONB), `error_message` (String), `error_stack` (Text), `retry_count` (Integer), `created_at` (Timestamp), `status` (ENUM: `PENDING`, `RETRIED`, `DISCARDED`), `tenant_id` (String).
3. THE BPM_Platform SHALL cung cấp Admin API để quản lý DLQ: `GET /api/admin/dlq` (liệt kê), `POST /api/admin/dlq/{id}/retry` (retry), `POST /api/admin/dlq/{id}/discard` (bỏ qua).
4. THE BPM_Platform SHALL cung cấp UI DLQ Viewer trong Admin Console với filter theo source, event_type, status, date range.
5. WHEN retry từ DLQ thành công, THE BPM_Platform SHALL cập nhật status = `RETRIED` và ghi audit log.
6. THE BPM_Platform SHALL hỗ trợ bulk retry: retry tất cả messages cùng event_type hoặc cùng source.

### Yêu Cầu L6: Graceful Degradation — Suy Giảm Ưu Nhã

**User Story:** Là một Platform Architect, tôi muốn hệ thống tiếp tục hoạt động ở mức cơ bản khi một số component gặp sự cố, để người dùng vẫn có thể làm việc.

#### Tiêu Chí Chấp Nhận

1. WHEN Kafka broker không khả dụng, THE BPM_Platform SHALL tiếp tục hoạt động bình thường — events được lưu vào outbox table và publish khi Kafka phục hồi.
2. WHEN external connector gặp circuit break, THE BPM_Platform SHALL hiển thị thông báo cho user và cho phép skip step hoặc retry sau.
3. WHEN Caffeine cache không khả dụng, THE BPM_Platform SHALL fallback sang database query trực tiếp (bypass cache).
4. THE BPM_Platform SHALL cung cấp Feature Toggle (xem G74) để tắt/bật từng module hoặc tính năng khi cần isolate sự cố.
5. THE BPM_Platform SHALL hiển thị system status banner trên UI khi có component degraded, thông báo cho user biết tính năng nào bị ảnh hưởng.

---

## PHẦN M: TESTING STRATEGY

> **Mục đích:** Phần này đặc tả chiến lược kiểm thử cho BPM Platform — bao gồm Property-Based Testing với jqwik, Integration Testing, E2E Testing, và Performance Testing.

### Yêu Cầu M1: Unit Testing — Kiểm Thử Đơn Vị

**User Story:** Là một Developer, tôi muốn có framework unit testing chuẩn hóa, để viết test nhanh và đáng tin cậy cho mọi module.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng JUnit 5 + Mockito cho unit testing.
2. THE BPM_Platform SHALL sử dụng `@MockitoBean` (Spring Boot 3.5) thay vì `@MockBean` (deprecated) trong tất cả Spring test classes.
3. THE BPM_Platform SHALL đạt code coverage tối thiểu 80% cho business logic (service layer) và 70% cho toàn bộ codebase.
4. EACH module SHALL có test structure mirror production code: `src/test/java/vn/com/fecredit/bpm/<module>/`.
5. THE BPM_Platform SHALL sử dụng AssertJ cho assertions thay vì JUnit built-in assertions.
6. THE BPM_Platform SHALL sử dụng Testcontainers cho tests cần PostgreSQL thực (repository tests).

### Yêu Cầu M2: Property-Based Testing — Kiểm Thử Dựa Trên Thuộc Tính

**User Story:** Là một Quality Engineer, tôi muốn áp dụng Property-Based Testing cho các component quan trọng, để phát hiện edge cases mà example-based testing bỏ sót.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng jqwik (Java Property-Based Testing framework) cho property-based tests.
2. THE BPM_Platform SHALL viết property-based tests cho các component sau:

**Round-Trip Properties (Serialization):**
| Component | Property |
|-----------|----------|
| Clipboard Serialization | `deserialize(serialize(page)) == page` |
| Rule JSONB Serialization | `fromJson(toJson(rule)) == rule` |
| Data Transform Execution | `transform(inverse_transform(data)) == data` (cho invertible transforms) |
| JSON Mapping (G49) | `parse(format(clipboardData)) == clipboardData` |
| XML Mapping (G48/G53) | `parseXml(formatXml(data)) == data` |

**Invariant Properties:**
| Component | Property |
|-----------|----------|
| Rule Resolution | `resolve(className, ruleName, ruleType)` luôn trả về Rule có version cao nhất |
| Pattern Inheritance | Số segments trong className giảm dần qua mỗi bước strip |
| Case Lifecycle | Case status luôn tuân theo state machine hợp lệ (New → Open → Pending/Resolved) |
| PageList Operations | `pageList.add(item); pageList.size() == oldSize + 1` |

**Idempotence Properties:**
| Component | Property |
|-----------|----------|
| Rule Resolution Cache | `resolve(x) == resolve(x)` (cùng input, cùng output) |
| Data Page Load | `loadDataPage(name) == loadDataPage(name)` (idempotent khi cache hit) |
| Event Deduplication | Processing cùng eventId 2 lần cho kết quả giống 1 lần |

**Metamorphic Properties:**
| Component | Property |
|-----------|----------|
| DecisionTable | Thêm row không match → kết quả không đổi |
| Access Policy | Thêm deny rule → quyền chỉ giảm, không tăng |
| SLA Calculation | Tăng deadline → thời gian còn lại tăng |

3. THE BPM_Platform SHALL chạy property-based tests với tối thiểu 1000 iterations mỗi property.
4. THE BPM_Platform SHALL sử dụng jqwik `@Provide` methods để tạo custom Arbitraries cho domain objects (CaseInstance, Rule, ClipboardPage).

### Yêu Cầu M3: Integration Testing — Kiểm Thử Tích Hợp

**User Story:** Là một Developer, tôi muốn có integration tests kiểm tra tương tác giữa các module, để đảm bảo các module hoạt động đúng khi kết hợp.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Spring Boot `@SpringBootTest` với Testcontainers cho integration tests.
2. THE BPM_Platform SHALL cung cấp `@BpmIntegrationTest` meta-annotation bao gồm: `@SpringBootTest`, `@Testcontainers`, `@ActiveProfiles("test")`.
3. THE BPM_Platform SHALL cung cấp shared Testcontainers config: PostgreSQL 16, Kafka (nếu cần), Redis (nếu cần).
4. THE BPM_Platform SHALL viết integration tests cho các luồng chính:
   - Tạo Case → Chạy Flow → Tạo Assignment → Complete Assignment → Resolve Case
   - Rule Resolution qua Pattern Inheritance + Directed Inheritance
   - Data Page load → cache → refresh
   - Connector call → Circuit Breaker → Retry → DLQ
5. THE BPM_Platform SHALL sử dụng `@Sql` annotation để setup test data từ SQL scripts.
6. EACH integration test SHALL chạy trong transaction riêng và rollback sau khi hoàn thành.

### Yêu Cầu M4: E2E Testing — Kiểm Thử End-to-End

**User Story:** Là một QA Engineer, tôi muốn có E2E tests kiểm tra toàn bộ luồng từ UI đến database, để đảm bảo hệ thống hoạt động đúng từ góc nhìn người dùng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Playwright cho E2E testing (browser automation).
2. THE BPM_Platform SHALL sử dụng Serenity BDD cho test reporting và living documentation.
3. THE BPM_Platform SHALL viết E2E tests cho các luồng nghiệp vụ chính:
   - Login → Navigate Dev Studio → Tạo Case Type → Tạo Flow → Save
   - Login → Operator Portal → Mở Case → Complete Assignment → Resolve
   - Login → Admin Console → Quản lý Tenants → Cấu hình
4. THE BPM_Platform SHALL hỗ trợ chạy E2E tests trong CI/CD pipeline với headless browser.
5. THE BPM_Platform SHALL capture screenshots khi test fail để hỗ trợ debugging.
6. THE BPM_Platform SHALL hỗ trợ test data seeding: API endpoint `POST /api/test/seed` (chỉ bật trong profile `test`).

### Yêu Cầu M5: Performance Testing — Kiểm Thử Hiệu Năng

**User Story:** Là một Performance Engineer, tôi muốn có performance tests đo lường throughput và latency, để đảm bảo hệ thống đáp ứng yêu cầu F3 (Performance).

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Gatling hoặc k6 cho performance testing.
2. THE BPM_Platform SHALL có performance test scenarios:
   - `case_creation_load` — Tạo 1000 Cases/phút, đo latency P50/P95/P99
   - `rule_resolution_throughput` — 10.000 Rule Resolution calls/giây
   - `concurrent_users` — 500 concurrent users thao tác trên Operator Portal
   - `data_page_cache_hit` — 50.000 Data Page reads/giây (cache hit)
   - `flow_execution_load` — 100 Flows chạy đồng thời
3. THE BPM_Platform SHALL đạt performance targets (tham chiếu F3):
   - Rule Resolution: ≤ 5ms (cache hit), ≤ 50ms (cache miss)
   - Case Creation: ≤ 200ms (P95)
   - DecisionTable evaluation (≤ 1000 rows): ≤ 50ms
   - API response time: ≤ 500ms (P95) cho mọi endpoint
4. THE BPM_Platform SHALL chạy performance tests trong CI/CD pipeline (nightly build) và fail build nếu vượt ngưỡng.

---

## PHẦN N: DEPLOYMENT & DEVOPS

> **Mục đích:** Phần này đặc tả yêu cầu về triển khai, CI/CD, và vận hành cho BPM Platform — đảm bảo quy trình phát triển và triển khai chuyên nghiệp, tự động hóa.

### Yêu Cầu N1: Docker Containerization — Đóng Gói Container

**User Story:** Là một DevOps Engineer, tôi muốn hệ thống được đóng gói thành Docker containers, để triển khai nhất quán trên mọi môi trường.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL có `Dockerfile` multi-stage build: stage 1 (Gradle build), stage 2 (JRE 21 runtime).
2. THE Docker image SHALL sử dụng `eclipse-temurin:21-jre-alpine` làm base image để giảm kích thước.
3. THE Docker image SHALL chạy application dưới non-root user (`bpm:bpm`, UID 1000).
4. THE BPM_Platform SHALL có `docker-compose.yml` cho local development với services: `bpm-app` (Spring Boot), `postgres` (PostgreSQL 16), `kafka` (Kafka — optional), `prometheus` (Prometheus — optional), `grafana` (Grafana — optional).
5. THE Docker image SHALL hỗ trợ cấu hình qua environment variables: `SPRING_PROFILES_ACTIVE`, `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `KAFKA_BOOTSTRAP_SERVERS`.
6. THE Docker image SHALL có health check: `HEALTHCHECK CMD curl -f http://localhost:8080/actuator/health/liveness || exit 1`.
7. THE Docker image size SHALL không vượt quá 300MB.

### Yêu Cầu N2: CI/CD Pipeline — Quy Trình Tích Hợp & Triển Khai Liên Tục

**User Story:** Là một DevOps Engineer, tôi muốn có CI/CD pipeline tự động hóa build, test, và deploy, để giảm thời gian release và tăng chất lượng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL có CI/CD pipeline definition (GitHub Actions hoặc GitLab CI) với các stages:
   - `build` — Gradle build + compile
   - `unit-test` — Chạy unit tests + property-based tests
   - `integration-test` — Chạy integration tests với Testcontainers
   - `code-quality` — SonarQube analysis, code coverage report
   - `docker-build` — Build Docker image
   - `deploy-dev` — Deploy lên môi trường DEV (auto)
   - `deploy-qa` — Deploy lên QA (manual approval)
   - `deploy-prod` — Deploy lên PROD (manual approval + 2 approvers)
2. THE CI pipeline SHALL fail nếu: unit test fail, code coverage < 70%, SonarQube quality gate fail, Docker build fail.
3. THE CI pipeline SHALL chạy trong tối đa 15 phút cho stages build + unit-test + integration-test.
4. THE BPM_Platform SHALL sử dụng semantic versioning: `MAJOR.MINOR.PATCH` (VD: `1.2.3`).
5. THE CI pipeline SHALL tự động tag Docker image với: `latest`, `{version}`, `{git-sha}`.

### Yêu Cầu N3: Database Migration — Quản Lý Schema Database

**User Story:** Là một Database Administrator, tôi muốn database schema changes được quản lý bằng migration scripts, để đảm bảo schema nhất quán giữa các môi trường.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Flyway cho database migration management (tham chiếu F1).
2. THE migration scripts SHALL nằm trong `src/main/resources/db/migration/` với naming convention: `V{version}__{description}.sql` (VD: `V001__create_rules_table.sql`).
3. THE BPM_Platform SHALL hỗ trợ tenant-aware migration: migration scripts chạy cho mỗi tenant schema.
4. THE BPM_Platform SHALL có migration scripts cho shared schema: `src/main/resources/db/migration/shared/`.
5. THE BPM_Platform SHALL có migration scripts cho tenant schema: `src/main/resources/db/migration/tenant/`.
6. THE BPM_Platform SHALL KHÔNG cho phép sửa migration scripts đã chạy — chỉ thêm scripts mới.
7. WHEN migration fail, THE BPM_Platform SHALL rollback transaction và ghi log ERROR với chi tiết lỗi.
8. THE BPM_Platform SHALL cung cấp API kiểm tra migration status: `GET /api/admin/migrations` trả về danh sách migrations đã chạy và pending.

### Yêu Cầu N4: Environment Configuration — Cấu Hình Môi Trường

**User Story:** Là một DevOps Engineer, tôi muốn cấu hình hệ thống được quản lý theo môi trường (DEV, QA, UAT, PROD), để triển khai an toàn và nhất quán.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Spring Profiles cho environment-specific configuration: `dev`, `qa`, `uat`, `prod`.
2. THE BPM_Platform SHALL có file cấu hình: `application.yml` (shared), `application-dev.yml`, `application-qa.yml`, `application-uat.yml`, `application-prod.yml`.
3. THE BPM_Platform SHALL hỗ trợ override config qua environment variables (12-Factor App).
4. THE BPM_Platform SHALL KHÔNG lưu secrets (passwords, API keys) trong config files — sử dụng environment variables hoặc external secret manager.
5. THE BPM_Platform SHALL hỗ trợ config refresh tại runtime qua Spring Cloud Config hoặc `@RefreshScope` cho selected beans.
6. THE BPM_Platform SHALL log active profile và config sources khi khởi động (INFO level).

### Yêu Cầu N5: Blue-Green Deployment — Triển Khai Không Downtime

**User Story:** Là một Release Manager, tôi muốn triển khai phiên bản mới mà không có downtime, để người dùng không bị gián đoạn.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ blue-green deployment: hai bản (blue/green) chạy song song, traffic được chuyển qua load balancer.
2. THE BPM_Platform SHALL đảm bảo database migration backward-compatible: schema mới phải tương thích với code cũ trong giai đoạn chuyển đổi.
3. THE BPM_Platform SHALL hỗ trợ graceful shutdown: khi nhận SIGTERM, hoàn thành requests đang xử lý (tối đa 30s) trước khi tắt.
4. THE BPM_Platform SHALL hỗ trợ readiness probe: chỉ nhận traffic khi application đã sẵn sàng (database connected, cache warmed up).
5. WHEN deployment mới gặp lỗi (health check fail), THE BPM_Platform SHALL hỗ trợ rollback tự động về version trước.
6. THE BPM_Platform SHALL hỗ trợ canary deployment: chuyển 10% traffic sang version mới, monitor metrics, rồi tăng dần lên 100%.

### Yêu Cầu N6: Backup & Disaster Recovery — Sao Lưu & Khôi Phục

**User Story:** Là một Database Administrator, tôi muốn có chiến lược backup và disaster recovery, để đảm bảo dữ liệu không bị mất trong mọi tình huống.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ automated database backup: full backup hàng ngày, incremental backup mỗi giờ.
2. THE BPM_Platform SHALL lưu backup tại ít nhất 2 locations (local + remote storage).
3. THE BPM_Platform SHALL hỗ trợ point-in-time recovery (PITR) cho PostgreSQL sử dụng WAL archiving.
4. THE BPM_Platform SHALL có Recovery Point Objective (RPO) tối đa 1 giờ và Recovery Time Objective (RTO) tối đa 4 giờ.
5. THE BPM_Platform SHALL có documented disaster recovery procedure và chạy DR drill ít nhất 1 lần/quý.
6. THE BPM_Platform SHALL hỗ trợ export/import tenant data: `POST /api/admin/tenants/{id}/export` và `POST /api/admin/tenants/{id}/import` cho tenant migration.

---

*Tài liệu này là phiên bản mở rộng của BRD với 14 phần (A–N). Các phần H–N bổ sung đặc tả chi tiết cho Clipboard & Data Virtualization, Event-Driven Architecture, Multi-Tenancy, Monitoring & Observability, Error Handling & Resilience, Testing Strategy, và Deployment & DevOps. Vui lòng review và phản hồi để tinh chỉnh.*


---

## PHẦN O: ĐẶC TẢ CHI TIẾT SẢN XUẤT — RULE PROPERTIES & DESIGNER SCREENS (Production-Ready)

> **Mục đích:** Phần này cung cấp đặc tả mức sản xuất (production-ready) cho 20 Rule Types quan trọng nhất — bao gồm JSONB schema đầy đủ mọi field, mô tả từng tab trên Designer Screen với layout pixel-level, toolbar, action buttons, và validation rules chi tiết. Đây là tài liệu để Technical Architect và Developer xây dựng UI + Backend tương đương Pega Infinity '25.
>
> **Khác biệt với Phần G:** Phần G cung cấp schema cơ bản. Phần O bổ sung: (1) Tất cả system fields ẩn, (2) Toolbar & Action Buttons chi tiết, (3) Keyboard shortcuts, (4) Responsive behavior, (5) API endpoints cho mỗi screen, (6) Error states & empty states, (7) Pega-equivalent field mapping.

---

### Quy Ước Chung Phần O

1. Mỗi Rule lưu trong bảng `rules` với exposed columns: `id` (UUID), `rule_type`, `name`, `applies_to`, `ruleset_name`, `ruleset_version`, `version` (Integer), `status` (ENUM: `DRAFT`, `CHECKED_OUT`, `CHECKED_IN`, `AVAILABLE`, `BLOCKED`, `WITHDRAWN`, `FINAL`), `tenant_id`, `created_by`, `created_at`, `updated_by`, `updated_at`, `checkout_by`, `checkout_at`.
2. Cột `content` (JSONB) chứa payload riêng theo từng Rule Type — mô tả trong bảng Properties bên dưới.
3. Mọi Designer Screen đều có:
   - **Header Bar:** Rule Type icon + Rule Name + Applies To + Version badge + Status badge
   - **Action Toolbar:** Save (Ctrl+S), Save & Close, Check In, Check Out, Delete, Revert, Copy, Move/Rename
   - **Tab cuối 1:** History (audit log — immutable)
   - **Tab cuối 2:** Usage (where-used analysis — danh sách rules tham chiếu đến rule này)
   - **Tab cuối 3:** Versions (danh sách versions, diff viewer)
4. API pattern: `GET/POST/PUT/DELETE /api/rules/{ruleType}/{id}`, `GET /api/rules/{ruleType}?appliesTo=&name=&status=`
5. Tất cả RuleReference picker đều hỗ trợ: autocomplete, filter theo class context, "Open in new tab" link.


### O1: Rule-Obj-Class — Định Nghĩa Class (Production-Ready)

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Pega Equivalent:** `Rule-Obj-Class` (Records > SysAdmin > Class)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Class/{id}`
**React Component:** `<ClassDesigner />`
**Route:** `/studio/rule/Rule-Obj-Class/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Class Designer — General Tab:**

![Class Designer — General tab hiển thị Class name, Description, Directed inheritance, Pattern inheritance, Class type settings](../../../screenshots/class-rule-general-tab.png)

*Hình: Class Designer — General tab. Hiển thị: Class name (read-only), Description, Directed inheritance (parent class), Pattern inheritance toggle, Class type (Abstract/Concrete), Category, Implements interfaces. Đây là tab chính để cấu hình identity và inheritance của class.*

> **Class Designer — External Mapping Tab:**

![Class Designer — External Mapping tab hiển thị Database table mapping, Exposed columns, Schema configuration](../../../screenshots/class-rule-external-mapping-tab.png)

*Hình: Class Designer — External Mapping tab. Hiển thị: Database table mapping configuration, Table name, Schema selection (Tenant/Shared), Exposed columns table (Property Path, Column Name, DB Type, Indexed), Custom indexes. Tab này cấu hình cách class map sang PostgreSQL table.*

> **Class Designer — Advanced Tab:**

![Class Designer — Advanced tab hiển thị Rule availability, Key properties, Circumstancing, Class group settings](../../../screenshots/class-rule-advanced-tab.png)

*Hình: Class Designer — Advanced tab. Hiển thị: Rule availability (Yes/Final/Blocked/Withdrawn), Key properties configuration, Circumstancing settings (enabled toggle, circumstance properties), Class group name. Tab này chứa các cấu hình nâng cao cho class.*

> **Class Designer — History Tab:**

![Class Designer — History tab hiển thị Documentation, Custom fields, History details với operator info](../../../screenshots/class-rule-history-tab.png)

*Hình: Class Designer — History tab. Hiển thị: Documentation (Description, Usage), Custom fields table (Name/Value/Type), History details (Last added by, Last updated by, Last moved by với Operator ID, Operator name, Date, System ID). Tab này ghi nhận lịch sử thay đổi của class rule.*

#### O1-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Class",
  "classType": "CONCRETE",
  "category": "WORK",
  "parentClass": "Work-",
  "patternInheritanceEnabled": true,
  "directInheritance": null,
  "isAbstract": false,
  "description": "",
  "implementsInterfaces": [],
  "ruleAvailability": "YES",
  "properties": [
    {
      "name": ".pyID",
      "type": "TEXT",
      "mode": "VALUE",
      "pageClass": null,
      "maxLength": 32,
      "required": true,
      "readOnly": true,
      "private": false,
      "encrypted": false,
      "description": "Unique identifier",
      "displayAs": "TEXT_INPUT",
      "isKey": true,
      "isExposedColumn": true,
      "columnName": "py_id"
    }
  ],
  "keyProperties": [".pyID"],
  "tableMapping": {
    "enabled": false,
    "tableName": null,
    "schema": "tenant",
    "exposedColumns": [],
    "indexes": []
  },
  "accessControl": {
    "accessRoles": [],
    "readPrivilege": null,
    "writePrivilege": null,
    "deletePrivilege": null
  },
  "circumstancing": {
    "enabled": false,
    "circumstanceProperties": [],
    "circumstanceTemplate": null
  },
  "classGroupName": null,
  "pyPurpose": null,
  "pxObjClass": "Rule-Obj-Class"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `classType` | ENUM(`ABSTRACT`, `CONCRETE`) | Có | `CONCRETE` | `pyClassType` | Abstract = không tạo instance |
| 2 | `category` | ENUM(`WORK`, `DATA`, `EMBED`, `CODE`, `MIXIN`, `INT`) | Có | — | `pyCategory` | Nhóm class trong hierarchy |
| 3 | `parentClass` | String | Có | — | `pyInheritsFrom` | Class cha (Directed Inheritance) |
| 4 | `patternInheritanceEnabled` | Boolean | Có | `true` | `pyPatternInheritance` | Bật Pattern Inheritance |
| 5 | `directInheritance` | String | Không | `null` | `pyDirectInheritance` | Override pattern inheritance |
| 6 | `isAbstract` | Boolean | Có | `false` | `pyIsAbstract` | Không cho tạo instance |
| 7 | `description` | String | Không | `""` | `pyDescription` | Mô tả nghiệp vụ |
| 8 | `implementsInterfaces` | Array\<String\> | Không | `[]` | `pyImplements` | Danh sách interface classes |
| 9 | `ruleAvailability` | ENUM(`YES`, `FINAL`, `BLOCKED`, `WITHDRAWN`) | Có | `YES` | `pyAvailability` | Trạng thái khả dụng |
| 10 | `properties` | Array\<PropertyRef\> | Không | `[]` | — | Danh sách property definitions |
| 11 | `keyProperties` | Array\<String\> | Không | `[]` | `pyKeys` | Composite key properties |
| 12 | `tableMapping` | Object | Không | — | `pyTableMapping` | DB table mapping config |
| 13 | `tableMapping.enabled` | Boolean | Có | `false` | — | Bật/tắt table mapping |
| 14 | `tableMapping.tableName` | String | Không | `null` | `pyTableName` | Tên bảng PostgreSQL |
| 15 | `tableMapping.schema` | ENUM(`tenant`, `shared`) | Không | `tenant` | — | Schema chứa bảng |
| 16 | `tableMapping.exposedColumns` | Array\<ColumnDef\> | Không | `[]` | — | Cột exposed |
| 17 | `tableMapping.exposedColumns[].propertyPath` | String | Có | — | — | Property path (VD: `.Status`) |
| 18 | `tableMapping.exposedColumns[].columnName` | String | Có | — | — | Tên cột DB |
| 19 | `tableMapping.exposedColumns[].dbType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `JSONB`, `TEXT`) | Có | — | — | Kiểu cột DB |
| 20 | `tableMapping.exposedColumns[].indexed` | Boolean | Có | `false` | — | Đánh index |
| 21 | `tableMapping.indexes` | Array\<IndexDef\> | Không | `[]` | — | Custom indexes |
| 22 | `tableMapping.indexes[].name` | String | Có | — | — | Tên index |
| 23 | `tableMapping.indexes[].columns` | Array\<String\> | Có | — | — | Danh sách cột |
| 24 | `tableMapping.indexes[].unique` | Boolean | Có | `false` | — | Unique index |
| 25 | `tableMapping.indexes[].type` | ENUM(`BTREE`, `GIN`, `GIST`, `HASH`) | Có | `BTREE` | — | Loại index |
| 26 | `accessControl` | Object | Không | — | — | Cấu hình bảo mật |
| 27 | `accessControl.accessRoles` | Array\<String\> | Không | `[]` | — | Roles được phép |
| 28 | `accessControl.readPrivilege` | String | Không | `null` | — | Privilege đọc |
| 29 | `accessControl.writePrivilege` | String | Không | `null` | — | Privilege ghi |
| 30 | `accessControl.deletePrivilege` | String | Không | `null` | — | Privilege xóa |
| 31 | `circumstancing` | Object | Không | — | — | Circumstance config |
| 32 | `circumstancing.enabled` | Boolean | Có | `false` | — | Bật circumstancing |
| 33 | `circumstancing.circumstanceProperties` | Array\<String\> | Không | `[]` | — | Properties dùng làm circumstance |
| 34 | `classGroupName` | String | Không | `null` | `pyClassGroup` | Nhóm class (cho tổ chức) |
| 35 | `pyPurpose` | String | Không | `null` | `pyPurpose` | Mục đích (Work, Data, Embed...) |

#### O1-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs. Giao diện tham khảo screenshots 50-53.

**Tab 1: General**
- Section "Class Identity" (card):
  - `name` — Text input (read-only sau khi tạo), auto-prefix: `{Org}-{App}-{Category}-`
  - `category` — Radio group với icon: 💼 WORK, 📊 DATA, 📎 EMBED, ⚙️ CODE, 🔗 MIXIN, 🌐 INT
  - `classType` — Radio: Abstract / Concrete
  - `description` — TextArea (max 500 chars, char counter)
- Section "Inheritance" (card):
  - `parentClass` — ClassPicker (dropdown tree, filter theo category). Hiển thị inheritance chain preview bên dưới
  - `patternInheritanceEnabled` — Toggle switch. Tooltip: "Khi bật, hệ thống tìm rule bằng cách strip name segments"
  - `directInheritance` — ClassPicker (chỉ hiện khi patternInheritanceEnabled = false)
  - `isAbstract` — Checkbox. Warning icon nếu đã có instances
- Section "Interfaces" (card):
  - `implementsInterfaces` — Multi-select ClassPicker (filter: chỉ MIXIN/INT classes)
  - Chip display cho mỗi interface đã chọn, nút X để xóa

**Tab 2: Properties**
- Toolbar: Search bar, Filter dropdown (Type, Mode, Required), Nút "+ Add Property" (primary), Nút "Import from Class" (secondary)
- Bảng danh sách (DataGrid component):
  - Cột: ☐ (checkbox), Name (link → mở Property Designer), Type (badge color), Mode (icon), Page Class, Required (✓/✗), Indexed (✓/✗), Description (truncated)
  - Row actions: Edit (pencil icon), Delete (trash icon), Duplicate
  - Hỗ trợ multi-select → bulk delete, bulk change type
  - Pagination: 25/50/100 rows per page
  - Sort: click header để sort
- Empty state: "No properties defined. Click '+ Add Property' to create your first property."
- Inline add: Click "+ Add Property" → new row appears inline với editable fields

**Tab 3: Advanced**
- Section "Rule Availability":
  - `ruleAvailability` — Radio group: ✅ Yes (default), 🔒 Final, 🚫 Blocked, ⬇️ Withdrawn
  - Warning banner khi chọn Blocked/Withdrawn: "Rules in this class will not be resolved"
- Section "Key Properties":
  - `keyProperties` — Multi-select PropertyPicker (chỉ properties thuộc class này)
  - Preview: "Composite Key: .pyID + .CustomerID"
- Section "Circumstancing":
  - `circumstancing.enabled` — Toggle
  - `circumstancing.circumstanceProperties` — Multi-select PropertyPicker (chỉ hiện khi enabled)
  - Info box: "Circumstancing cho phép tạo nhiều phiên bản rule theo giá trị property"
- Section "Class Group":
  - `classGroupName` — Text input (optional)

**Tab 4: Security**
- Section "Access Roles":
  - `accessControl.accessRoles` — Multi-select dropdown (load từ Rule-Access-Role-Name)
  - Chip display, nút X xóa
- Section "Privileges":
  - Bảng 3 cột: Operation (Read/Write/Delete), Privilege (RuleReference picker), Status (✅/❌)
  - `readPrivilege`, `writePrivilege`, `deletePrivilege` — mỗi cái là RuleReference picker
- Info banner: "Access control áp dụng cho tất cả instances của class này"

**Tab 5: Database**
- Section "Table Mapping":
  - `tableMapping.enabled` — Toggle switch. Label: "Enable Database Table Mapping"
  - Khi enabled, hiển thị:
    - `tableMapping.tableName` — Text input (auto-suggest: `tbl_{class_name_snake_case}`)
    - `tableMapping.schema` — Radio: Tenant Schema / Shared Schema
- Section "Exposed Columns" (chỉ hiện khi tableMapping.enabled):
  - Bảng editable: Property Path (PropertyPicker), Column Name (Text), DB Type (Dropdown), Indexed (Toggle)
  - Nút "+ Add Column"
  - Auto-suggest: khi chọn property, tự động fill Column Name và DB Type
- Section "Indexes" (chỉ hiện khi tableMapping.enabled):
  - Bảng: Index Name (Text), Columns (Multi-select), Unique (Toggle), Type (Dropdown: BTREE/GIN/GIST/HASH)
  - Nút "+ Add Index"
  - Preview SQL: hiển thị `CREATE INDEX` statement

**Tab 6: History** (shared component)
- Bảng audit log: Timestamp, User, Action (Created/Updated/Checked In/Checked Out), Changes (diff viewer)

**Tab 7: Usage** (shared component)
- Bảng where-used: Rule Type, Rule Name, Applies To, Relationship (inherits/references/appliesTo)
- Filter: Rule Type dropdown

#### O1-C: Validation Rules

1. `name` phải unique trong tenant, format: `{Prefix}-{Org}-{App}-{SubName}` (regex: `^[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+(-[A-Z][a-zA-Z0-9]+)*$`)
2. `parentClass` phải tồn tại và không tạo circular inheritance
3. `category` = WORK → `parentClass` phải bắt đầu bằng `Work-`
4. `category` = DATA → `parentClass` phải bắt đầu bằng `Data-`
5. `tableMapping.tableName` phải unique trong schema
6. `tableMapping.exposedColumns[].columnName` phải unique trong bảng
7. Không cho phép xóa class nếu có rules appliesTo class này (Usage tab > 0)
8. `keyProperties` phải reference properties tồn tại trong class

#### O1-D: API Endpoints

| Method | Path | Mô Tả |
|--------|------|-------|
| `GET` | `/api/rules/Rule-Obj-Class` | Liệt kê classes (filter: category, parentClass, search) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}` | Chi tiết class |
| `POST` | `/api/rules/Rule-Obj-Class` | Tạo class mới |
| `PUT` | `/api/rules/Rule-Obj-Class/{id}` | Cập nhật class |
| `DELETE` | `/api/rules/Rule-Obj-Class/{id}` | Xóa class (soft delete) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/properties` | Liệt kê properties (bao gồm inherited) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/hierarchy` | Cây kế thừa (ancestors + descendants) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/usage` | Where-used analysis |
| `POST` | `/api/rules/Rule-Obj-Class/{id}/generate-table` | Tạo bảng DB từ table mapping |

---

### O2: Rule-Obj-Property — Định Nghĩa Property (Production-Ready)

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Pega Equivalent:** `Rule-Obj-Property` (Records > SysAdmin > Property)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Property/{id}`
**React Component:** `<PropertyDesigner />`
**Route:** `/studio/rule/Rule-Obj-Property/{id}`

#### O2-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Property",
  "propertyMode": "VALUE",
  "dataType": "TEXT",
  "pageClass": null,
  "maxLength": 256,
  "precision": null,
  "scale": null,
  "defaultValue": null,
  "required": false,
  "readOnly": false,
  "private": false,
  "encrypted": false,
  "description": "",
  "displayAs": "TEXT_INPUT",
  "helpText": null,
  "placeholder": null,
  "groupKey": null,
  "validationRules": [],
  "tableColumn": {
    "enabled": false,
    "columnName": null,
    "dbType": null,
    "indexed": false,
    "indexType": "BTREE"
  },
  "localizedLabels": {},
  "autocomplete": {
    "enabled": false,
    "dataPageName": null,
    "displayProperty": null,
    "valueProperty": null
  },
  "formatting": {
    "symbol": null,
    "position": null,
    "thousandsSeparator": ".",
    "decimalSeparator": ",",
    "dateFormat": "dd/MM/yyyy",
    "timeFormat": "HH:mm:ss"
  },
  "constraints": {
    "minValue": null,
    "maxValue": null,
    "allowedValues": [],
    "regex": null,
    "regexMessage": null
  },
  "pxObjClass": "Rule-Obj-Property"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `propertyMode` | ENUM(`VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `JAVA_OBJECT`) | Có | `VALUE` | `pyPropertyMode` | Mode: đơn trị, trang, danh sách, nhóm |
| 2 | `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`, `IDENTIFIER`, `PASSWORD`, `TRUEFALSEVAL`, `PAGE`, `DOUBLE`, `BIGINTEGER`, `BIGDECIMAL`) | Có | `TEXT` | `pyPropertyType` | Kiểu dữ liệu |
| 3 | `pageClass` | String | Điều kiện | `null` | `pyPageClass` | Class (bắt buộc khi mode ≠ VALUE) |
| 4 | `maxLength` | Integer | Không | `256` | `pyMaxLength` | Độ dài tối đa (TEXT) |
| 5 | `precision` | Integer | Không | `null` | `pyPrecision` | Tổng số chữ số (DECIMAL) |
| 6 | `scale` | Integer | Không | `null` | `pyScale` | Số chữ số thập phân (DECIMAL) |
| 7 | `defaultValue` | String | Không | `null` | `pyDefaultValue` | Giá trị mặc định |
| 8 | `required` | Boolean | Có | `false` | `pyRequired` | Bắt buộc nhập |
| 9 | `readOnly` | Boolean | Có | `false` | `pyReadOnly` | Chỉ đọc |
| 10 | `private` | Boolean | Có | `false` | `pyPrivate` | Ẩn khỏi API response |
| 11 | `encrypted` | Boolean | Có | `false` | `pyEncrypted` | Mã hóa AES-256 khi lưu |
| 12 | `description` | String | Không | `""` | `pyDescription` | Mô tả |
| 13 | `displayAs` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `TIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT`, `INTEGER_INPUT`, `DECIMAL_INPUT`, `PERCENTAGE`, `SLIDER`, `TOGGLE`, `FILE_UPLOAD`, `IMAGE`, `COLOR_PICKER`, `RATING`, `HIDDEN`) | Không | auto | `pyDisplayAs` | Control hiển thị |
| 14 | `helpText` | String | Không | `null` | `pyHelpText` | Tooltip |
| 15 | `placeholder` | String | Không | `null` | `pyPlaceholder` | Placeholder text |
| 16 | `groupKey` | String | Không | `null` | `pyGroupKey` | Key cho PAGE_GROUP |
| 17 | `validationRules` | Array | Không | `[]` | — | Danh sách validation |
| 18 | `validationRules[].type` | ENUM(`REQUIRED`, `MIN_LENGTH`, `MAX_LENGTH`, `MIN_VALUE`, `MAX_VALUE`, `REGEX`, `RANGE`, `CUSTOM_WHEN`, `EMAIL_FORMAT`, `PHONE_FORMAT`, `URL_FORMAT`, `FUTURE_DATE`, `PAST_DATE`) | Có | — | — | Loại validation |
| 19 | `validationRules[].value` | String | Có | — | — | Giá trị validation |
| 20 | `validationRules[].message` | String | Có | — | — | Thông báo lỗi |
| 21 | `validationRules[].messageKey` | String | Không | — | — | Key i18n cho message |
| 22 | `tableColumn.enabled` | Boolean | Có | `false` | — | Expose ra DB column |
| 23 | `tableColumn.columnName` | String | Không | `null` | — | Tên cột |
| 24 | `tableColumn.dbType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `DATE`, `TEXT`, `JSONB`) | Không | auto | — | Kiểu cột DB |
| 25 | `tableColumn.indexed` | Boolean | Có | `false` | — | Đánh index |
| 26 | `tableColumn.indexType` | ENUM(`BTREE`, `GIN`, `HASH`) | Không | `BTREE` | — | Loại index |
| 27 | `localizedLabels` | Map\<String, LabelSet\> | Không | `{}` | — | Labels đa ngôn ngữ |
| 28 | `localizedLabels.{locale}.label` | String | Có | — | — | Label hiển thị |
| 29 | `localizedLabels.{locale}.placeholder` | String | Không | — | — | Placeholder |
| 30 | `localizedLabels.{locale}.helpText` | String | Không | — | — | Help text |
| 31 | `autocomplete` | Object | Không | — | — | Cấu hình autocomplete |
| 32 | `autocomplete.enabled` | Boolean | Có | `false` | — | Bật autocomplete |
| 33 | `autocomplete.dataPageName` | String | Không | — | — | Data Page nguồn |
| 34 | `autocomplete.displayProperty` | String | Không | — | — | Property hiển thị |
| 35 | `autocomplete.valueProperty` | String | Không | — | — | Property giá trị |
| 36 | `formatting` | Object | Không | — | — | Cấu hình format |
| 37 | `formatting.symbol` | String | Không | `null` | — | Ký hiệu (VD: `₫`, `$`, `%`) |
| 38 | `formatting.position` | ENUM(`PREFIX`, `SUFFIX`) | Không | `PREFIX` | — | Vị trí ký hiệu |
| 39 | `formatting.thousandsSeparator` | String | Không | `.` | — | Phân cách hàng nghìn |
| 40 | `formatting.decimalSeparator` | String | Không | `,` | — | Phân cách thập phân |
| 41 | `formatting.dateFormat` | String | Không | `dd/MM/yyyy` | — | Format ngày |
| 42 | `formatting.timeFormat` | String | Không | `HH:mm:ss` | — | Format giờ |
| 43 | `constraints.minValue` | Number | Không | `null` | — | Giá trị tối thiểu |
| 44 | `constraints.maxValue` | Number | Không | `null` | — | Giá trị tối đa |
| 45 | `constraints.allowedValues` | Array\<String\> | Không | `[]` | — | Danh sách giá trị cho phép |
| 46 | `constraints.regex` | String | Không | `null` | — | Regular expression |
| 47 | `constraints.regexMessage` | String | Không | `null` | — | Thông báo khi regex fail |

#### O2-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs.

**Tab 1: General**
- Section "Property Identity":
  - `name` — Text input, auto-prefix `.` (VD: `.CustomerName`). camelCase validation
  - `description` — TextArea (max 500 chars)
- Section "Data Type":
  - `propertyMode` — Radio group với icon lớn: 📝 VALUE, 📄 PAGE, 📋 PAGE_LIST, 📂 PAGE_GROUP, ☕ JAVA_OBJECT
  - `dataType` — Dropdown (options thay đổi theo mode: VALUE → full list, PAGE/PAGE_LIST/PAGE_GROUP → chỉ PAGE)
  - `pageClass` — ClassPicker (chỉ hiện khi mode ≠ VALUE, filter: Data-/Embed- classes)
  - `groupKey` — PropertyPicker (chỉ hiện khi mode = PAGE_GROUP)
- Section "Constraints":
  - `maxLength` — Number input (chỉ hiện khi TEXT)
  - `precision` / `scale` — Number inputs (chỉ hiện khi DECIMAL)
  - `defaultValue` — Dynamic input (thay đổi control theo dataType: text/number/date picker/toggle)
  - `required` — Toggle, `readOnly` — Toggle

**Tab 2: Display**
- Section "Default Control":
  - `displayAs` — Dropdown với icon preview cho mỗi control type
  - Live preview panel bên phải: hiển thị mock-up control đã chọn với sample data
- Section "Formatting" (hiện theo dataType):
  - Cho DECIMAL/INTEGER: `symbol`, `position`, `thousandsSeparator`, `decimalSeparator`
  - Cho DATE/DATETIME: `dateFormat` (Dropdown: dd/MM/yyyy, MM/dd/yyyy, yyyy-MM-dd), `timeFormat`
  - Preview: "1.234.567,89 ₫" hoặc "25/12/2025"
- Section "Help":
  - `helpText` — TextArea
  - `placeholder` — Text input
  - Preview: hiển thị control với placeholder và help icon

**Tab 3: Validation**
- Bảng validation rules (DataGrid):
  - Cột: # (order), Type (Dropdown), Value (Dynamic input), Message (Text), Message Key (Text)
  - Nút "+ Add Validation Rule"
  - Drag-drop reorder
  - Delete button mỗi row
- Quick-add buttons: "Required", "Email", "Phone", "URL" (thêm rule preset)
- Preview panel bên phải: hiển thị validation messages dạng form error

**Tab 4: Advanced**
- Section "Security":
  - `private` — Toggle. Info: "Private properties không xuất hiện trong API response"
  - `encrypted` — Toggle. Warning: "Encrypted properties sử dụng AES-256. Không thể search/sort"
- Section "Database Mapping":
  - `tableColumn.enabled` — Toggle: "Expose as Database Column"
  - Khi enabled: `columnName` (Text, auto-suggest), `dbType` (Dropdown, auto-detect), `indexed` (Toggle), `indexType` (Dropdown)
  - Preview SQL: `ALTER TABLE ... ADD COLUMN ...`
- Section "Autocomplete":
  - `autocomplete.enabled` — Toggle
  - Khi enabled: `dataPageName` (RuleReference picker → Data Pages), `displayProperty` (PropertyPicker), `valueProperty` (PropertyPicker)

**Tab 5: Localization**
- Locale selector: Dropdown (vi, en, ja, ko, zh...)
- Side-by-side editor: Original (read-only) | Translation (editable)
- Fields per locale: Label, Placeholder, Help Text
- Nút "+ Add Language"
- Progress indicator: "3/5 languages completed"

**Tab 6: History** — Shared component
**Tab 7: Usage** — Shared component

#### O2-C: Validation Rules

1. `name` phải camelCase, bắt đầu bằng `.`, không chứa ký tự đặc biệt (regex: `^\.[a-z][a-zA-Z0-9]*$`)
2. `pageClass` bắt buộc khi `propertyMode` ∈ {PAGE, PAGE_LIST, PAGE_GROUP}
3. `groupKey` bắt buộc khi `propertyMode` = PAGE_GROUP
4. `maxLength` chỉ áp dụng cho TEXT, phải > 0 và ≤ 10000
5. `precision` > `scale` (cho DECIMAL)
6. `constraints.minValue` < `constraints.maxValue`
7. `constraints.regex` phải là regex hợp lệ
8. `autocomplete.dataPageName` phải reference Data Page tồn tại
9. `tableColumn.columnName` phải unique trong bảng cha

---

### O3: Rule-Obj-CaseType — Định Nghĩa Case Type (Production-Ready)

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Case Management
**Pega Equivalent:** `Rule-Obj-CaseType` (App Studio > Case Types)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-CaseType/{id}`
**React Component:** `<CaseTypeDesigner />`
**Route:** `/studio/rule/Rule-Obj-CaseType/{id}`

#### O3-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-CaseType",
  "caseClass": "Work-FE-Loan-Application",
  "description": "",
  "idPrefix": "C-",
  "idSequenceName": "seq_case_loan",
  "idFormat": "{prefix}{sequence}",
  "stages": [
    {
      "id": "stage-1",
      "name": "Tiếp Nhận",
      "order": 1,
      "transitionType": "AUTO",
      "transitionCondition": null,
      "transitionWhenRule": null,
      "entryAction": null,
      "exitAction": null,
      "processes": [
        {
          "id": "proc-1",
          "name": "Thu Thập Thông Tin",
          "flowRule": "CollectInfoFlow",
          "executionMode": "SEQUENTIAL",
          "steps": [
            {
              "id": "step-1",
              "name": "Nhập Thông Tin Khách Hàng",
              "type": "COLLECT_INFO",
              "flowActionRule": "EnterCustomerInfo",
              "assignTo": {
                "type": "WORKLIST",
                "target": "CurrentUser",
                "fallbackTarget": null,
                "skillRequired": null,
                "minimumSkillRating": null
              },
              "sla": {
                "goalMinutes": 60,
                "deadlineMinutes": 240,
                "passedDeadlineMinutes": 480,
                "goalAction": null,
                "deadlineAction": "EscalateToManager",
                "passedDeadlineAction": "AutoReject",
                "urgencyIncrementGoal": 5,
                "urgencyIncrementDeadline": 10,
                "urgencyIncrementPassed": 20
              },
              "viewHarness": "PerformHarness",
              "viewSection": "CustomerInfoSection",
              "preDataTransform": "PreLoadCustomerData",
              "postDataTransform": null,
              "validateRule": "ValidateCustomerInfo",
              "optional": false,
              "canSkip": false
            }
          ]
        }
      ]
    }
  ],
  "startingProcess": "proc-1",
  "alternateStages": [
    {
      "id": "alt-resolved",
      "name": "Resolved",
      "type": "RESOLUTION",
      "statuses": ["Resolved-Completed", "Resolved-Rejected", "Resolved-Withdrawn"]
    }
  ],
  "defaultSLA": {
    "goalDays": 3,
    "goalHours": 0,
    "deadlineDays": 5,
    "deadlineHours": 0,
    "passedDeadlineDays": 7,
    "passedDeadlineHours": 0,
    "goalAction": null,
    "deadlineAction": "NotifyManager",
    "passedDeadlineAction": "AutoEscalate"
  },
  "urgencyInitial": 10,
  "urgencyIncrement": {
    "onGoal": 5,
    "onDeadline": 10,
    "onPassedDeadline": 20
  },
  "allowCoverCase": false,
  "allowSubCase": true,
  "subCaseTypes": [],
  "dataModel": [],
  "views": [],
  "correspondences": [],
  "caseStatusMap": {
    "New": { "label": "Mới", "category": "NEW", "color": "#2196F3" },
    "Open": { "label": "Đang xử lý", "category": "OPEN", "color": "#4CAF50" },
    "Pending-Approval": { "label": "Chờ duyệt", "category": "PENDING", "color": "#FF9800" },
    "Resolved-Completed": { "label": "Hoàn thành", "category": "RESOLVED", "color": "#9E9E9E" },
    "Resolved-Rejected": { "label": "Từ chối", "category": "RESOLVED", "color": "#F44336" }
  },
  "locking": {
    "enabled": true,
    "lockTimeout": 1800,
    "allowTakeover": true,
    "takeoverRoles": ["Manager"]
  },
  "audit": {
    "enabled": true,
    "trackPropertyChanges": true,
    "trackStatusChanges": true,
    "trackAssignmentChanges": true
  },
  "notifications": {
    "onCreated": null,
    "onResolved": null,
    "onSLAGoal": null,
    "onSLADeadline": null,
    "onAssigned": null
  },
  "pxObjClass": "Rule-Obj-CaseType"
}
```

#### O3-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs. Giao diện chính là Workflow tab — Life Cycle Designer dạng Kanban ngang (tham khảo Pega App Studio Case Type Designer).

**Tab 1: Workflow (Giao diện chính — Life Cycle Designer)**

*Header Section:*
- Tiêu đề Case Type (VD: "Personal Loan Application"), icon, version badge
- Action buttons: "Save" (primary), "Run" (secondary — tạo test case), "Actions ▾" (dropdown: Check In, Copy, Delete)
- Navigation tabs: **Workflow** | Data Model | Views | Settings

*Canvas Area (chiếm 75% chiều rộng khi Context Panel đóng, 50% khi mở):*
- Cuộn ngang, nền grid nhẹ (#F5F5F5)
- **Stages** — cột Kanban ngang, min-width 280px, max-width 400px:
  - Header: Tên stage (editable inline), icon transition type (⚡ Auto, 👤 Manual, ❓ Conditional), menu ⋮ (Rename, Delete, Move Left, Move Right, Configure Transition)
  - Body: Danh sách Processes xếp dọc
  - Footer: Nút "+ Add process" (ghost button)
  - Drag handle ở header để reorder stages
  - Border-left color theo stage status: 🔵 Active, ⬜ Future, ✅ Completed
- **Processes** trong mỗi stage:
  - Header: Tên process (editable), badge mode (🔀 Sequential / ⫿ Parallel), menu ⋮
  - Body: Danh sách Steps xếp dọc
  - Footer: Nút "+ Add step" (ghost button)
- **Steps** trong mỗi process:
  - Card 48px height: Icon loại (📝 COLLECT_INFO, ✅ APPROVAL, ⚙️ AUTOMATION, 📧 SEND_NOTIFICATION, 🔄 SUB_PROCESS, 🛠️ CUSTOM), Tên step, SLA badge (⏱ 1h/4h nếu có)
  - Click → mở Context Panel bên phải
  - Drag-drop reorder steps
  - Hover: hiển thị nút Delete (X) và Edit (✏️)
- **Alternate Stages** (Resolution) — hiển thị ở cuối cùng bên phải, nền xám:
  - "Resolved" stage với danh sách resolution statuses
- Nút "+ Add stage" ở cuối cùng bên phải (sau alternate stages)

*Context Panel (Right Drawer — 350px width, slide-in animation):*
- Khi click Stage:
  - `name` (Text input), `transitionType` (Radio: Auto/Manual/Conditional)
  - Nếu CONDITIONAL: `transitionWhenRule` (RuleReference picker → When Rules)
  - `entryAction` (RuleReference picker → Activities/Data Transforms)
  - `exitAction` (RuleReference picker → Activities/Data Transforms)
- Khi click Process:
  - `name` (Text input), `flowRule` (RuleReference picker → Flows)
  - `executionMode` (Radio: Sequential / Parallel)
- Khi click Step:
  - `name` (Text input), `type` (Dropdown: COLLECT_INFO, APPROVAL, AUTOMATION, SEND_NOTIFICATION, SUB_PROCESS, CUSTOM)
  - Section "Form": `flowActionRule` (RuleReference → FlowActions), `viewHarness` (RuleReference → Harnesses), `viewSection` (RuleReference → Sections)
  - Section "Routing": `assignTo.type` (Dropdown), `assignTo.target` (dynamic picker)
  - Section "SLA": `sla.goalMinutes` (Number), `sla.deadlineMinutes` (Number), `sla.passedDeadlineMinutes` (Number), escalation actions (RuleReference pickers)
  - Section "Data": `preDataTransform` (RuleReference), `postDataTransform` (RuleReference), `validateRule` (RuleReference)
  - Section "Options": `optional` (Toggle), `canSkip` (Toggle)

**Tab 2: Data Model**
- Toolbar: Search, Filter (Type, Required), "+ Add Field" (primary), "Import from Class" (secondary)
- Bảng DataGrid:
  - Cột: Field Name (link), Type (badge), Mode, Required (✓/✗), Description
  - Row actions: Edit, Delete, Duplicate
  - Inline add mode
- Empty state: "No fields defined. Add fields to capture case data."
- Khi click "+ Add Field" → modal:
  - `name` (Text), `dataType` (Dropdown), `propertyMode` (Radio), `required` (Toggle), `description` (TextArea)
  - "Create" button → tạo Rule-Obj-Property mới appliesTo caseClass

**Tab 3: Views**
- Card grid layout (3 columns):
  - Mỗi card: Tên view, loại (badge: Create/Perform/Review/Confirm/Summary), thumbnail preview
  - Click card → mở Section Designer trong tab mới
- Nút "+ Create View" → modal chọn loại view → tạo Rule-HTML-Section mới
- Section "Harness Mapping":
  - Bảng: Purpose (Create/Perform/Review/Confirm), Harness (RuleReference), Section (RuleReference)

**Tab 4: Settings**
- Section "General":
  - `idPrefix` (Text, VD: "C-", "LOAN-"), `description` (TextArea)
  - `urgencyInitial` (Slider 1-100, hiển thị giá trị)
- Section "SLA (Case-Level)":
  - Layout 3 cột: Goal | Deadline | Passed Deadline
  - Mỗi cột: Days (Number), Hours (Number), Action (RuleReference picker)
  - Visual timeline bar bên dưới: ──●──────●──────●── (Goal, Deadline, Passed)
  - `urgencyIncrement`: onGoal (Number), onDeadline (Number), onPassedDeadline (Number)
- Section "Sub-Cases":
  - `allowCoverCase` (Toggle), `allowSubCase` (Toggle)
  - `subCaseTypes` (Multi-select RuleReference → CaseTypes)
- Section "Status Map":
  - Bảng editable: Status Key, Label, Category (Dropdown: NEW/OPEN/PENDING/RESOLVED), Color (Color picker)
  - Nút "+ Add Status"
  - Preset buttons: "Standard Statuses" (auto-fill New, Open, Pending-Approval, Resolved-Completed, Resolved-Rejected)
- Section "Locking":
  - `locking.enabled` (Toggle), `lockTimeout` (Number, seconds), `allowTakeover` (Toggle), `takeoverRoles` (Multi-select)
- Section "Audit":
  - `audit.enabled` (Toggle), `trackPropertyChanges` (Toggle), `trackStatusChanges` (Toggle), `trackAssignmentChanges` (Toggle)
- Section "Notifications":
  - Bảng: Event (Created/Resolved/SLA Goal/SLA Deadline/Assigned), Correspondence (RuleReference → Corr rules)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component
**Tab 7: Versions** — Shared component

#### O3-C: Validation Rules

1. Phải có ít nhất 1 stage với ít nhất 1 process và 1 step
2. `startingProcess` phải reference process ID tồn tại
3. `idPrefix` phải unique trong tenant
4. `caseClass` phải thuộc nhóm Work- và tồn tại
5. SLA: `deadlineMinutes` > `goalMinutes`, `passedDeadlineMinutes` > `deadlineMinutes`
6. Status map phải chứa ít nhất: 1 status category NEW, 1 OPEN, 1 RESOLVED
7. `stages[].id` phải unique trong case type
8. `stages[].processes[].steps[].flowActionRule` phải reference FlowAction tồn tại
9. Không cho phép circular sub-case references

---

### O4: Rule-Obj-Flow — Flow / BPMN Designer (Production-Ready)

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Workflow
**Pega Equivalent:** `Rule-Obj-Flow` (Records > Process > Flow)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Flow/{id}`
**React Component:** `<FlowDesigner />`
**Route:** `/studio/rule/Rule-Obj-Flow/{id}`

#### O4-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Flow",
  "flowType": "CASE_FLOW",
  "description": "",
  "shapes": [
    {
      "id": "shape-start",
      "type": "START",
      "name": "Start",
      "x": 100, "y": 200,
      "width": 40, "height": 40,
      "config": {}
    },
    {
      "id": "shape-assign-1",
      "type": "ASSIGNMENT",
      "name": "Enter Customer Info",
      "x": 300, "y": 180,
      "width": 160, "height": 80,
      "config": {
        "flowActionRule": "EnterCustomerInfo",
        "routerType": "WORKLIST",
        "routerTarget": "CurrentUser",
        "slaRule": null,
        "instructionText": "",
        "preActivity": null,
        "postActivity": null,
        "allowLocalActions": true,
        "localActions": ["SaveForLater", "Withdraw"],
        "connectorButtons": [
          { "label": "Submit", "connectorName": "Submit", "style": "PRIMARY" },
          { "label": "Reject", "connectorName": "Reject", "style": "DANGER" }
        ]
      }
    },
    {
      "id": "shape-decision-1",
      "type": "DECISION",
      "name": "Approved?",
      "x": 550, "y": 200,
      "width": 80, "height": 80,
      "config": {
        "whenRule": "IsApproved",
        "decisionType": "WHEN_RULE",
        "branches": [
          { "label": "Yes", "connectorName": "Yes", "isDefault": false },
          { "label": "No", "connectorName": "No", "isDefault": true }
        ]
      }
    },
    {
      "id": "shape-utility-1",
      "type": "UTILITY",
      "name": "Send Notification",
      "x": 750, "y": 100,
      "width": 160, "height": 60,
      "config": {
        "activityRule": "SendApprovalNotification",
        "runInBackground": false,
        "continueOnError": false
      }
    },
    {
      "id": "shape-subprocess-1",
      "type": "SUB_PROCESS",
      "name": "Document Verification",
      "x": 750, "y": 300,
      "width": 160, "height": 60,
      "config": {
        "subFlowRule": "DocumentVerificationFlow",
        "parameterMapping": [],
        "waitForCompletion": true
      }
    },
    {
      "id": "shape-fork-1",
      "type": "FORK",
      "name": "Parallel Check",
      "x": 400, "y": 400,
      "width": 40, "height": 40,
      "config": { "forkType": "ALL" }
    },
    {
      "id": "shape-join-1",
      "type": "JOIN",
      "name": "Wait All",
      "x": 700, "y": 400,
      "width": 40, "height": 40,
      "config": { "joinType": "ALL", "matchingForkId": "shape-fork-1" }
    },
    {
      "id": "shape-notify-1",
      "type": "NOTIFY",
      "name": "Email Customer",
      "x": 900, "y": 200,
      "width": 160, "height": 60,
      "config": {
        "correspondenceRule": "CustomerApprovalEmail",
        "recipientType": "PROPERTY",
        "recipientProperty": ".CustomerEmail"
      }
    },
    {
      "id": "shape-wait-1",
      "type": "WAIT",
      "name": "Wait for Document",
      "x": 500, "y": 500,
      "width": 160, "height": 60,
      "config": {
        "waitType": "TIMER",
        "timerDuration": 86400,
        "timerUnit": "SECONDS",
        "ticketName": null,
        "waitCondition": null
      }
    },
    {
      "id": "shape-integrator-1",
      "type": "INTEGRATOR",
      "name": "Call Credit Bureau",
      "x": 500, "y": 600,
      "width": 160, "height": 60,
      "config": {
        "connectorRule": "CreditBureauConnector",
        "requestDataTransform": "MapCreditRequest",
        "responseDataTransform": "MapCreditResponse",
        "timeoutSeconds": 30,
        "retryOnFailure": true,
        "maxRetries": 3
      }
    },
    {
      "id": "shape-end",
      "type": "END",
      "name": "End",
      "x": 1100, "y": 200,
      "width": 40, "height": 40,
      "config": { "endStatus": "Resolved-Completed" }
    }
  ],
  "connectors": [
    {
      "id": "conn-1",
      "fromShapeId": "shape-start",
      "toShapeId": "shape-assign-1",
      "label": "",
      "condition": null,
      "isDefault": true,
      "waypoints": []
    },
    {
      "id": "conn-2",
      "fromShapeId": "shape-assign-1",
      "toShapeId": "shape-decision-1",
      "label": "Submit",
      "condition": null,
      "isDefault": true,
      "waypoints": []
    }
  ],
  "swimlanes": [],
  "parameters": [],
  "pagesAndClasses": [],
  "notes": [],
  "canvasSettings": {
    "gridSize": 20,
    "snapToGrid": true,
    "showGrid": true,
    "zoom": 1.0,
    "panX": 0,
    "panY": 0
  },
  "pxObjClass": "Rule-Obj-Flow"
}
```

#### O4-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Tab chính là Diagram — BPMN Canvas với drag-drop shapes.

**Tab 1: Diagram (BPMN Canvas — giao diện chính)**

*Toolbar (top bar, 48px height):*
- **Shape Palette** (drag-drop source): Start (⬤ green), End (◉ red), Assignment (📋 blue rect), Decision (◇ yellow diamond), Fork (⫿ black bar), Join (⫿ black bar), SubProcess (▣ dashed rect), Utility (⚙️ gray rect), Notify (📧 purple rect), Wait (⏳ orange rect), Integrator (🔌 teal rect), Router (🔀 pink rect)
- **Separator** |
- Undo (Ctrl+Z), Redo (Ctrl+Y)
- **Separator** |
- Zoom In (+), Zoom Out (-), Fit to Screen (⊞), Zoom % dropdown
- **Separator** |
- Auto Layout (magic wand icon), Toggle Grid, Toggle Swimlanes
- **Separator** |
- Validate Flow (✓ checkmark — chạy validation rules)

*Canvas Area (chiếm phần lớn, nền grid dots):*
- Drag shapes từ palette vào canvas
- Click shape → select (blue border), hiển thị resize handles
- Double-click shape → mở config trong Properties Panel
- Drag từ output port (●) của shape → kéo connector line → drop vào input port của shape khác
- Connector line: Bezier curve, có arrow head, click để select → hiển thị label editor
- Multi-select: Ctrl+Click hoặc drag selection box
- Context menu (right-click): Cut, Copy, Paste, Delete, Bring to Front, Send to Back, Properties
- Keyboard: Delete key xóa selected, Ctrl+A select all, Ctrl+C/V copy-paste
- Mini-map (góc dưới phải, 150x100px): overview toàn bộ flow, click để navigate
- Swimlanes (nếu bật): horizontal bands, drag shapes vào swimlane, header hiển thị role name

*Properties Panel (Right Drawer — 380px, slide-in):*
- **Cho START shape:** Chỉ hiển thị Name (read-only "Start")
- **Cho END shape:** `endStatus` (Dropdown: Resolved-Completed, Resolved-Rejected, Resolved-Withdrawn, custom)
- **Cho ASSIGNMENT shape:**
  - Section "General": `name` (Text), `instructionText` (TextArea)
  - Section "Form": `flowActionRule` (RuleReference → FlowActions). Link "Open FlowAction" (new tab)
  - Section "Routing": `routerType` (Dropdown: WORKLIST/WORKBASKET/SKILL_BASED/ROUND_ROBIN/LEAST_BUSY), `routerTarget` (dynamic picker)
  - Section "SLA": `slaRule` (RuleReference → SLA Definitions)
  - Section "Actions": `preActivity` (RuleReference), `postActivity` (RuleReference)
  - Section "Local Actions": `allowLocalActions` (Toggle), `localActions` (Multi-select: SaveForLater, Withdraw, Transfer, AddNote)
  - Section "Connector Buttons": Bảng inline — Label, Connector Name, Style (PRIMARY/SECONDARY/DANGER)
- **Cho DECISION shape:**
  - `decisionType` (Radio: When Rule / Property Comparison / Expression)
  - `whenRule` (RuleReference → When Rules) — cho When Rule type
  - Branches table: Label, Connector Name, Is Default (radio — chỉ 1 default)
  - Nút "+ Add Branch"
- **Cho UTILITY shape:**
  - `activityRule` (RuleReference → Activities)
  - `runInBackground` (Toggle), `continueOnError` (Toggle)
- **Cho SUB_PROCESS shape:**
  - `subFlowRule` (RuleReference → Flows)
  - `waitForCompletion` (Toggle)
  - Parameter mapping table: Flow Param, Value (PropertyPicker)
- **Cho FORK shape:** `forkType` (Radio: ALL — tất cả branches / ANY — bất kỳ branch nào)
- **Cho JOIN shape:** `joinType` (Radio: ALL / ANY), `matchingForkId` (auto-detect)
- **Cho NOTIFY shape:**
  - `correspondenceRule` (RuleReference → Correspondence)
  - `recipientType` (Dropdown: PROPERTY/STATIC/OPERATOR/WORK_GROUP)
  - `recipientProperty` (PropertyPicker — khi PROPERTY)
- **Cho WAIT shape:**
  - `waitType` (Radio: TIMER / TICKET / CONDITION)
  - TIMER: `timerDuration` (Number), `timerUnit` (Dropdown: SECONDS/MINUTES/HOURS/DAYS)
  - TICKET: `ticketName` (RuleReference → Tickets)
  - CONDITION: `waitCondition` (Expression editor)
- **Cho INTEGRATOR shape:**
  - `connectorRule` (RuleReference → Connectors)
  - `requestDataTransform` (RuleReference), `responseDataTransform` (RuleReference)
  - `timeoutSeconds` (Number), `retryOnFailure` (Toggle), `maxRetries` (Number)

**Tab 2: Parameters**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Required, Default Value
- Nút "+ Add Parameter"

**Tab 3: Pages & Classes**
- Bảng: Page Name, Class (RuleReference), Mode (Read Only / Read Write)
- Nút "+ Add Page"

**Tab 4: Test**
- Form nhập parameter values
- Nút "Run Flow" (simulate) — chạy flow với mock data
- Execution trace: highlight shapes đã đi qua (green border animation)
- Log panel (bottom): Step #, Shape Name, Duration, Status (✅/❌), Output

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O4-C: Validation Rules

1. Phải có đúng 1 START shape và ít nhất 1 END shape
2. Mọi shape phải reachable từ START (BFS/DFS check)
3. Mọi path phải dẫn đến END (không dead-end)
4. DECISION phải có ≥ 2 outgoing connectors (branches)
5. DECISION phải có đúng 1 default branch
6. FORK phải có matching JOIN (cùng forkType)
7. Không cho phép cycle vô hạn (trừ khi có WAIT/TIMER trong cycle)
8. ASSIGNMENT phải có ít nhất 1 connector button
9. Connector `fromShapeId` và `toShapeId` phải reference shapes tồn tại
10. Shape IDs phải unique trong flow

---

### O5: Rule-Declare-Pages — Data Page (Production-Ready)

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Data Virtualization
**Pega Equivalent:** `Rule-Declare-Pages` (Records > Data Model > Data Page)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Declare-Pages/{id}`
**React Component:** `<DataPageDesigner />`
**Route:** `/studio/rule/Rule-Declare-Pages/{id}`

#### O5-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-Pages",
  "pageStructure": "PAGE_LIST",
  "objectType": "Data-Customer",
  "description": "",
  "dataSource": {
    "type": "CONNECTOR",
    "ruleName": "GetCustomerListREST",
    "ruleClass": "Data-Customer",
    "parameters": [
      { "name": "Status", "value": ".pyStatusWork", "required": true, "dataType": "TEXT" }
    ],
    "postProcessDataTransform": null,
    "preProcessActivity": null
  },
  "cachePolicy": {
    "scope": "NODE",
    "ttlSeconds": 3600,
    "maxEntries": 10000,
    "reloadOnAccess": true,
    "reloadOnSave": false,
    "evictionPolicy": "LRU"
  },
  "accessMode": "READ_ONLY",
  "refreshStrategy": "RELOAD_IF_OLDER",
  "parameters": [
    { "name": "CustomerType", "dataType": "TEXT", "required": false, "defaultValue": "ALL" }
  ],
  "editDataTransform": null,
  "saveActivity": null,
  "security": {
    "accessWhenRule": null,
    "requireAuthentication": true
  },
  "monitoring": {
    "trackLoadTime": true,
    "alertOnSlowLoad": true,
    "slowLoadThresholdMs": 5000
  },
  "pxObjClass": "Rule-Declare-Pages"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `pageStructure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | — | `pyPageStructure` | Single page hoặc list |
| 2 | `objectType` | String | Có | — | `pyObjectType` | Class (Data-/Code-) |
| 3 | `description` | String | Không | `""` | `pyDescription` | Mô tả |
| 4 | `dataSource.type` | ENUM(`CONNECTOR`, `DATA_TRANSFORM`, `ACTIVITY`, `REPORT_DEFINITION`, `LOOKUP`) | Có | — | `pySourceType` | Loại nguồn |
| 5 | `dataSource.ruleName` | String | Có | — | `pySourceName` | Tên rule nguồn |
| 6 | `dataSource.ruleClass` | String | Không | — | `pySourceClass` | Class của rule nguồn |
| 7 | `dataSource.parameters` | Array | Không | `[]` | — | Tham số truyền vào nguồn |
| 8 | `dataSource.postProcessDataTransform` | String | Không | `null` | — | Data Transform sau khi load |
| 9 | `dataSource.preProcessActivity` | String | Không | `null` | — | Activity trước khi load |
| 10 | `cachePolicy.scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`, `CLUSTER`) | Có | `NODE` | `pyCacheScope` | Phạm vi cache |
| 11 | `cachePolicy.ttlSeconds` | Integer | Không | `3600` | `pyTTL` | TTL (0 = no cache) |
| 12 | `cachePolicy.maxEntries` | Integer | Không | `10000` | — | Max entries trong cache |
| 13 | `cachePolicy.reloadOnAccess` | Boolean | Có | `true` | — | Reload khi truy cập sau TTL |
| 14 | `cachePolicy.reloadOnSave` | Boolean | Có | `false` | — | Reload khi case save |
| 15 | `cachePolicy.evictionPolicy` | ENUM(`LRU`, `LFU`, `FIFO`) | Không | `LRU` | — | Chính sách eviction |
| 16 | `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | `READ_ONLY` | `pyAccessMode` | Chế độ truy cập |
| 17 | `refreshStrategy` | ENUM(`RELOAD_IF_OLDER`, `RELOAD_ONCE`, `NO_CACHE`) | Có | `RELOAD_IF_OLDER` | — | Chiến lược refresh |
| 18 | `parameters` | Array | Không | `[]` | — | Tham số đầu vào Data Page |
| 19 | `editDataTransform` | String | Không | `null` | — | DT khi save (EDITABLE) |
| 20 | `saveActivity` | String | Không | `null` | — | Activity khi save |
| 21 | `security.accessWhenRule` | String | Không | `null` | — | When rule kiểm tra quyền |
| 22 | `security.requireAuthentication` | Boolean | Có | `true` | — | Yêu cầu đăng nhập |
| 23 | `monitoring.trackLoadTime` | Boolean | Có | `true` | — | Theo dõi thời gian load |
| 24 | `monitoring.alertOnSlowLoad` | Boolean | Có | `true` | — | Cảnh báo load chậm |
| 25 | `monitoring.slowLoadThresholdMs` | Integer | Không | `5000` | — | Ngưỡng cảnh báo (ms) |

#### O5-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs.

**Tab 1: Definition**
- Section "Page Structure":
  - `pageStructure` (Radio với icon: 📄 Page / 📋 Page List)
  - `objectType` (ClassPicker — filter: Data-, Code- classes)
  - `description` (TextArea)
- Section "Data Source":
  - `dataSource.type` (Dropdown với icon: 🔌 Connector, 🔄 Data Transform, ⚙️ Activity, 📊 Report, 🔍 Lookup)
  - `dataSource.ruleName` (RuleReference picker — filter theo type đã chọn)
  - `dataSource.ruleClass` (ClassPicker — auto-fill từ rule)
  - Link "Open Source Rule" (new tab)
- Section "Source Parameters":
  - Bảng inline editable: Name, Value (PropertyPicker hoặc Text), Required (Toggle), Data Type
  - Nút "+ Add Parameter"
- Section "Processing":
  - `dataSource.preProcessActivity` (RuleReference → Activities)
  - `dataSource.postProcessDataTransform` (RuleReference → Data Transforms)
- Section "Edit Mode":
  - `accessMode` (Radio: 🔒 Read Only / ✏️ Editable)
  - Khi Editable: `editDataTransform` (RuleReference), `saveActivity` (RuleReference)

**Tab 2: Parameters**
- Bảng: Name, Data Type (Dropdown), Required (Toggle), Default Value (Text)
- Nút "+ Add Parameter"
- Info box: "Parameters cho phép truyền giá trị khi load Data Page. VD: D_CustomerList.pxResults sẽ filter theo CustomerType parameter"

**Tab 3: Load Management**
- Section "Cache Scope":
  - `cachePolicy.scope` (Dropdown với tooltip mỗi option):
    - THREAD: "Cache trong thread hiện tại — mất khi thread kết thúc"
    - REQUESTOR: "Cache trong session user — mất khi logout"
    - NODE: "Cache trên JVM node — chia sẻ giữa users trên cùng node"
    - CLUSTER: "Cache phân tán — chia sẻ giữa tất cả nodes"
- Section "TTL & Refresh":
  - `cachePolicy.ttlSeconds` (Number input + slider, label: "Time to Live")
  - Quick buttons: "1 min", "5 min", "1 hour", "1 day", "No cache"
  - `refreshStrategy` (Radio: Reload If Older / Reload Once / No Cache)
  - `cachePolicy.reloadOnAccess` (Toggle), `cachePolicy.reloadOnSave` (Toggle)
- Section "Capacity":
  - `cachePolicy.maxEntries` (Number), `cachePolicy.evictionPolicy` (Dropdown: LRU/LFU/FIFO)
- Section "Monitoring":
  - `monitoring.trackLoadTime` (Toggle), `monitoring.alertOnSlowLoad` (Toggle)
  - `monitoring.slowLoadThresholdMs` (Number, label: "Slow Load Threshold (ms)")
- Visual diagram bên phải: Cache lifecycle flow (Load → Cache → TTL Expire → Reload)

**Tab 4: Security**
- `security.requireAuthentication` (Toggle)
- `security.accessWhenRule` (RuleReference → When Rules)
- Info: "Nếu When Rule trả về false, Data Page trả về empty result"

**Tab 5: Test**
- Form nhập parameter values (dynamic theo parameters đã định nghĩa)
- Nút "Load Data" (primary)
- Result panel:
  - JSON viewer (collapsible tree) hiển thị response
  - Metadata bar: Load Time (ms), Cache Status (HIT/MISS), Record Count, Source Type
  - Nút "Refresh" (force reload), "Clear Cache"
- Error panel (nếu lỗi): Error message, Stack trace (collapsible)

**Tab 6: History** — Shared component

#### O5-C: Validation Rules

1. `objectType` phải là class tồn tại, thuộc nhóm Data- hoặc Code-
2. `dataSource.ruleName` phải tồn tại và match với `dataSource.type`
3. `cachePolicy.ttlSeconds` ≥ 0
4. `editDataTransform` bắt buộc khi `accessMode` = EDITABLE
5. `cachePolicy.maxEntries` > 0 khi scope ≠ THREAD
6. Parameters name phải unique

---

### O6: Rule-Declare-DecisionTable — Bảng Quyết Định (Production-Ready)

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Pega Equivalent:** `Rule-Declare-DecisionTable` (Records > Decision > Decision Table)
**React Component:** `<DecisionTableDesigner />`
**Route:** `/studio/rule/Rule-Declare-DecisionTable/{id}`

#### O6-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-DecisionTable",
  "description": "",
  "evaluationStrategy": "FIRST_HIT",
  "conditionColumns": [
    {
      "id": "cond-1",
      "property": ".CustomerAge",
      "operator": "BETWEEN",
      "label": "Tuổi KH",
      "dataType": "INTEGER",
      "allowedOperators": ["EQUALS", "GREATER_THAN", "LESS_THAN", "BETWEEN"]
    }
  ],
  "resultColumns": [
    {
      "id": "result-1",
      "property": ".RiskLevel",
      "dataType": "TEXT",
      "label": "Mức Rủi Ro",
      "defaultValue": "MEDIUM",
      "allowedValues": ["LOW", "MEDIUM", "HIGH", "VERY_HIGH"]
    }
  ],
  "rows": [
    {
      "id": "row-1",
      "order": 1,
      "conditions": { "cond-1": { "value1": "18", "value2": "30" } },
      "results": { "result-1": "LOW" },
      "weight": null,
      "enabled": true,
      "comment": "Khách hàng trẻ"
    }
  ],
  "otherwiseRow": {
    "results": { "result-1": "MEDIUM" },
    "comment": "Mặc định"
  },
  "allowMultipleResults": false,
  "returnType": "SINGLE_VALUE",
  "parameters": [],
  "pxObjClass": "Rule-Declare-DecisionTable"
}
```

#### O6-B: Designer Screen — Tab-by-Tab Layout

> **Decision Table Designer — Tab Table (Bảng quyết định chính):**

![Decision Table - Table tab hiển thị bảng quyết định dạng spreadsheet với conditions và actions](../../../screenshots/decision-table-table-tab.png)

*Hình: Tab Table của Decision Table "VerifyActionCompletion" — Giao diện chính dạng spreadsheet. Phần trái hiển thị Conditions gồm 3 cột: Recommendation, Audit Completion Date (<=), Risk Assessment. Phần phải hiển thị Actions với cột Return. Các hàng dữ liệu: if (Complete, 20231231, Low → Verified), else if (Complete, 20231231, High → Review), else if (Partial, 20231231, Medium → Follow-up), otherwise (→ Incomplete). Toolbar phía trên có các nút: Insert Row Before/After, Delete Row, Insert Column Before/After, Delete Column, Insert OR Before/After, Delete OR, Set Property Values, Select values, Show conflicts, Show completeness, Export, Import.*

> **Decision Table Designer — Tab Results (Cấu hình kết quả trả về):**

![Decision Table - Results tab hiển thị delegation options và cấu hình results](../../../screenshots/decision-table-results-tab.png)

*Hình: Tab Results — Phần "Delegation options" gồm các checkbox: Evaluate all rows (unchecked), Allowed to update row layout (checked), Allowed to update column layout (checked), Allowed to change property sets (checked), Allowed to build expressions (checked), Allowed to return values (checked). Phần "Results" có trường "Results defined by property" (textbox), section "Additional Allowed Results" (collapsed) và "Preset Properties" (collapsed).*

> **Decision Table Designer — Tab Parameters (Tham số đầu vào):**

![Decision Table - Parameters tab hiển thị bảng tham số](../../../screenshots/decision-table-parameters-tab.png)

*Hình: Tab Parameters — Bảng tham số với 3 cột: Name, Description, Data type (dropdown hỗ trợ: Text, Integer, Double, Decimal, Date, DateTime, TimeofDay, TrueFalse, Page Name). Có nút "+" để thêm hàng mới. Hiện tại có 1 hàng trống với Data type mặc định là "Text".*

> **Decision Table Designer — Tab Pages & Classes (Ánh xạ trang và lớp dữ liệu):**

![Decision Table - Pages & Classes tab hiển thị ánh xạ page name và class](../../../screenshots/decision-table-pages-classes-tab.png)

*Hình: Tab Pages & Classes — Bảng 2 cột: Page name và Class. Mỗi hàng cho phép nhập tên Page và chọn Class tương ứng (có nút browse). Có nút "+" để thêm hàng mới. Hiện tại có 1 hàng trống.*

> **Decision Table Designer — Tab Test cases (Kiểm thử bảng quyết định):**

![Decision Table - Test cases tab hiển thị danh sách test case](../../../screenshots/decision-table-test-cases-tab.png)

*Hình: Tab Test cases — Toolbar gồm: "Run selected", "Add new", "Refresh", "Export to Excel". Bảng test cases có các cột: checkbox chọn, Name, Created by, Last run, Disabled, Run/Expected time, Result. Tất cả cột đều hỗ trợ sort và filter. Hiện tại hiển thị "No items".*

> **Decision Table Designer — Tab Specifications (Đặc tả nghiệp vụ):**

![Decision Table - Specifications tab hiển thị danh sách specifications](../../../screenshots/decision-table-specifications-tab.png)

*Hình: Tab Specifications — Bảng 3 cột: Name (bắt buộc, đánh dấu *), Case type (hỗ trợ sort), Short description. Hiện tại hiển thị "No items".*

> **Decision Table Designer — Tab History (Lịch sử thay đổi):**

![Decision Table - History tab hiển thị documentation và lịch sử](../../../screenshots/decision-table-history-tab.png)

*Hình: Tab History — Phần "Documentation" gồm: Description ("Verify that all planned corrective and preventive actions have been completed satisfactorily."), Usage (trống). Phần "Custom fields" có bảng Name/Value/Type (No items). Phần "History details" hiển thị bảng: Last added by (duc.nguyen.10@fecredit.com.vn, Duc Nguyen, March 5 2026), Last updated by (cùng thông tin), Last moved by (trống). Có nút "View full history".*

**Tab 1: Table (giao diện chính — Spreadsheet Editor)**

*Toolbar:*
- `evaluationStrategy` (Dropdown: 🎯 First Hit / 📋 All Hits / ⚖️ Weighted)
- Separator |
- "+ Add Condition Column", "+ Add Result Column", "+ Add Row", "Add Otherwise Row"
- Separator |
- "Import from Excel" (upload .xlsx), "Export to Excel"
- Separator |
- Toggle "Show disabled rows", Toggle "Show comments"

*Spreadsheet Area:*
- **Header row (sticky):**
  - Condition columns (nền `#E3F2FD` xanh nhạt): Property (PropertyPicker), Operator (Dropdown)
  - Result columns (nền `#FFF9C4` vàng nhạt): Property (PropertyPicker), Data Type
  - Weight column (chỉ hiện khi WEIGHTED, nền `#F3E5F5` tím nhạt)
  - Enabled column (checkbox)
  - Comment column (text, collapsible)
- **Data rows:**
  - Inline editable cells — click để edit
  - Condition cells: Dynamic input theo operator (Text/Number/Date/Dropdown)
  - BETWEEN operator: 2 inputs (from, to) trong 1 cell
  - IN operator: Multi-value input (comma-separated hoặc chips)
  - Result cells: Dynamic input theo dataType
  - Weight cells: Decimal input (0.0 - 1.0)
  - Enabled: Checkbox (disabled rows hiển thị strikethrough + nền xám)
  - Row number column (auto)
  - Row context menu (right-click): Insert Above, Insert Below, Duplicate, Delete, Enable/Disable, Move Up, Move Down
- **Otherwise row (nền `#EEEEEE` xám):**
  - Chỉ có result cells (condition cells hiển thị "Otherwise" merged)
- Hỗ trợ: Copy-paste từ Excel, Ctrl+C/V, multi-cell select, drag-fill
- Column resize (drag header border)
- Sort: click header → sort rows theo column
- Drag-drop reorder rows

**Tab 2: Results**
- `returnType` (Radio: Single Value / Page / Page List)
- `allowMultipleResults` (Toggle — chỉ cho ALL_HITS)
- Bảng result columns chi tiết: Property, Data Type, Default Value, Allowed Values (comma-separated), Label

**Tab 3: Test**
- Form nhập giá trị cho mỗi condition column (dynamic controls)
- Nút "Evaluate" (primary)
- Result panel:
  - Matched row(s) highlighted trong bảng (green border)
  - Result values hiển thị lớn, rõ ràng
  - Evaluation trace: "Row 3 matched: Age BETWEEN 18-30 → RiskLevel = LOW"
- Nút "Test All Rows" — chạy test cho mỗi row, hiển thị coverage

**Tab 4: Parameters**
- Bảng: Name, Data Type, Required, Default Value

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O6-C: Validation Rules

1. Phải có ≥ 1 condition column và ≥ 1 result column
2. Phải có ≥ 1 row (hoặc otherwise row)
3. BETWEEN operator: value1 < value2
4. WEIGHTED: mỗi row phải có weight > 0
5. Property references phải tồn tại trong class context
6. Result values phải compatible với result column dataType
7. Allowed values (nếu set): result values phải nằm trong allowed values

---

### O7: Rule-Obj-Activity — Activity (Production-Ready)

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Logic
**Pega Equivalent:** `Rule-Obj-Activity` (Records > Process > Activity)
**React Component:** `<ActivityDesigner />`
**Route:** `/studio/rule/Rule-Obj-Activity/{id}`

#### O7-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Activity",
  "description": "",
  "steps": [
    {
      "stepNumber": 1,
      "label": "Load customer data",
      "method": "Obj-Open-By-Handle",
      "methodPage": "CustomerPage",
      "parameters": {
        "pxObjClass": "Data-Customer",
        "pyHandle": "DATA-CUSTOMER .CustomerID"
      },
      "whenCondition": null,
      "loopType": "NONE",
      "loopPage": null,
      "loopCount": null,
      "loopCondition": null,
      "loopMaxIterations": 1000,
      "continueOnError": false,
      "label": "Load Customer"
    },
    {
      "stepNumber": 2,
      "label": "Set status",
      "method": "Property-Set",
      "methodPage": "",
      "parameters": {
        "propertyName": ".pyStatusWork",
        "propertyValue": "Open"
      },
      "whenCondition": ".CustomerType == \"VIP\"",
      "loopType": "PAGE_LIST",
      "loopPage": ".Addresses",
      "loopCount": null,
      "loopCondition": null,
      "loopMaxIterations": 100,
      "continueOnError": true,
      "label": "Update addresses"
    }
  ],
  "parameters": [
    { "name": "CustomerID", "direction": "IN", "dataType": "TEXT", "required": true, "defaultValue": null }
  ],
  "pagesAndClasses": [
    { "pageName": "CustomerPage", "className": "Data-Customer", "mode": "READ_WRITE" }
  ],
  "methodCatalog": "STANDARD",
  "pxObjClass": "Rule-Obj-Activity"
}
```

#### O7-B: Designer Screen — Tab-by-Tab Layout

**Tab 1: Steps (giao diện chính — Step Table Editor)**

*Layout: Bảng lớn chiếm toàn bộ, expandable rows*

- **Bảng Steps (DataGrid):**
  - Cột 1: **#** (step number, auto-increment, 40px)
  - Cột 2: **Label** (Text input, 150px)
  - Cột 3: **Method** (Dropdown autocomplete, 200px) — danh sách ~60 bu
ilt-in methods
  - Cột 4: **Method Page** (Text input, 150px) — page context
  - Cột 5: **When** (Expression input, 200px) — điều kiện thực thi
  - Cột 6: **Loop** (Dropdown: None / Page List / Page Group / Count / Condition, 120px)
  - Cột 7: **Continue on Error** (Checkbox, 40px)
- **Expand row (click ▶):** Hiển thị panel chi tiết:
  - Parameters table: Name, Value (dynamic input theo method)
  - Loop config: Loop Page, Max Iterations, Loop Condition
  - Error handling: Continue on Error toggle, Error handler activity
- **Toolbar:**
  - "+ Add Step" (append), "Insert Step Above", "Insert Step Below"
  - "Delete Step", "Move Up", "Move Down"
  - "Copy Step", "Paste Step"
- **Method Picker Dialog:** Khi click Method cell → modal với:
  - Search bar, Category filter (Property, Object, Flow, Connect, Utility, Custom)
  - Method list: Name, Description, Parameters preview
  - "Select" button

**Tab 2: Pages & Classes**
- Bảng: Page Name, Class Name, Mode (READ_ONLY / READ_WRITE / WRITE_ONLY)
- "+ Add Page" button
- Class picker (autocomplete từ Rule-Obj-Class)

**Tab 3: Parameters**
- Bảng: Name, Direction (IN / OUT / IN_OUT), Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 4: Security**
- Privilege (RuleReference picker)
- Access When (RuleReference picker)
- "Run as requestor" toggle

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O7-C: Validation Rules

1. Phải có ≥ 1 step
2. Mỗi step phải có method (không được để trống)
3. Method phải tồn tại trong method catalog
4. Loop Page phải tồn tại trong Pages & Classes nếu loopType = PAGE_LIST hoặc PAGE_GROUP
5. Parameters phải khớp với method signature
6. Step numbers phải liên tục (1, 2, 3...)
7. Pages & Classes: pageName phải unique, className phải tồn tại


---

### O8: Rule-Obj-DataTransform — Data Transform (Production-Ready)

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Model
**Pega Equivalent:** `Rule-Obj-DataTransform` (Records > Data Model > Data Transform)
**React Component:** `<DataTransformDesigner />`
**Route:** `/studio/rule/Rule-Obj-DataTransform/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Data Transform Designer — Definition Tab:**

![Data Transform Designer — Definition tab hiển thị bảng Actions với columns: Action (Set/Update Page/Remove/Apply Data Transform), Target, Relation, Source. Có row numbering, Collapse All/Expand All, checkbox Call superclass data transform](../../../screenshots/data-transform-definition-tab.png)

*Hình: Data Transform Designer — Definition tab (AllowedStartingFields trên AuditManagement). Hiển thị bảng Actions với các cột: Action (dropdown: Set, Remove, Update Page, Apply Data Transform, Sort, Comment, When, Otherwise When, Otherwise, Append to, Append and Map to, For Each Page In, Exit For Each, Exit Data Transform), Target (property path), Relation (equal to), Source (value/expression). Row numbering hỗ trợ nesting (1, 1.1, 2...). Có nút Add a row, Collapse All, Expand All. Checkbox "Call superclass data transform" ở cuối.*

> **Data Transform Designer — Parameters Tab:**

![Data Transform Designer — Parameters tab hiển thị bảng Parameters với columns: Name, Description, Data type, Required, In/Out, Default value, Smartprompt type, Validate as](../../../screenshots/data-transform-parameters-tab.png)

*Hình: Data Transform Designer — Parameters tab. Bảng Parameters với các cột: Name, Description, Data type, Required, In/Out, Default value, Smartprompt type, Validate as. Có nút Add item (+). Parameters cho phép truyền giá trị vào Data Transform khi gọi từ bên ngoài.*

> **Data Transform Designer — Pages & Classes Tab:**

![Data Transform Designer — Pages & Classes tab hiển thị bảng với columns: Page name, Class](../../../screenshots/data-transform-pages-classes-tab.png)

*Hình: Data Transform Designer — Pages & Classes tab. Bảng khai báo các Page và Class được sử dụng trong Data Transform. Columns: Page name (text input), Class (class picker). Có nút Add item (+).*

> **Data Transform Designer — Test Cases Tab:**

![Data Transform Designer — Test cases tab hiển thị bảng test cases với columns: Name, Created by, Last run, Disabled, Run/Expected time, Result. Có nút Run selected, Add new, Refresh, Export to Excel](../../../screenshots/data-transform-test-cases-tab.png)

*Hình: Data Transform Designer — Test cases tab. Bảng test cases với các cột: checkbox, Name, Created by, Last run, Disabled, Run/Expected time, Result. Toolbar: Run selected, Add new, Refresh, Export to Excel. Cho phép tạo và chạy unit test cho Data Transform.*

> **Data Transform Designer — Specifications Tab:**

![Data Transform Designer — Specifications tab hiển thị bảng với columns: Name, Case type, Short description](../../../screenshots/data-transform-specifications-tab.png)

*Hình: Data Transform Designer — Specifications tab. Bảng liên kết Specification với Data Transform: Name (required), Case type, Short description. Dùng để truy vết yêu cầu nghiệp vụ.*

> **Data Transform Designer — History Tab:**

![Data Transform Designer — History tab hiển thị Documentation (Description, Usage), Custom fields table, History details (Last added by, Last updated by, Last moved by)](../../../screenshots/data-transform-history-tab.png)

*Hình: Data Transform Designer — History tab. Hiển thị: Documentation (Description: "Placeholder to add case creation fields", Usage: "Used in Create Case API V2"), Custom fields table (Name/Value/Type), History details (Last added by, Last updated by, Last moved by với Operator ID, Operator name, Date, System ID).*

#### O8-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-DataTransform",
  "description": "",
  "purpose": "TRANSFORM",
  "targetPage": "",
  "sourcePage": "",
  "actions": [
    {
      "id": "act-1",
      "order": 1,
      "actionType": "SET",
      "target": ".FirstName",
      "source": ".SourcePage.FirstName",
      "relation": "EQUAL",
      "whenCondition": null,
      "isDisabled": false,
      "comment": "",
      "nestedActions": []
    },
    {
      "id": "act-2",
      "order": 2,
      "actionType": "APPEND_TO",
      "target": ".Addresses",
      "source": null,
      "relation": null,
      "whenCondition": null,
      "isDisabled": false,
      "comment": "",
      "nestedActions": [
        {
          "id": "act-2-1",
          "order": 1,
          "actionType": "SET",
          "target": ".Street",
          "source": "\"123 Main St\"",
          "relation": "EQUAL",
          "whenCondition": null,
          "isDisabled": false,
          "comment": ""
        }
      ]
    }
  ],
  "actionTypes": [
    "SET", "APPEND_TO", "APPEND_AND_MAP", "UPDATE_ALL",
    "REMOVE_FROM", "REMOVE_ALL_FROM", "APPLY_DATA_TRANSFORM",
    "FOR_EACH_PAGE_IN", "FOR_EACH_PAGE_IN_GROUP",
    "IF", "ELSE_IF", "ELSE", "END_IF",
    "WHILE", "END_WHILE",
    "EXIT", "COMMENT"
  ],
  "parameters": [
    {
      "name": "Purpose",
      "direction": "IN",
      "dataType": "TEXT",
      "required": false,
      "defaultValue": null
    }
  ],
  "pagesAndClasses": [
    {
      "pageName": "SourcePage",
      "className": "Data-Customer",
      "mode": "READ_ONLY"
    }
  ],
  "callSuperclass": false,
  "isTestable": true,
  "pxObjClass": "Rule-Obj-DataTransform"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `purpose` | ENUM(`TRANSFORM`, `INITIALIZE`, `COPY`, `MAP`) | Có | `TRANSFORM` | `pyPurpose` | Mục đích sử dụng |
| 2 | `targetPage` | String | Không | `""` | `pyTargetPage` | Page đích (mặc định = primary page) |
| 3 | `sourcePage` | String | Không | `""` | `pySourcePage` | Page nguồn |
| 4 | `actions` | Array\<Action\> | Có | `[]` | — | Danh sách hành động |
| 5 | `actions[].actionType` | ENUM (16 loại) | Có | — | `pyActionType` | Loại hành động |
| 6 | `actions[].target` | String | Có* | — | `pyTarget` | Property/Page đích |
| 7 | `actions[].source` | String | Không | — | `pySource` | Giá trị/biểu thức nguồn |
| 8 | `actions[].relation` | ENUM(`EQUAL`, `ADD`, `SUBTRACT`, `MULTIPLY`) | Không | `EQUAL` | `pyRelation` | Phép toán |
| 9 | `actions[].whenCondition` | String | Không | `null` | `pyWhenCondition` | Điều kiện thực thi |
| 10 | `actions[].isDisabled` | Boolean | Có | `false` | `pyIsDisabled` | Tắt hành động |
| 11 | `actions[].nestedActions` | Array\<Action\> | Không | `[]` | — | Hành động con (cho APPEND_TO, IF, FOR_EACH) |
| 12 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |
| 13 | `pagesAndClasses` | Array\<PageDef\> | Không | `[]` | — | Khai báo pages |
| 14 | `callSuperclass` | Boolean | Có | `false` | `pyCallSuperclass` | Gọi DT cha trước |
| 15 | `isTestable` | Boolean | Có | `true` | — | Cho phép test inline |


#### O8-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là bảng hành động dạng tree (nested actions).

**Tab 1: Definition (giao diện chính — Action Tree Editor)**

*Toolbar:*
- `purpose` (Dropdown: 🔄 Transform / 🆕 Initialize / 📋 Copy / 🗺️ Map)
- Separator |
- `callSuperclass` (Toggle: "Call superclass Data Transform first")
- Separator |
- "+ Add Action", "Add IF Block", "Add FOR EACH Block", "Add Comment"
- Separator |
- "Expand All", "Collapse All"

*Action Tree Area:*
- **Cấu trúc tree (indented, collapsible):**
  - Mỗi action = 1 row, nested actions indent thêm 24px
  - Cột 1: **Drag handle** (⠿, 20px) — kéo thả reorder
  - Cột 2: **Action Type** icon + label (SET ➡️, APPEND_TO 📥, IF ❓, FOR_EACH 🔁, COMMENT 💬)
  - Cột 3: **Target** (PropertyPicker — autocomplete từ class context)
  - Cột 4: **Relation** (Dropdown: = / + / - / ×, chỉ hiện cho SET)
  - Cột 5: **Source** (Expression input — hỗ trợ property path, literal, expression)
  - Cột 6: **When** (Expression input — điều kiện, optional)
  - Cột 7: **Enabled** (Checkbox — disabled rows hiển thị strikethrough)
  - Cột 8: **Actions** (context menu: Insert Above, Insert Below, Indent, Outdent, Delete, Duplicate)
- **IF/ELSE Block rendering:**
  - IF row: nền `#FFF3E0` cam nhạt, hiển thị condition expression
  - ELSE IF row: nền `#FFF3E0`, thụt lề ngang hàng IF
  - ELSE row: nền `#FFF3E0`, không có condition
  - END IF: dòng mỏng nền `#FFF3E0` (auto-generated)
  - Nested actions bên trong IF/ELSE indent thêm 24px
- **FOR EACH Block rendering:**
  - FOR EACH row: nền `#E8F5E9` xanh lá nhạt
  - Hiển thị: "For each page in {PageList}" hoặc "For each key in {PageGroup}"
  - Nested actions indent thêm 24px
  - END FOR EACH: dòng mỏng (auto-generated)
- **APPEND_TO / APPEND_AND_MAP:**
  - Nested actions = các SET cho properties của page mới
  - Visual: nền `#E3F2FD` xanh nhạt cho block
- Hỗ trợ: Drag-drop reorder (cả trong và ngoài blocks), multi-select, copy-paste actions

**Tab 2: Pages & Classes**
- Bảng: Page Name, Class Name, Mode (READ_ONLY / READ_WRITE / WRITE_ONLY)
- "+ Add Page" button
- Class picker (autocomplete từ Rule-Obj-Class)

**Tab 3: Parameters**
- Bảng: Name, Direction (IN / OUT / IN_OUT), Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 4: Test**
- Form nhập giá trị cho target page properties (dynamic controls)
- Source page data (JSON editor hoặc form)
- Nút "Execute" (primary)
- Result panel: hiển thị target page sau transform (JSON tree view + diff)
- Execution trace: từng action đã thực thi, giá trị trước/sau

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O8-C: Validation Rules

1. Phải có ≥ 1 action (trừ khi callSuperclass = true)
2. Mỗi SET action phải có target và source
3. APPEND_TO target phải là Page List hoặc Page Group property
4. IF block phải có condition expression hợp lệ
5. FOR EACH phải tham chiếu Page List hoặc Page Group tồn tại
6. Nested actions phải nằm trong block cha hợp lệ (IF, FOR EACH, APPEND_TO)
7. Property references phải tồn tại trong class context hoặc Pages & Classes
8. IF/END IF, FOR EACH/END FOR EACH phải đúng cặp (balanced)
9. Source expressions phải hợp lệ (property path, literal, hoặc function call)

---

### O9: Rule-Declare-DecisionTree — Decision Tree (Production-Ready)

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision
**Pega Equivalent:** `Rule-Declare-DecisionTree` (Records > Decision > Decision Tree)
**React Component:** `<DecisionTreeDesigner />`
**Route:** `/studio/rule/Rule-Declare-DecisionTree/{id}`

#### O9-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-DecisionTree",
  "description": "",
  "evaluationMode": "FIRST_MATCH",
  "rootNode": {
    "id": "node-root",
    "nodeType": "BRANCH",
    "property": ".CustomerSegment",
    "label": "Customer Segment",
    "branches": [
      {
        "id": "branch-1",
        "operator": "EQUALS",
        "value": "VIP",
        "label": "VIP Customer",
        "childNode": {
          "id": "node-1-1",
          "nodeType": "BRANCH",
          "property": ".LoanAmount",
          "label": "Loan Amount",
          "branches": [
            {
              "id": "branch-1-1-1",
              "operator": "GREATER_THAN",
              "value": "1000000",
              "label": "> 1M",
              "childNode": {
                "id": "node-result-1",
                "nodeType": "RESULT",
                "resultValue": "APPROVED_AUTO",
                "resultProperty": ".Decision",
                "branches": []
              }
            }
          ],
          "otherwiseBranch": {
            "id": "branch-1-otherwise",
            "childNode": {
              "id": "node-result-2",
              "nodeType": "RESULT",
              "resultValue": "REVIEW",
              "resultProperty": ".Decision",
              "branches": []
            }
          }
        }
      }
    ],
    "otherwiseBranch": {
      "id": "branch-root-otherwise",
      "childNode": {
        "id": "node-result-default",
        "nodeType": "RESULT",
        "resultValue": "REJECTED",
        "resultProperty": ".Decision",
        "branches": []
      }
    }
  },
  "resultProperty": ".Decision",
  "resultType": "TEXT",
  "allowedResults": ["APPROVED_AUTO", "APPROVED_MANUAL", "REVIEW", "REJECTED"],
  "parameters": [],
  "pxObjClass": "Rule-Declare-DecisionTree"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `evaluationMode` | ENUM(`FIRST_MATCH`, `ALL_MATCHES`) | Có | `FIRST_MATCH` | `pyEvaluationMode` | Dừng ở kết quả đầu tiên hay lấy tất cả |
| 2 | `rootNode` | TreeNode | Có | — | — | Nút gốc của cây quyết định |
| 3 | `rootNode.nodeType` | ENUM(`BRANCH`, `RESULT`) | Có | — | — | Loại nút |
| 4 | `rootNode.property` | String | Có* | — | `pyProperty` | Property để đánh giá (chỉ BRANCH) |
| 5 | `rootNode.branches` | Array\<Branch\> | Có* | — | — | Các nhánh con (chỉ BRANCH) |
| 6 | `branches[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `IS_TRUE`, `IS_FALSE`, `IS_BLANK`, `IS_NOT_BLANK`, `STARTS_WITH`, `CONTAINS`) | Có | — | `pyOperator` | Toán tử so sánh |
| 7 | `branches[].value` | String | Có* | — | `pyValue` | Giá trị so sánh |
| 8 | `branches[].childNode` | TreeNode | Có | — | — | Nút con (BRANCH hoặc RESULT) |
| 9 | `otherwiseBranch` | Branch | Không | `null` | — | Nhánh mặc định (Otherwise) |
| 10 | `resultProperty` | String | Có | — | `pyResultProperty` | Property nhận kết quả |
| 11 | `resultType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`) | Có | `TEXT` | `pyResultType` | Kiểu dữ liệu kết quả |
| 12 | `allowedResults` | Array\<String\> | Không | `[]` | — | Danh sách giá trị kết quả hợp lệ |
| 13 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |

#### O9-B: Designer Screen — Tab-by-Tab Layout

> **Decision Tree — Danh sách instances:**

![Decision Tree - Instance list hiển thị danh sách các Decision Tree rules trong hệ thống](../../../screenshots/decision-tree-instance-list.png)

*Hình: Danh sách instances của Decision Tree trong Dev Studio. Bảng hiển thị các cột: Name (tên rule), Applies To (class áp dụng), Availability (trạng thái), Description, RuleSet. Các instances bao gồm: pySetPropertyDialogHeader (Data-MO-DDF), pySetPropertyDialogHeader (Data-MO-DDF-Source), pySetPropertyDialogHeader (Data-MO-DDF-Destination), v.v.*

**Tổng quan:** 6 tabs trong Pega: Decision, Configuration, Parameters, Pages & Classes, Test cases, History. Giao diện chính là visual tree editor dạng nested if-then-else.

**Tab 1: Decision (giao diện chính — Visual Tree Editor)**

> **Decision Tree Designer — Tab Decision (Cây quyết định):**

![Decision Tree - Tab Decision hiển thị cây quyết định dạng nested if-then-else với các nhánh điều kiện](../../../screenshots/decision-tree-decision-tab.png)

*Hình: Tab Decision của Decision Tree "pySetPropertyDialogHeader" (class Data-MO-DDF). Giao diện hiển thị cây quyết định dạng nested if-then-else. Toolbar có nút Add Row, Show Conflicts, Show Completeness. Nhánh chính: if Top.pyToolBarSettings.pySave = true → continue, bên trong có các nhánh con kiểm tra Object Class (Data-MO-DDF-Source → "Edit: Source configurations", Data-MO-DDF-DecisionStrategy → "Edit: Decision strategy configurations", Data-MO-DDF-Destination → "Edit: Destination configurations", v.v.). Nhánh else: if pySave != true → continue với các nhánh trả về tên ngắn ("Source", "Decision strategy", "Destination", "Compose", "Merge", "Convert", "Data transform", "Filter", "Event strategy", "Static data", "Text analyzer"). Cuối cùng có otherwise → return "Properties".*

*Toolbar:*
- `evaluationMode` (Dropdown: 🎯 First Match / 📋 All Matches)
- Separator |
- `resultProperty` (PropertyPicker), `resultType` (Dropdown)
- Separator |
- "Expand All", "Collapse All", "Auto Layout"
- Separator |
- "Zoom In", "Zoom Out", "Fit to Screen"

*Tree Canvas:*
- **Hiển thị dạng cây ngang (horizontal tree) hoặc dọc (vertical tree):**
  - Toggle: "Horizontal" / "Vertical" layout
- **Branch Node (hình chữ nhật bo góc, nền trắng, viền `#1976D2`):**
  - Header: Property name (bold) + icon 🔀
  - Body: Danh sách branches dạng list
  - Mỗi branch: Operator + Value → mũi tên → child node
  - Otherwise branch: nền `#EEEEEE`, label "Otherwise"
  - Nút "+ Add Branch" ở cuối
  - Context menu: Add Branch, Add Otherwise, Convert to Result, Delete
- **Result Node (hình chữ nhật bo góc, nền `#E8F5E9` xanh lá, viền `#4CAF50`):**
  - Hiển thị: Result value (bold, lớn)
  - Icon ✅
  - Click để edit result value (inline hoặc dropdown nếu có allowedResults)
  - Context menu: Edit, Convert to Branch, Delete
- **Connecting lines:** Đường nối giữa các nodes, có mũi tên
- **Drag-drop:** Kéo thả nodes để restructure tree
- **Click node:** Mở side panel chi tiết (property picker, operator, value)

**Tab 2: Configuration**

> **Decision Tree Designer — Tab Configuration:**

![Decision Tree - Tab Configuration hiển thị các tùy chọn cấu hình và kết quả](../../../screenshots/decision-tree-configuration-tab.png)

*Hình: Tab Configuration của Decision Tree. Phần Options gồm các checkbox: Allow changes to function lists, Allow adding of nodes to the decision tree (đã check), Allow selection of 'evaluate property' option, Allow selection of 'call decision' option, Allow selection of additional return actions. Phần Results có trường "Results defined by property" và các section mở rộng: Additional Allowed Results, Preset Values.*

- Options: checkboxes cấu hình hành vi tree editor
- Results: `resultProperty` (PropertyPicker), Additional Allowed Results, Preset Values

**Tab 3: Parameters**

> **Decision Tree Designer — Tab Parameters:**

![Decision Tree - Tab Parameters hiển thị bảng tham số đầu vào](../../../screenshots/decision-tree-parameters-tab.png)

*Hình: Tab Parameters của Decision Tree. Bảng hiển thị các cột: Name, Description, Data type (dropdown: String/Boolean/Integer/Page Name), Required (dropdown: Yes/No), Smartprompt type, Validate as. Có nút "+" để thêm parameter mới.*

- Bảng: Name, Description, Data Type, Required, Smartprompt type, Validate as
- "+ Add item" button

**Tab 4: Pages & Classes**

> **Decision Tree Designer — Tab Pages & Classes:**

![Decision Tree - Tab Pages & Classes hiển thị mapping giữa page name và class](../../../screenshots/decision-tree-pages-classes-tab.png)

*Hình: Tab Pages & Classes của Decision Tree. Bảng gồm 2 cột: Page name và Class. Dòng dữ liệu: Top → Rule-. Có nút "+" để thêm mapping mới.*

- Bảng: Page Name, Class
- "+ Add item" button

**Tab 5: Test cases**

> **Decision Tree Designer — Tab Test cases:**

![Decision Tree - Tab Test cases hiển thị danh sách test cases](../../../screenshots/decision-tree-test-cases-tab.png)

*Hình: Tab Test cases của Decision Tree. Toolbar có các nút: Run selected, Add new, Refresh, Export to Excel. Bảng hiển thị các cột: Name, Created by, Last run, Disabled, Run/Expected time, Result. Hiện tại hiển thị "No items".*

- Toolbar: Run selected, Add new, Refresh, Export to Excel
- Bảng: Name, Created by, Last run, Disabled, Run/Expected time, Result

**Tab 6: History**

> **Decision Tree Designer — Tab History:**

![Decision Tree - Tab History hiển thị thông tin lịch sử và tài liệu](../../../screenshots/decision-tree-history-tab.png)

*Hình: Tab History của Decision Tree. Gồm các section: Availability details (Reason for availability change), Alternate rules (bảng Rule type/Instance name/Notes — No items), Documentation (Description, Usage), Custom fields (bảng Name/Value/Type — No items), History details (bảng Operator ID/Operator name/Date/System ID — Last added by: dangm/Massimiliano D'Angelo/December 5 2018, Last updated by: dangm, Last moved by: dangm).*

- Availability details, Alternate rules, Documentation, Custom fields, History details

#### O9-C: Validation Rules

1. rootNode phải tồn tại và có nodeType = BRANCH
2. Mỗi BRANCH node phải có ≥ 1 branch
3. Mỗi branch phải có operator và value (trừ IS_TRUE, IS_FALSE, IS_BLANK, IS_NOT_BLANK)
4. BETWEEN operator: phải có 2 values (value1, value2) và value1 < value2
5. Mỗi branch phải có childNode (BRANCH hoặc RESULT)
6. RESULT node phải có resultValue
7. resultProperty phải tồn tại trong class context
8. Tree depth không quá 10 levels (khuyến nghị ≤ 5)
9. Không có circular references trong tree


---

### O10: Rule-Declare-When — When Rule (Production-Ready)

**Rule Type:** `Rule-Declare-When`
**Nhóm:** Decision
**Pega Equivalent:** `Rule-Declare-When` (Records > Decision > When)
**React Component:** `<WhenRuleDesigner />`
**Route:** `/studio/rule/Rule-Declare-When/{id}`

#### O10-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-When",
  "description": "",
  "logicType": "SIMPLE",
  "simpleConditions": [
    {
      "id": "cond-1",
      "order": 1,
      "property": ".Status",
      "operator": "EQUALS",
      "value": "Open",
      "valueType": "LITERAL",
      "comparisonProperty": null,
      "logicalOperator": "AND"
    },
    {
      "id": "cond-2",
      "order": 2,
      "property": ".Priority",
      "operator": "IN",
      "value": "HIGH,URGENT",
      "valueType": "LITERAL",
      "comparisonProperty": null,
      "logicalOperator": "AND"
    }
  ],
  "advancedExpression": null,
  "referencedWhens": [],
  "parameters": [],
  "invertResult": false,
  "cacheable": true,
  "cacheScope": "REQUESTOR",
  "pxObjClass": "Rule-Declare-When"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `logicType` | ENUM(`SIMPLE`, `ADVANCED`, `COMPOSITE`) | Có | `SIMPLE` | `pyLogicType` | Chế độ logic |
| 2 | `simpleConditions` | Array\<Condition\> | Có* | `[]` | — | Danh sách điều kiện (SIMPLE mode) |
| 3 | `simpleConditions[].property` | String | Có | — | `pyProperty` | Property cần đánh giá |
| 4 | `simpleConditions[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `NOT_IN`, `IS_TRUE`, `IS_FALSE`, `IS_BLANK`, `IS_NOT_BLANK`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, `NOT_CONTAINS`) | Có | — | `pyOperator` | Toán tử |
| 5 | `simpleConditions[].value` | String | Có* | — | `pyValue` | Giá trị so sánh |
| 6 | `simpleConditions[].valueType` | ENUM(`LITERAL`, `PROPERTY`, `PARAM`, `EXPRESSION`) | Có | `LITERAL` | — | Loại giá trị |
| 7 | `simpleConditions[].comparisonProperty` | String | Không | `null` | — | Property so sánh (khi valueType=PROPERTY) |
| 8 | `simpleConditions[].logicalOperator` | ENUM(`AND`, `OR`) | Có | `AND` | — | Toán tử logic nối với condition tiếp theo |
| 9 | `advancedExpression` | String | Có* | `null` | `pyExpression` | Biểu thức logic tự do (ADVANCED mode) |
| 10 | `referencedWhens` | Array\<WhenRef\> | Không | `[]` | — | Tham chiếu When rules khác (COMPOSITE mode) |
| 11 | `invertResult` | Boolean | Có | `false` | `pyInvertResult` | Đảo ngược kết quả (NOT) |
| 12 | `cacheable` | Boolean | Có | `true` | `pyCacheable` | Cho phép cache kết quả |
| 13 | `cacheScope` | ENUM(`REQUESTOR`, `NODE`, `THREAD`) | Không | `REQUESTOR` | `pyCacheScope` | Phạm vi cache |
| 14 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |

#### O10-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính có 3 chế độ: Simple, Advanced, Composite.

**Tab 1: Condition (giao diện chính)**

*Toolbar:*
- `logicType` (Radio group: 📋 Simple / ✏️ Advanced / 🔗 Composite)
- Separator |
- `invertResult` (Toggle: "NOT — Invert result")
- Separator |
- `cacheable` (Toggle: "Cache result"), `cacheScope` (Dropdown, chỉ hiện khi cacheable=true)

*Simple Mode (mặc định):*
- **Condition Builder (visual):**
  - Mỗi condition = 1 row:
    - Logical operator badge (AND/OR — click để toggle, nền `#E3F2FD`)
    - Property (PropertyPicker — autocomplete)
    - Operator (Dropdown — danh sách 18 operators)
    - Value input (dynamic theo operator):
      - EQUALS/NOT_EQUALS: Text/Number/Date input
      - BETWEEN: 2 inputs (from, to)
      - IN/NOT_IN: Multi-value chips input
      - IS_TRUE/IS_FALSE/IS_BLANK/IS_NOT_BLANK: không có value input
      - STARTS_WITH/ENDS_WITH/CONTAINS: Text input
    - Value Type toggle (📝 Literal / 🔗 Property / ⚙️ Param / 📐 Expression)
    - Delete button (🗑️)
  - "+ Add Condition" button ở cuối
  - Drag-drop reorder conditions
  - Grouping: chọn nhiều conditions → "Group" → tạo nested group với AND/OR
- **Preview panel (bên phải, 30%):**
  - Hiển thị logic string: `.Status == "Open" AND .Priority IN ("HIGH", "URGENT")`
  - Auto-update khi thay đổi conditions

*Advanced Mode:*
- **Expression Editor (full-width):**
  - Code editor (Monaco) với syntax highlighting
  - Autocomplete cho property paths, operators, functions
  - Syntax: `.Property == "value" AND (.Amount > 1000 OR .Type == "VIP")`
  - Validation real-time (red underline cho lỗi)
- **Property palette (bên phải):** Danh sách properties có thể kéo vào editor

*Composite Mode:*
- **When Rule References:**
  - Bảng: When Rule (RuleReference picker), Logical Operator (AND/OR/NOT)
  - "+ Add When Reference" button
  - Preview: `WhenIsVIP AND NOT WhenIsBlocked`

**Tab 2: Parameters**
- Bảng: Name, Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 3: Test**
- Form nhập giá trị cho mỗi property trong conditions (dynamic controls)
- Nút "Evaluate" (primary)
- Result: ✅ TRUE hoặc ❌ FALSE (lớn, rõ ràng)
- Evaluation trace: từng condition đã đánh giá, kết quả từng condition
- Nếu invertResult=true: hiển thị "Original: TRUE → Inverted: FALSE"

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O10-C: Validation Rules

1. SIMPLE mode: phải có ≥ 1 condition
2. Mỗi condition phải có property và operator
3. Operator yêu cầu value: phải có value (trừ IS_TRUE, IS_FALSE, IS_BLANK, IS_NOT_BLANK)
4. BETWEEN: phải có 2 values
5. IN/NOT_IN: phải có ≥ 1 value
6. ADVANCED mode: expression phải hợp lệ (parseable)
7. COMPOSITE mode: phải có ≥ 1 When reference
8. Referenced When rules phải tồn tại
9. Property references phải tồn tại trong class context


---

### O11: Rule-Obj-Section — Section (Production-Ready)

**Rule Type:** `Rule-Obj-Section`
**Nhóm:** User Interface
**Pega Equivalent:** `Rule-Obj-Section` (Records > User Interface > Section)
**React Component:** `<SectionDesigner />`
**Route:** `/studio/rule/Rule-Obj-Section/{id}`

#### O11-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Section",
  "description": "",
  "templateType": "DYNAMIC_LAYOUT",
  "visibility": {
    "whenRule": null,
    "expression": null,
    "alwaysVisible": true
  },
  "layout": {
    "type": "STACKED",
    "containerFormat": "DEFAULT",
    "columns": 2,
    "labelPosition": "LEFT",
    "labelWidth": "30%"
  },
  "children": [
    {
      "id": "field-1",
      "elementType": "FIELD",
      "property": ".FirstName",
      "label": "First Name",
      "controlType": "TEXT_INPUT",
      "required": true,
      "readOnly": false,
      "visible": true,
      "visibilityCondition": null,
      "disabled": false,
      "disableCondition": null,
      "placeholder": "Enter first name",
      "tooltip": "",
      "helperText": "",
      "validationRules": [],
      "colSpan": 1,
      "order": 1,
      "styles": {}
    },
    {
      "id": "field-2",
      "elementType": "FIELD",
      "property": ".DateOfBirth",
      "label": "Date of Birth",
      "controlType": "DATE_PICKER",
      "required": true,
      "readOnly": false,
      "visible": true,
      "visibilityCondition": null,
      "disabled": false,
      "disableCondition": null,
      "placeholder": "",
      "tooltip": "",
      "helperText": "Format: DD/MM/YYYY",
      "validationRules": [
        { "type": "DATE_RANGE", "params": { "maxDate": "TODAY" }, "message": "Date must be in the past" }
      ],
      "colSpan": 1,
      "order": 2,
      "styles": {}
    },
    {
      "id": "group-1",
      "elementType": "GROUP",
      "label": "Address Information",
      "groupType": "COLLAPSIBLE",
      "defaultExpanded": true,
      "visible": true,
      "visibilityCondition": null,
      "children": [],
      "layout": {
        "type": "GRID",
        "columns": 2
      },
      "order": 3
    },
    {
      "id": "section-ref-1",
      "elementType": "SECTION_INCLUDE",
      "sectionName": "AddressSection",
      "sectionClass": "Data-Address",
      "pageName": ".Address",
      "visible": true,
      "visibilityCondition": null,
      "order": 4
    }
  ],
  "controlTypes": [
    "TEXT_INPUT", "TEXT_AREA", "NUMBER_INPUT", "CURRENCY_INPUT",
    "DATE_PICKER", "DATE_TIME_PICKER", "TIME_PICKER",
    "DROPDOWN", "RADIO_GROUP", "CHECKBOX", "CHECKBOX_GROUP",
    "TOGGLE", "AUTOCOMPLETE", "RICH_TEXT_EDITOR",
    "FILE_UPLOAD", "IMAGE_UPLOAD", "SIGNATURE",
    "LINK", "BUTTON", "ICON", "LABEL", "PARAGRAPH",
    "DATA_TABLE", "REPEATING_GRID", "REPEATING_LIST",
    "SECTION_INCLUDE", "DYNAMIC_CONTAINER"
  ],
  "layoutTypes": [
    "STACKED", "INLINE", "GRID", "TABS", "ACCORDION",
    "COLUMNS_2", "COLUMNS_3", "COLUMNS_4",
    "SIDEBAR_LEFT", "SIDEBAR_RIGHT"
  ],
  "actions": [
    {
      "id": "action-1",
      "label": "Submit",
      "actionType": "LOCAL_ACTION",
      "localActionName": "SubmitAssignment",
      "buttonStyle": "PRIMARY",
      "visible": true,
      "visibilityCondition": null,
      "order": 1
    }
  ],
  "clientEvents": [
    {
      "eventType": "ON_CHANGE",
      "property": ".Country",
      "actionType": "REFRESH_SECTION",
      "targetSection": "AddressSection",
      "whenCondition": null
    }
  ],
  "responsiveBreakpoints": {
    "mobile": { "columns": 1, "labelPosition": "TOP" },
    "tablet": { "columns": 2, "labelPosition": "LEFT" },
    "desktop": { "columns": 2, "labelPosition": "LEFT" }
  },
  "accessibilityConfig": {
    "ariaLabel": "",
    "role": "form",
    "tabOrder": "AUTO"
  },
  "pxObjClass": "Rule-Obj-Section"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `templateType` | ENUM(`DYNAMIC_LAYOUT`, `FREEFORM`, `REPEATING_DYNAMIC_LAYOUT`) | Có | `DYNAMIC_LAYOUT` | `pyTemplateType` | Loại template |
| 2 | `layout.type` | ENUM (10 loại) | Có | `STACKED` | `pyLayoutType` | Kiểu bố cục |
| 3 | `layout.columns` | Integer (1-4) | Có | `2` | `pyColumns` | Số cột |
| 4 | `layout.labelPosition` | ENUM(`LEFT`, `TOP`, `RIGHT`, `HIDDEN`) | Có | `LEFT` | `pyLabelPosition` | Vị trí label |
| 5 | `layout.labelWidth` | String | Không | `30%` | `pyLabelWidth` | Chiều rộng label |
| 6 | `children` | Array\<Element\> | Có | `[]` | — | Danh sách phần tử UI |
| 7 | `children[].elementType` | ENUM(`FIELD`, `GROUP`, `SECTION_INCLUDE`, `LAYOUT`, `ACTION_AREA`) | Có | — | — | Loại phần tử |
| 8 | `children[].controlType` | ENUM (26 loại) | Có* | — | `pyControlType` | Loại control (chỉ FIELD) |
| 9 | `children[].property` | String | Có* | — | `pyProperty` | Property binding (chỉ FIELD) |
| 10 | `children[].required` | Boolean | Có | `false` | `pyRequired` | Bắt buộc nhập |
| 11 | `children[].readOnly` | Boolean | Có | `false` | `pyReadOnly` | Chỉ đọc |
| 12 | `children[].visibilityCondition` | String | Không | `null` | — | Điều kiện hiển thị (When expression) |
| 13 | `children[].validationRules` | Array\<ValidationRule\> | Không | `[]` | — | Quy tắc validation |
| 14 | `actions` | Array\<ActionButton\> | Không | `[]` | — | Nút hành động |
| 15 | `clientEvents` | Array\<ClientEvent\> | Không | `[]` | — | Sự kiện client-side |
| 16 | `responsiveBreakpoints` | Object | Không | — | — | Cấu hình responsive |
| 17 | `accessibilityConfig` | Object | Không | — | — | Cấu hình accessibility |

#### O11-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là Form Builder kéo thả (drag-and-drop).

**Tab 1: Design (giao diện chính — Visual Form Builder)**

*Toolbar:*
- `templateType` (Dropdown: Dynamic Layout / Freeform / Repeating)
- Separator |
- Layout controls: Columns (1/2/3/4), Label Position (Left/Top/Hidden)
- Separator |
- "Preview" (toggle live preview), "Responsive" (toggle breakpoint preview)
- Separator |
- Device preview: 📱 Mobile / 📱 Tablet / 🖥️ Desktop

*Left Panel — Component Palette (250px, collapsible):*
- **Fields:** Text Input, Text Area, Number, Currency, Date, DateTime, Time, Dropdown, Radio, Checkbox, Toggle, Autocomplete, Rich Text, File Upload, Image Upload, Signature
- **Display:** Label, Paragraph, Link, Icon, Button
- **Layout:** Group (Collapsible), Tabs, Accordion, Columns (2/3/4), Sidebar
- **Data:** Data Table, Repeating Grid, Repeating List
- **Advanced:** Section Include, Dynamic Container
- Drag từ palette vào canvas

*Center — Design Canvas:*
- **WYSIWYG form preview:**
  - Hiển thị form layout thực tế (grid-based)
  - Mỗi field hiển thị: Label + Control placeholder + Required indicator (*)
  - Drop zones (highlight xanh khi drag over)
  - Click field → select (blue border) → hiển thị properties panel bên phải
  - Drag-drop reorder fields trong canvas
  - Resize columns bằng drag border
  - Group/Section Include hiển thị dạng container với header
- **Breadcrumb:** Section > Group > Field (navigation)

*Right Panel — Properties Inspector (300px, collapsible):*
- **Khi chọn FIELD:**
  - General: Property (PropertyPicker), Label, Control Type, Placeholder, Tooltip, Helper Text
  - Behavior: Required (toggle), Read Only (toggle), Disabled (toggle)
  - Visibility: Always Visible / When condition (expression input)
  - Validation: "+ Add Rule" → Type (REQUIRED, MIN_LENGTH, MAX_LENGTH, PATTERN, RANGE, CUSTOM), Params, Message
  - Styles: Col Span, Custom CSS class
- **Khi chọn GROUP:**
  - Label, Group Type (Collapsible/Static/Card), Default Expanded, Layout (columns)
- **Khi chọn SECTION_INCLUDE:**
  - Section Name (RuleReference picker), Section Class, Page Name

**Tab 2: Actions**
- Bảng action buttons: Label, Action Type (LOCAL_ACTION / SUBMIT / CANCEL / CUSTOM), Button Style (PRIMARY / SECONDARY / DANGER / LINK), Visibility Condition
- "+ Add Action" button
- Drag-drop reorder

**Tab 3: Events**
- Bảng client events: Event Type (ON_CHANGE / ON_BLUR / ON_FOCUS / ON_LOAD), Property, Action Type (REFRESH_SECTION / SET_VALUE / SHOW_HIDE / RUN_DATA_TRANSFORM / CALL_ACTIVITY), Target, When Condition
- "+ Add Event" button

**Tab 4: Responsive**
- 3 panels: Mobile / Tablet / Desktop
- Mỗi panel: Columns, Label Position, Hidden Fields (multi-select)
- Live preview toggle cho mỗi breakpoint

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O11-C: Validation Rules

1. Phải có ≥ 1 child element
2. FIELD element phải có property và controlType
3. Property phải tồn tại trong class context
4. SECTION_INCLUDE phải tham chiếu section tồn tại
5. Nested depth không quá 5 levels
6. Action buttons: label và actionType bắt buộc
7. Client events: eventType, property, actionType bắt buộc
8. Responsive breakpoints: columns phải ≥ 1
9. Không có circular section includes (A include B include A)


---

### O12: Rule-Obj-Harness — Harness (Production-Ready)

**Rule Type:** `Rule-Obj-Harness`
**Nhóm:** User Interface
**Pega Equivalent:** `Rule-Obj-Harness` (Records > User Interface > Harness)
**React Component:** `<HarnessDesigner />`
**Route:** `/studio/rule/Rule-Obj-Harness/{id}`

#### O12-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Harness",
  "description": "",
  "harnessType": "PERFORM",
  "purpose": "FLOW_ACTION",
  "layoutTemplate": "THREE_COLUMN",
  "regions": {
    "header": {
      "visible": true,
      "sections": [
        {
          "id": "header-section-1",
          "sectionName": "CaseHeader",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "left": {
      "visible": true,
      "width": "25%",
      "sections": [
        {
          "id": "left-section-1",
          "sectionName": "CaseSummary",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "main": {
      "visible": true,
      "width": "50%",
      "sections": [
        {
          "id": "main-section-1",
          "sectionName": "WorkAreaSection",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "right": {
      "visible": true,
      "width": "25%",
      "sections": [
        {
          "id": "right-section-1",
          "sectionName": "UtilitiesPanel",
          "sectionClass": "",
          "pageName": "",
          "visible": true,
          "visibilityCondition": null,
          "order": 1
        }
      ]
    },
    "footer": {
      "visible": false,
      "sections": []
    }
  },
  "stagesBar": {
    "visible": true,
    "position": "TOP"
  },
  "actionButtons": [
    {
      "id": "btn-submit",
      "label": "Submit",
      "actionType": "SUBMIT",
      "buttonStyle": "PRIMARY",
      "visible": true,
      "visibilityCondition": null,
      "confirmMessage": null,
      "order": 1
    },
    {
      "id": "btn-cancel",
      "label": "Cancel",
      "actionType": "CANCEL",
      "buttonStyle": "SECONDARY",
      "visible": true,
      "visibilityCondition": null,
      "confirmMessage": "Are you sure you want to cancel?",
      "order": 2
    }
  ],
  "tabs": [
    {
      "id": "tab-1",
      "label": "Details",
      "sectionName": "CaseDetailsSection",
      "sectionClass": "",
      "visible": true,
      "visibilityCondition": null,
      "order": 1,
      "isDefault": true
    }
  ],
  "clientScripts": {
    "onLoad": null,
    "onBeforeSubmit": null,
    "onAfterSubmit": null
  },
  "pxObjClass": "Rule-Obj-Harness"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `harnessType` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `MAIN`, `TAB`, `CUSTOM`) | Có | `PERFORM` | `pyHarnessType` | Loại harness |
| 2 | `purpose` | ENUM(`FLOW_ACTION`, `CASE_WORKER`, `PORTAL`, `LANDING_PAGE`, `MODAL`) | Có | `FLOW_ACTION` | `pyPurpose` | Mục đích sử dụng |
| 3 | `layoutTemplate` | ENUM(`SINGLE_COLUMN`, `TWO_COLUMN`, `THREE_COLUMN`, `SIDEBAR_LEFT`, `SIDEBAR_RIGHT`, `FULL_WIDTH`) | Có | `THREE_COLUMN` | `pyLayoutTemplate` | Template bố cục |
| 4 | `regions` | Object | Có | — | — | Các vùng layout (header, left, main, right, footer) |
| 5 | `regions.{region}.visible` | Boolean | Có | `true` | — | Hiển thị vùng |
| 6 | `regions.{region}.width` | String | Không | — | — | Chiều rộng (%, px) |
| 7 | `regions.{region}.sections` | Array\<SectionRef\> | Không | `[]` | — | Danh sách sections trong vùng |
| 8 | `stagesBar` | Object | Không | — | — | Thanh stages (Case Worker) |
| 9 | `stagesBar.visible` | Boolean | Có | `true` | — | Hiển thị stages bar |
| 10 | `stagesBar.position` | ENUM(`TOP`, `BOTTOM`) | Có | `TOP` | — | Vị trí |
| 11 | `actionButtons` | Array\<ActionButton\> | Không | `[]` | — | Nút hành động |
| 12 | `tabs` | Array\<TabDef\> | Không | `[]` | — | Tabs trong main region |
| 13 | `clientScripts` | Object | Không | — | — | Scripts client-side |

#### O12-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính là visual layout editor.

**Tab 1: Layout (giao diện chính — Visual Layout Editor)**

*Toolbar:*
- `harnessType` (Dropdown: ▶️ Perform / 👁️ Review / ✅ Confirm / 🆕 New / 🏠 Main)
- `purpose` (Dropdown)
- Separator |
- `layoutTemplate` (Visual selector: 6 layout thumbnails)
- Separator |
- "Preview" (toggle), "Responsive Preview" (📱/📱/🖥️)

*Layout Canvas:*
- **Visual representation của layout template:**
  - Header region (full width, nền `#F5F5F5`)
  - Left region (configurable width, nền `#FAFAFA`)
  - Main region (center, nền trắng)
  - Right region (configurable width, nền `#FAFAFA`)
  - Footer region (full width, nền `#F5F5F5`)
- **Mỗi region:**
  - Toggle visible/hidden (eye icon)
  - Width slider (cho left/right)
  - Section list (sortable):
    - Mỗi section = card: Section Name + Class + Page + visibility icon
    - Drag-drop reorder sections
    - "+ Add Section" button (mở Section picker dialog)
    - Click section → properties panel bên phải
  - Drop zone (highlight khi drag section từ palette)
- **Stages Bar:** Toggle visible, position (top/bottom), preview dạng chevron stepper
- **Action Buttons area:** Hiển thị ở cuối main region
  - Drag-drop reorder buttons
  - Click button → edit: Label, Type, Style, Visibility, Confirm Message

**Tab 2: Tabs Configuration**
- Bảng tabs: Label, Section Name, Section Class, Visible, Default, Order
- "+ Add Tab" button
- Drag-drop reorder
- Preview: Tab bar hiển thị trên main region

**Tab 3: Actions**
- Bảng action buttons: Label, Action Type (SUBMIT / CANCEL / SAVE_FOR_LATER / LOCAL_ACTION / CUSTOM), Button Style, Visibility Condition, Confirm Message
- "+ Add Action" button

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O12-C: Validation Rules

1. Phải có ≥ 1 region visible với ≥ 1 section
2. Main region bắt buộc visible
3. Section references phải tồn tại (Rule-Obj-Section)
4. Layout template phải hợp lệ
5. Tab sections phải tồn tại
6. Action buttons: label và actionType bắt buộc
7. Width tổng các regions phải = 100% (cho 2-column và 3-column)
8. Không có duplicate section trong cùng region


---

### O13: Rule-Obj-FlowAction — Flow Action (Production-Ready)

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-FlowAction` (Records > Process > Flow Action)
**React Component:** `<FlowActionDesigner />`
**Route:** `/studio/rule/Rule-Obj-FlowAction/{id}`

#### O13-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-FlowAction",
  "description": "",
  "actionType": "ASSIGNMENT",
  "flowActionMode": "STANDARD",
  "connector": {
    "label": "Submit",
    "toStatus": "Open",
    "isDefault": true
  },
  "preProcessing": {
    "dataTransform": "pyDefault",
    "activity": null,
    "runOrder": "DATA_TRANSFORM_FIRST"
  },
  "postProcessing": {
    "dataTransform": null,
    "activity": null,
    "runOrder": "DATA_TRANSFORM_FIRST",
    "validateRuleName": null
  },
  "uiConfig": {
    "harnessName": "Perform",
    "harnessClass": "",
    "sectionName": null,
    "sectionClass": "",
    "confirmHarness": null,
    "reviewHarness": null,
    "showCaseHeader": true,
    "showStagesBar": true,
    "showSummaryPanel": true,
    "showUtilitiesPanel": true
  },
  "validationConfig": {
    "validateOnSubmit": true,
    "validateRuleName": null,
    "clientSideValidation": true,
    "serverSideValidation": true,
    "validationMessages": {
      "required": "{label} is required",
      "format": "{label} has invalid format"
    }
  },
  "localActions": [
    {
      "id": "la-1",
      "name": "AddNote",
      "label": "Add Note",
      "flowActionRef": "AddNote",
      "buttonStyle": "SECONDARY",
      "openAs": "MODAL",
      "modalWidth": "600px",
      "visible": true,
      "visibilityCondition": null,
      "order": 1
    }
  ],
  "refreshConfig": {
    "refreshOnComplete": true,
    "refreshSections": [],
    "refreshDataPages": []
  },
  "securityConfig": {
    "privilege": null,
    "accessWhen": null
  },
  "pxObjClass": "Rule-Obj-FlowAction"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `actionType` | ENUM(`ASSIGNMENT`, `CONNECTOR`, `LOCAL_ACTION`) | Có | `ASSIGNMENT` | `pyActionType` | Loại flow action |
| 2 | `flowActionMode` | ENUM(`STANDARD`, `OPTIMISTIC_LOCKING`, `PESSIMISTIC_LOCKING`) | Có | `STANDARD` | `pyFlowActionMode` | Chế độ locking |
| 3 | `connector.label` | String | Có | `"Submit"` | `pyConnectorLabel` | Nhãn connector trên flow |
| 4 | `connector.toStatus` | String | Không | — | `pyToStatus` | Status sau khi submit |
| 5 | `connector.isDefault` | Boolean | Có | `true` | — | Connector mặc định |
| 6 | `preProcessing.dataTransform` | String | Không | `"pyDefault"` | `pyPreDataTransform` | DT chạy trước hiển thị form |
| 7 | `preProcessing.activity` | String | Không | `null` | `pyPreActivity` | Activity chạy trước |
| 8 | `postProcessing.dataTransform` | String | Không | `null` | `pyPostDataTransform` | DT chạy sau submit |
| 9 | `postProcessing.activity` | String | Không | `null` | `pyPostActivity` | Activity chạy sau |
| 10 | `postProcessing.validateRuleName` | String | Không | `null` | `pyValidateRule` | Validate rule chạy sau |
| 11 | `uiConfig.harnessName` | String | Có | `"Perform"` | `pyHarnessName` | Harness hiển thị |
| 12 | `uiConfig.sectionName` | String | Không | `null` | `pySectionName` | Section override (thay vì harness) |
| 13 | `localActions` | Array\<LocalAction\> | Không | `[]` | — | Danh sách local actions |
| 14 | `localActions[].openAs` | ENUM(`MODAL`, `INLINE`, `REPLACE`, `NEW_TAB`) | Có | `MODAL` | — | Cách mở local action |
| 15 | `validationConfig` | Object | Không | — | — | Cấu hình validation |
| 16 | `refreshConfig` | Object | Không | — | — | Cấu hình refresh sau submit |
| 17 | `securityConfig.privilege` | String | Không | `null` | `pyPrivilege` | Privilege yêu cầu |

#### O13-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs.

**Tab 1: General**
- `actionType` (Radio: Assignment / Connector / Local Action)
- `flowActionMode` (Dropdown)
- **Connector section:**
  - `connector.label` (Text input)
  - `connector.toStatus` (Text input + status picker)
  - `connector.isDefault` (Toggle)
- **UI Configuration section:**
  - `uiConfig.harnessName` (RuleReference picker — Harness)
  - `uiConfig.sectionName` (RuleReference picker — Section, optional override)
  - Toggles: Show Case Header, Show Stages Bar, Show Summary Panel, Show Utilities Panel
  - "Preview Form" button → mở preview trong modal

**Tab 2: Pre/Post Processing**
- **Pre-Processing (nền `#E3F2FD` xanh nhạt):**
  - Data Transform (RuleReference picker)
  - Activity (RuleReference picker)
  - Run Order (Radio: Data Transform First / Activity First)
- **Post-Processing (nền `#FFF3E0` cam nhạt):**
  - Data Transform (RuleReference picker)
  - Activity (RuleReference picker)
  - Validate Rule (RuleReference picker)
  - Run Order (Radio: Data Transform First / Activity First)
- **Visual flow diagram:** Pre → Form Display → Post (horizontal arrows)

**Tab 3: Local Actions**
- Bảng: Name, Label, Flow Action Ref (RuleReference picker), Button Style, Open As, Visibility Condition, Order
- "+ Add Local Action" button
- Drag-drop reorder
- Preview: hiển thị buttons như sẽ xuất hiện trên form

**Tab 4: Validation**
- `validateOnSubmit` (Toggle)
- `clientSideValidation` (Toggle)
- `serverSideValidation` (Toggle)
- Validate Rule (RuleReference picker)
- Validation Messages: bảng key-value (message template)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O13-C: Validation Rules

1. connector.label bắt buộc
2. uiConfig.harnessName hoặc uiConfig.sectionName phải có ít nhất 1
3. Harness/Section references phải tồn tại
4. Pre/Post Data Transform references phải tồn tại
5. Pre/Post Activity references phải tồn tại
6. Local Action flow action references phải tồn tại
7. Validate rule reference phải tồn tại
8. Privilege reference phải tồn tại (nếu set)


---

### O14: Rule-Obj-ServiceLevelAgreement — SLA (Production-Ready)

**Rule Type:** `Rule-Obj-ServiceLevelAgreement`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-ServiceLevelAgreement` (Records > Process > Service Level Agreement)
**React Component:** `<SLADesigner />`
**Route:** `/studio/rule/Rule-Obj-ServiceLevelAgreement/{id}`

#### O14-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-ServiceLevelAgreement",
  "description": "",
  "slaType": "ASSIGNMENT",
  "calculationMode": "INTERVAL",
  "goal": {
    "enabled": true,
    "interval": {
      "days": 0,
      "hours": 4,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "actions": [
      {
        "id": "goal-action-1",
        "actionType": "NOTIFY",
        "notificationTemplate": "SLAGoalWarning",
        "recipientType": "ASSIGNEE",
        "recipient": null,
        "escalateTo": null,
        "changePriority": null,
        "runActivity": null,
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "deadline": {
    "enabled": true,
    "interval": {
      "days": 1,
      "hours": 0,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "repeatEnabled": false,
    "repeatInterval": null,
    "repeatMaxCount": 3,
    "actions": [
      {
        "id": "deadline-action-1",
        "actionType": "ESCALATE",
        "notificationTemplate": "SLADeadlineEscalation",
        "recipientType": "MANAGER",
        "recipient": null,
        "escalateTo": "ManagerWorkbasket",
        "changePriority": "URGENT",
        "runActivity": null,
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "passedDeadline": {
    "enabled": true,
    "interval": {
      "days": 2,
      "hours": 0,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "actions": [
      {
        "id": "passed-action-1",
        "actionType": "RESOLVE",
        "notificationTemplate": "SLAPassedDeadline",
        "recipientType": "OWNER",
        "recipient": null,
        "escalateTo": null,
        "changePriority": null,
        "runActivity": "AutoResolveTimeout",
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "urgencyConfig": {
    "initialUrgency": 10,
    "goalUrgencyIncrement": 10,
    "deadlineUrgencyIncrement": 15,
    "passedDeadlineUrgencyIncrement": 20
  },
  "pxObjClass": "Rule-Obj-ServiceLevelAgreement"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `slaType` | ENUM(`ASSIGNMENT`, `CASE`, `STAGE`, `STEP`) | Có | `ASSIGNMENT` | `pySLAType` | Áp dụng cho đối tượng nào |
| 2 | `calculationMode` | ENUM(`INTERVAL`, `DATETIME_PROPERTY`) | Có | `INTERVAL` | `pyCalcMode` | Tính theo khoảng thời gian hay property |
| 3 | `goal.enabled` | Boolean | Có | `true` | — | Bật mốc Goal |
| 4 | `goal.interval` | Object{days,hours,minutes} | Có* | — | `pyGoalInterval` | Khoảng thời gian Goal |
| 5 | `goal.dateTimeProperty` | String | Có* | `null` | `pyGoalDateTime` | Property chứa thời điểm Goal |
| 6 | `goal.businessCalendar` | String | Không | `"DefaultCalendar"` | `pyCalendar` | Lịch làm việc |
| 7 | `goal.useBusinessDays` | Boolean | Có | `true` | — | Tính theo ngày làm việc |
| 8 | `goal.actions` | Array\<SLAAction\> | Không | `[]` | — | Hành động khi đạt Goal |
| 9 | `deadline.enabled` | Boolean | Có | `true` | — | Bật mốc Deadline |
| 10 | `deadline.interval` | Object{days,hours,minutes} | Có* | — | `pyDeadlineInterval` | Khoảng thời gian Deadline |
| 11 | `deadline.repeatEnabled` | Boolean | Có | `false` | — | Lặp lại deadline |
| 12 | `deadline.repeatInterval` | Object{days,hours,minutes} | Không | `null` | — | Khoảng lặp |
| 13 | `deadline.repeatMaxCount` | Integer | Không | `3` | — | Số lần lặp tối đa |
| 14 | `passedDeadline.enabled` | Boolean | Có | `true` | — | Bật mốc Passed Deadline |
| 15 | `passedDeadline.interval` | Object{days,hours,minutes} | Có* | — | `pyPassedInterval` | Khoảng thời gian Passed Deadline |
| 16 | `actions[].actionType` | ENUM(`NOTIFY`, `ESCALATE`, `REASSIGN`, `CHANGE_PRIORITY`, `RUN_ACTIVITY`, `RUN_DATA_TRANSFORM`, `RESOLVE`) | Có | — | — | Loại hành động |
| 17 | `urgencyConfig.initialUrgency` | Integer (0-100) | Có | `10` | `pyUrgencyInitial` | Urgency ban đầu |
| 18 | `urgencyConfig.goalUrgencyIncrement` | Integer | Có | `10` | — | Tăng urgency khi Goal |
| 19 | `urgencyConfig.deadlineUrgencyIncrement` | Integer | Có | `15` | — | Tăng urgency khi Deadline |

#### O14-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính là visual timeline editor.

**Tab 1: SLA Definition (giao diện chính — Visual Timeline)**

*Toolbar:*
- `slaType` (Dropdown: 📋 Assignment / 📁 Case / 🏷️ Stage / 👣 Step)
- `calculationMode` (Radio: ⏱️ Interval / 📅 DateTime Property)

*Visual Timeline (horizontal):*
- **Timeline bar (nền gradient: xanh → vàng → đỏ):**
  - Start marker (▶️, bên trái)
  - Goal marker (🟡, vị trí tỷ lệ): kéo để điều chỉnh
  - Deadline marker (🟠, vị trí tỷ lệ): kéo để điều chỉnh
  - Passed Deadline marker (🔴, vị trí tỷ lệ): kéo để điều chỉnh
  - Mỗi marker có tooltip hiển thị thời gian
- **Dưới timeline — 3 panels ngang:**
  - **Goal Panel (nền `#FFF9C4` vàng nhạt):**
    - Enable toggle
    - Interval inputs: Days (number), Hours (number), Minutes (number)
    - HOẶC DateTime Property (PropertyPicker) — khi calculationMode = DATETIME_PROPERTY
    - Business Calendar (RuleReference picker)
    - Use Business Days (toggle)
    - Actions list (expandable):
      - Mỗi action: Type (dropdown), Notification Template, Recipient Type, Escalate To, Change Priority
      - "+ Add Action" button
  - **Deadline Panel (nền `#FFE0B2` cam nhạt):**
    - Tương tự Goal Panel
    - Thêm: Repeat toggle, Repeat Interval, Max Repeat Count
  - **Passed Deadline Panel (nền `#FFCDD2` đỏ nhạt):**
    - Tương tự Goal Panel

**Tab 2: Urgency**
- `initialUrgency` (Slider 0-100 + number input)
- `goalUrgencyIncrement` (Number input)
- `deadlineUrgencyIncrement` (Number input)
- `passedDeadlineUrgencyIncrement` (Number input)
- **Visual urgency chart:** Bar chart hiển thị urgency tại mỗi mốc

**Tab 3: Calendar**
- Business Calendar picker (RuleReference)
- Preview: hiển thị working hours, holidays
- Override calendar per milestone (Goal/Deadline/Passed Deadline)

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O14-C: Validation Rules

1. Ít nhất 1 milestone phải enabled (Goal, Deadline, hoặc Passed Deadline)
2. Thứ tự thời gian: Goal < Deadline < Passed Deadline
3. INTERVAL mode: interval phải > 0
4. DATETIME_PROPERTY mode: dateTimeProperty phải tồn tại
5. Repeat interval phải > 0 nếu repeatEnabled = true
6. repeatMaxCount phải ≥ 1
7. Actions: actionType bắt buộc
8. Notification template references phải tồn tại
9. Urgency values phải trong khoảng 0-100
10. Business Calendar reference phải tồn tại


---

### O15: Rule-Obj-Corr — Correspondence (Production-Ready)

**Rule Type:** `Rule-Obj-Corr`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-Corr` (Records > Process > Correspondence)
**React Component:** `<CorrespondenceDesigner />`
**Route:** `/studio/rule/Rule-Obj-Corr/{id}`

#### O15-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Corr",
  "description": "",
  "correspondenceType": "EMAIL",
  "channel": "EMAIL",
  "subject": "Case <<.pyID>> - <<.pyLabel>>: Action Required",
  "bodyTemplate": "<html><body><p>Dear <<.CustomerName>>,</p><p>Your case <<.pyID>> requires attention.</p><p>Status: <<.pyStatusWork>></p><<pega:fragment name='StandardFooter' />></body></html>",
  "bodyFormat": "HTML",
  "fromAddress": {
    "type": "PROPERTY",
    "value": ".pyFromAddress",
    "literal": null
  },
  "toAddresses": [
    {
      "id": "to-1",
      "type": "PROPERTY",
      "value": ".pyToAddress",
      "literal": null,
      "recipientType": "TO"
    }
  ],
  "ccAddresses": [],
  "bccAddresses": [],
  "replyToAddress": null,
  "attachments": [
    {
      "id": "att-1",
      "attachmentType": "CASE_ATTACHMENT",
      "category": "Correspondence",
      "fileName": null,
      "fileProperty": null,
      "generatePDF": false,
      "pdfSectionName": null
    }
  ],
  "fragments": [
    {
      "id": "frag-1",
      "name": "StandardFooter",
      "fragmentRef": "StandardEmailFooter",
      "fragmentClass": ""
    }
  ],
  "mergeFields": [
    {
      "placeholder": "<<.CustomerName>>",
      "property": ".CustomerName",
      "defaultValue": "Valued Customer",
      "format": null
    },
    {
      "placeholder": "<<.pyID>>",
      "property": ".pyID",
      "defaultValue": "",
      "format": null
    }
  ],
  "emailSettings": {
    "priority": "NORMAL",
    "requestReadReceipt": false,
    "requestDeliveryReceipt": false,
    "emailAccountRef": "DefaultEmailAccount"
  },
  "pxObjClass": "Rule-Obj-Corr"
}
```


**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `correspondenceType` | ENUM(`EMAIL`, `LETTER`, `SMS`, `PUSH_NOTIFICATION`) | Có | `EMAIL` | `pyCorrespondenceType` | Loại correspondence |
| 2 | `channel` | ENUM(`EMAIL`, `LETTER`, `SMS`, `PUSH`) | Có | `EMAIL` | `pyChannel` | Kênh gửi |
| 3 | `subject` | String | Có* | — | `pySubject` | Tiêu đề (chỉ EMAIL) |
| 4 | `bodyTemplate` | String (HTML/Text) | Có | — | `pyBody` | Nội dung template |
| 5 | `bodyFormat` | ENUM(`HTML`, `PLAIN_TEXT`) | Có | `HTML` | `pyBodyFormat` | Định dạng nội dung |
| 6 | `fromAddress.type` | ENUM(`PROPERTY`, `LITERAL`, `DATA_PAGE`) | Có | `PROPERTY` | — | Cách lấy địa chỉ gửi |
| 7 | `fromAddress.value` | String | Có | `.pyFromAddress` | `pyFromAddress` | Giá trị địa chỉ gửi |
| 8 | `toAddresses` | Array\<RecipientAddress\> | Có | — | `pyToAddresses` | Danh sách người nhận |
| 9 | `toAddresses[].recipientType` | ENUM(`TO`, `CC`, `BCC`) | Có | `TO` | — | Loại người nhận |
| 10 | `ccAddresses` | Array\<RecipientAddress\> | Không | `[]` | `pyCCAddresses` | Danh sách CC |
| 11 | `bccAddresses` | Array\<RecipientAddress\> | Không | `[]` | `pyBCCAddresses` | Danh sách BCC |
| 12 | `attachments` | Array\<Attachment\> | Không | `[]` | — | File đính kèm |
| 13 | `attachments[].attachmentType` | ENUM(`CASE_ATTACHMENT`, `GENERATED_PDF`, `STATIC_FILE`, `PROPERTY`) | Có | — | — | Loại đính kèm |
| 14 | `fragments` | Array\<Fragment\> | Không | `[]` | — | Các fragment tái sử dụng |
| 15 | `mergeFields` | Array\<MergeField\> | Không | `[]` | — | Trường merge vào template |
| 16 | `emailSettings.priority` | ENUM(`HIGH`, `NORMAL`, `LOW`) | Có | `NORMAL` | `pyPriority` | Độ ưu tiên email |
| 17 | `emailSettings.requestReadReceipt` | Boolean | Có | `false` | — | Yêu cầu xác nhận đọc |
| 18 | `emailSettings.emailAccountRef` | String | Không | `"DefaultEmailAccount"` | `pyEmailAccount` | Tài khoản email gửi |

#### O15-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là Rich Text Editor với merge field support.

**Tab 1: Message (giao diện chính — Email Composer)**

*Toolbar:*
- `correspondenceType` (Dropdown: 📧 Email / 📄 Letter / 📱 SMS / 🔔 Push)
- `channel` (Auto-set theo correspondenceType)
- `bodyFormat` (Radio: HTML / Plain Text)

*Address Section (nền `#E3F2FD`):*
- **From:** Type (Dropdown: Property / Literal / Data Page) + Value (PropertyPicker hoặc Text input)
- **To:** Bảng recipients — Type, Value, "+ Add Recipient" button
- **CC:** Bảng recipients (collapsible)
- **BCC:** Bảng recipients (collapsible)
- **Reply-To:** Type + Value (optional)

*Subject Line:*
- Text input với "Insert Merge Field" button (dropdown danh sách properties)
- Preview: hiển thị subject đã resolve merge fields

*Body Editor:*
- **Rich Text Editor (TinyMCE/CKEditor):**
  - Standard formatting toolbar (Bold, Italic, Underline, Lists, Tables, Links, Images)
  - "Insert Merge Field" button → dropdown chọn property → chèn `<<.PropertyName>>`
  - "Insert Fragment" button → RuleReference picker → chèn `<<pega:fragment name='...' />`
  - Source code view toggle (HTML)
- **Preview panel (split view):** Hiển thị email đã render với sample data

**Tab 2: Attachments**
- Bảng: Attachment Type (Dropdown), Category, File Name/Property, Generate PDF (toggle), PDF Section
- "+ Add Attachment" button
- Preview: danh sách files sẽ đính kèm

**Tab 3: Merge Fields**
- Bảng: Placeholder, Property (PropertyPicker), Default Value, Format
- "Auto-detect from Body" button — scan body template và tự tạo entries
- "+ Add Merge Field" button

**Tab 4: Settings**
- Email Priority (Dropdown: High / Normal / Low)
- Request Read Receipt (Toggle)
- Request Delivery Receipt (Toggle)
- Email Account (RuleReference picker)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O15-C: Validation Rules

1. Phải có ít nhất 1 recipient trong toAddresses
2. subject bắt buộc khi correspondenceType = EMAIL
3. bodyTemplate không được rỗng
4. Tất cả merge field placeholders trong body phải có entry tương ứng trong mergeFields
5. Fragment references phải tồn tại
6. Email account reference phải tồn tại
7. Attachment: GENERATED_PDF phải có pdfSectionName
8. Attachment: PROPERTY phải có fileProperty
9. fromAddress.value bắt buộc
10. HTML body phải valid HTML (không có unclosed tags)


---


### O16: Rule-Connect-REST — Connect REST (Production-Ready)

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration
**Pega Equivalent:** `Rule-Connect-REST` (Records > Integration-Resources > Connect REST)
**React Component:** `<ConnectRESTDesigner />`
**Route:** `/studio/rule/Rule-Connect-REST/{id}`

#### O16-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Connect-REST",
  "description": "",
  "serviceEndpoint": {
    "url": "https://api.example.com/v1/customers/{customerId}",
    "method": "GET",
    "resourcePath": "/v1/customers/{customerId}",
    "baseUrlSource": "DATA_PAGE",
    "baseUrlDataPage": "D_ServiceEndpoints",
    "baseUrlLiteral": null,
    "timeoutSeconds": 30,
    "followRedirects": true,
    "maxRetries": 3,
    "retryIntervalMs": 1000,
    "retryBackoffMultiplier": 2.0
  },
  "authentication": {
    "authType": "OAUTH2",
    "authProfileRef": "CustomerAPIAuth",
    "basicAuth": {
      "username": null,
      "passwordProperty": null
    },
    "oauth2": {
      "grantType": "CLIENT_CREDENTIALS",
      "tokenEndpoint": null,
      "clientIdProperty": ".pyClientId",
      "clientSecretProperty": ".pyClientSecret",
      "scope": "read write",
      "tokenCacheDuration": 3600
    },
    "apiKey": {
      "headerName": null,
      "keyProperty": null
    },
    "customHeaders": []
  },
  "requestConfig": {
    "contentType": "APPLICATION_JSON",
    "acceptType": "APPLICATION_JSON",
    "charset": "UTF-8",
    "headers": [
      {
        "id": "hdr-1",
        "name": "X-Correlation-ID",
        "valueType": "PROPERTY",
        "value": ".pyCorrelationId",
        "literal": null
      }
    ],
    "queryParameters": [
      {
        "id": "qp-1",
        "name": "page",
        "valueType": "LITERAL",
        "value": null,
        "literal": "1",
        "required": false
      }
    ],
    "pathParameters": [
      {
        "id": "pp-1",
        "name": "customerId",
        "valueType": "PROPERTY",
        "value": ".CustomerId",
        "literal": null,
        "required": true
      }
    ],
    "requestBody": {
      "mappingType": "DATA_TRANSFORM",
      "dataTransformRef": "MapCustomerRequest",
      "jsonTemplate": null,
      "clipboardPage": null
    }
  },
  "responseConfig": {
    "successStatusCodes": [200, 201, 204],
    "responseMapping": {
      "mappingType": "DATA_TRANSFORM",
      "dataTransformRef": "MapCustomerResponse",
      "targetPage": ".CustomerResponse",
      "jsonPath": null
    },
    "errorMapping": {
      "errorPage": ".ServiceError",
      "errorDataTransform": "MapServiceError",
      "defaultErrorMessage": "Service call failed"
    },
    "responseHeaders": [
      {
        "headerName": "X-Request-ID",
        "targetProperty": ".pyRequestId"
      }
    ]
  },
  "circuitBreaker": {
    "enabled": true,
    "failureThreshold": 5,
    "resetTimeoutSeconds": 60,
    "halfOpenRequests": 3,
    "fallbackActivity": null,
    "fallbackDataTransform": null
  },
  "sslConfig": {
    "trustStoreRef": null,
    "keyStoreRef": null,
    "verifyHostname": true,
    "allowSelfSigned": false
  },
  "loggingConfig": {
    "logRequest": true,
    "logResponse": true,
    "logHeaders": false,
    "maskSensitiveData": true,
    "tracerEnabled": true
  },
  "simulationConfig": {
    "simulationEnabled": false,
    "simulationDataPage": null,
    "simulationFile": null
  },
  "pxObjClass": "Rule-Connect-REST"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `serviceEndpoint.url` | String (URL) | Có | — | `pyURL` | URL đầy đủ (có thể chứa path params) |
| 2 | `serviceEndpoint.method` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) | Có | `GET` | `pyHTTPMethod` | HTTP method |
| 3 | `serviceEndpoint.resourcePath` | String | Có | — | `pyResourcePath` | Đường dẫn resource (sau base URL) |
| 4 | `serviceEndpoint.baseUrlSource` | ENUM(`LITERAL`, `DATA_PAGE`, `PROPERTY`, `DYNAMIC_SYSTEM_SETTING`) | Có | `DATA_PAGE` | — | Nguồn base URL |
| 5 | `serviceEndpoint.timeoutSeconds` | Integer | Có | `30` | `pyTimeout` | Timeout (giây) |
| 6 | `serviceEndpoint.maxRetries` | Integer | Có | `3` | `pyMaxRetries` | Số lần retry tối đa |
| 7 | `serviceEndpoint.retryIntervalMs` | Integer | Có | `1000` | — | Khoảng cách giữa các retry (ms) |
| 8 | `serviceEndpoint.retryBackoffMultiplier` | Decimal | Không | `2.0` | — | Hệ số backoff exponential |
| 9 | `authentication.authType` | ENUM(`NONE`, `BASIC`, `OAUTH2`, `API_KEY`, `CUSTOM_HEADER`, `CERTIFICATE`) | Có | `NONE` | `pyAuthType` | Loại xác thực |
| 10 | `authentication.authProfileRef` | String | Không | — | `pyAuthProfile` | Reference tới Authentication Profile |
| 11 | `authentication.oauth2.grantType` | ENUM(`CLIENT_CREDENTIALS`, `AUTHORIZATION_CODE`, `PASSWORD`, `JWT_BEARER`) | Có* | — | — | OAuth2 grant type |
| 12 | `authentication.oauth2.scope` | String | Không | — | — | OAuth2 scopes (space-separated) |
| 13 | `requestConfig.contentType` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`, `FORM_URLENCODED`, `MULTIPART_FORM`, `TEXT_PLAIN`) | Có | `APPLICATION_JSON` | `pyContentType` | Content-Type header |
| 14 | `requestConfig.headers` | Array\<Header\> | Không | `[]` | — | Custom HTTP headers |
| 15 | `requestConfig.queryParameters` | Array\<QueryParam\> | Không | `[]` | — | Query parameters |
| 16 | `requestConfig.pathParameters` | Array\<PathParam\> | Không | `[]` | — | Path parameters (URL template) |
| 17 | `requestConfig.requestBody.mappingType` | ENUM(`DATA_TRANSFORM`, `JSON_TEMPLATE`, `CLIPBOARD_PAGE`, `RAW`) | Có* | `DATA_TRANSFORM` | — | Cách tạo request body |
| 18 | `requestConfig.requestBody.dataTransformRef` | String | Có* | — | `pyRequestDataTransform` | Data Transform tạo request |
| 19 | `responseConfig.successStatusCodes` | Array\<Integer\> | Có | `[200, 201, 204]` | — | HTTP status codes coi là thành công |
| 20 | `responseConfig.responseMapping.dataTransformRef` | String | Có | — | `pyResponseDataTransform` | Data Transform map response |
| 21 | `responseConfig.responseMapping.targetPage` | String | Có | — | `pyTargetPage` | Clipboard page chứa response |
| 22 | `responseConfig.errorMapping.errorPage` | String | Không | `.ServiceError` | — | Page chứa error info |
| 23 | `circuitBreaker.enabled` | Boolean | Có | `true` | — | Bật circuit breaker |
| 24 | `circuitBreaker.failureThreshold` | Integer | Có | `5` | — | Số lỗi trước khi mở circuit |
| 25 | `circuitBreaker.resetTimeoutSeconds` | Integer | Có | `60` | — | Thời gian chờ trước khi thử lại |
| 26 | `loggingConfig.logRequest` | Boolean | Có | `true` | — | Log request payload |
| 27 | `loggingConfig.maskSensitiveData` | Boolean | Có | `true` | — | Mask dữ liệu nhạy cảm |
| 28 | `simulationConfig.simulationEnabled` | Boolean | Có | `false` | — | Bật chế độ simulation |

#### O16-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 8 tabs. Giao diện chính là Service Endpoint configuration.

**Tab 1: Service (giao diện chính — Endpoint Configuration)**

*Endpoint Section (nền `#E8F5E9` xanh nhạt):*
- **Method** (Dropdown với màu: 🟢 GET / 🟡 POST / 🔵 PUT / 🟠 PATCH / 🔴 DELETE / ⚪ HEAD / ⚪ OPTIONS)
- **URL** (Text input lớn, full-width, hiển thị path params highlight màu cam `{customerId}`)
- **Base URL Source** (Radio: Literal / Data Page / Property / Dynamic System Setting)
  - Nếu DATA_PAGE: DataPage picker
  - Nếu LITERAL: Text input
  - Nếu PROPERTY: PropertyPicker
- **Resource Path** (Text input, auto-extract từ URL)

*Connection Settings (collapsible):*
- Timeout (Number input + "seconds" label)
- Follow Redirects (Toggle)
- Max Retries (Number input)
- Retry Interval (Number input + "ms" label)
- Retry Backoff Multiplier (Number input)

**Tab 2: Authentication**
- `authType` (Radio cards với icon):
  - 🚫 None
  - 🔑 Basic Auth → Username (Text), Password Property (PropertyPicker)
  - 🔐 OAuth 2.0 → Grant Type (Dropdown), Token Endpoint, Client ID Property, Client Secret Property, Scope, Token Cache Duration
  - 🗝️ API Key → Header Name (Text), Key Property (PropertyPicker)
  - 📜 Certificate → Trust Store Ref, Key Store Ref
  - ⚙️ Custom Header → Bảng custom auth headers
- Authentication Profile (RuleReference picker) — override toàn bộ config trên

**Tab 3: Request**
- **Headers** (Bảng: Name, Value Type (Property/Literal), Value, "+ Add Header")
- **Query Parameters** (Bảng: Name, Value Type, Value, Required toggle, "+ Add Parameter")
- **Path Parameters** (Auto-detected từ URL template, Bảng: Name, Value Type, Value, Required)
- **Request Body** (hiển thị khi method ≠ GET/HEAD/DELETE):
  - Content Type (Dropdown)
  - Mapping Type (Radio: Data Transform / JSON Template / Clipboard Page / Raw)
  - Nếu DATA_TRANSFORM: RuleReference picker
  - Nếu JSON_TEMPLATE: JSON editor với syntax highlighting
  - Nếu CLIPBOARD_PAGE: Page name picker
  - "Test Request Body" button → preview JSON output

**Tab 4: Response**
- **Success Status Codes** (Multi-select chips: 200, 201, 202, 204, custom)
- **Response Mapping:**
  - Mapping Type (Radio: Data Transform / JSON Path / Direct)
  - Data Transform (RuleReference picker)
  - Target Page (PropertyPicker — page type)
  - JSON Path (Text input, khi dùng JSON Path mode)
- **Error Mapping:**
  - Error Page (PropertyPicker)
  - Error Data Transform (RuleReference picker)
  - Default Error Message (Text input)
- **Response Headers Capture** (Bảng: Header Name, Target Property)

**Tab 5: Resilience**
- **Circuit Breaker (nền `#FFF3E0`):**
  - Enabled (Toggle)
  - Failure Threshold (Number)
  - Reset Timeout (Number + "seconds")
  - Half-Open Requests (Number)
  - Fallback Activity (RuleReference picker)
  - Fallback Data Transform (RuleReference picker)
  - Visual circuit breaker state diagram: CLOSED → OPEN → HALF_OPEN → CLOSED

**Tab 6: Security & SSL**
- Verify Hostname (Toggle)
- Allow Self-Signed Certificates (Toggle, warning icon khi bật)
- Trust Store Reference (RuleReference picker)
- Key Store Reference (RuleReference picker)

**Tab 7: Logging & Simulation**
- **Logging:**
  - Log Request (Toggle)
  - Log Response (Toggle)
  - Log Headers (Toggle)
  - Mask Sensitive Data (Toggle)
  - Tracer Enabled (Toggle)
- **Simulation:**
  - Simulation Enabled (Toggle)
  - Simulation Data Page (DataPage picker)
  - Simulation File (File picker)
  - "Test with Simulation" button

**Tab 8: History** — Shared component

#### O16-C: Validation Rules

1. serviceEndpoint.url bắt buộc và phải là valid URL pattern
2. serviceEndpoint.method bắt buộc
3. Path parameters trong URL phải có mapping tương ứng trong pathParameters
4. authentication: nếu authType ≠ NONE, phải có config tương ứng
5. OAuth2: tokenEndpoint bắt buộc khi grantType = CLIENT_CREDENTIALS
6. Request body mapping bắt buộc khi method = POST/PUT/PATCH
7. Response mapping data transform reference phải tồn tại
8. Response target page phải tồn tại
9. Circuit breaker: failureThreshold phải > 0
10. Circuit breaker: resetTimeoutSeconds phải > 0
11. Timeout phải > 0 và ≤ 300 seconds
12. Max retries phải ≥ 0 và ≤ 10
13. Success status codes phải trong khoảng 100-599


---


---

### O16: Rule-Obj-Property — Property (Production-Ready)

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Data Model
**Pega Equivalent:** `Rule-Obj-Property` (Records > Data Model > Property)
**React Component:** `<PropertyDesigner />`
**Route:** `/studio/rule/Rule-Obj-Property/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Property Designer — General Tab (Date type, Advanced mode):**

![Property Designer — General tab (Date type) hiển thị Property type, Data access (Manual/Automatic), Display and validation (UI Control: pxDateTime)](../../../screenshots/property-rule-general-tab-advanced-mode.png)

*Hình: Property Designer — General tab cho kiểu Date (ReportingDeadline). Hiển thị: Property type = Date, Data access (2 radio: Manual / Automatic), Display and validation (UI Control: pxDateTime, Parameters collapsible, Table type: None)*

> **Property Designer — Advanced Tab:**

![Property Designer — Advanced tab hiển thị Validation, Security checkboxes, Optimized for classes, Property qualifiers](../../../screenshots/property-rule-advanced-tab.png)

*Hình: Property Designer — Advanced tab. Hiển thị: Validation (Expected length, Override sort function, Access when, Edit input, Use validate, Column inclusion dropdown), Security (4 checkboxes: Cannot be declarative target, Cannot be included as input field, Allow use as reference property in activities, Cannot be localized in UI controls + Declarative network button), Optimized for classes, Property qualifiers table*

> **Property Designer — Specifications Tab:**

![Property Designer — Specifications tab hiển thị bảng Name, Case type, Short description](../../../screenshots/property-rule-specifications-tab.png)

*Hình: Property Designer — Specifications tab. Bảng với columns: Name, Case type, Short description. Tab này CHỈ có cho scalar types (Text, Integer, Date...), KHÔNG có cho Page types*

> **Property Designer — History Tab:**

![Property Designer — History tab hiển thị Documentation, Custom fields, History details](../../../screenshots/property-rule-history-tab.png)

*Hình: Property Designer — History tab. Hiển thị: Documentation (Description, Usage), Custom fields table (Name/Value/Type), History details (Last added by, Last updated by, Last moved by với Operator ID, Operator name, Date, System ID)*

> **Property Designer — Integer Type:**

![Property Designer — General tab (Integer type) hiển thị Property type = Integer, UI Control = pxInteger](../../../screenshots/property-integer-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Integer (NumberOfEntitiesConsolidated). Property type = Integer, UI Control = pxInteger, Table type = None*

> **Property Designer — Text Type:**

![Property Designer — General tab (Text type) hiển thị Property type = Text, UI Control = pxTextInput](../../../screenshots/property-text-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Text (PeriodDescription). Property type = Text, UI Control = pxTextInput, Table type = None*

> **Property Designer — TrueFalse/Boolean Type:**

![Property Designer — General tab (TrueFalse type) hiển thị Property type = TrueFalse, UI Control = pxCheckbox](../../../screenshots/property-boolean-general-tab.png)

*Hình: Property Designer — General tab cho kiểu TrueFalse (EliminationRequired). Property type = TrueFalse, UI Control = pxCheckbox, Parameters section*

> **Property Designer — Decimal/Currency Type:**

![Property Designer — General tab (Decimal/Currency type) hiển thị Property type = Decimal, UI Control = pxCurrency](../../../screenshots/property-decimal-currency-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Decimal dùng làm Currency (ReconciledAmount). Property type = Decimal, UI Control = pxCurrency. Lưu ý: Simplified mode hiển thị "Currency" nhưng thực chất là Decimal + pxCurrency UI control*

> **Property Designer — Single Page Type:**

![Property Designer — General tab (Single Page type) hiển thị Page definition = Work-, Data access 3 radio options](../../../screenshots/property-page-single-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Single Page (pyWorkPage trên History-Work-). Property type = Single Page, Page definition = Work-, Data access có 3 radio: Manual / Refer to a data page / Copy data from a data page. KHÔNG có Display and validation section*

> **Property Designer — Page List Type (Advanced mode):**

![Property Designer — General tab (Page List type) hiển thị Page definition, Data access, Data Page reference, Parameters](../../../screenshots/property-pagelist-general-tab-advanced-mode.png)

*Hình: Property Designer — General tab cho kiểu Page List (pyAttachments trên Work-). Property type = Page List, Page definition = Link-Attachment, Data access = "Refer to a data page" (selected), checkbox "Load each page individually", Data Page = D_AttachmentList, Parameters (LinkRefFrom = .pzInsKey, IncludeDocAttachments), checkbox "Save parameters with this property for access on reopen"*

> **Property Designer — Page List Type (Simplified mode — hiển thị "Query"):**

![Property Designer — Simplified mode hiển thị Type = Query, Options = List of records, Data page = D_AttachmentList](../../../screenshots/property-query-general-tab-simple.png)

*Hình: Property Designer — Simplified mode cho Page List (pyAttachments). Hiển thị Type = "Query", Options = "List of records", Data page = D_AttachmentList, Parameters (LinkRefFrom = Field/Instance Handle Key, IncludeDocAttachments = Constant). Lưu ý: "Query" là cách simplified mode hiển thị Page List khi Data access = "Refer to a data page"*

> **Property Designer — Page Group Type (Simplified mode):**

![Property Designer — Simplified mode hiển thị Type = Page Group, Selected type = Case, Target type = Party Information](../../../screenshots/property-pagegroup-general-tab-simple.png)

*Hình: Property Designer — Simplified mode cho Page Group (pyWorkParty trên Work-). Hiển thị Type = Page Group, Selected type = Case → Target type = Party Information. Có link "Convert to advance configuration" và section "Advanced" collapsible*

> **Property Designer — Page Group Type (Advanced mode):**

![Property Designer — Advanced mode hiển thị Property type = Page Group, Page definition = Data-Party](../../../screenshots/property-pagegroup-general-tab-advanced-mode.png)

*Hình: Property Designer — Advanced mode cho Page Group (pyWorkParty trên Work-). Property type = Page Group, Page definition = Data-Party. Chỉ có 3 tabs: General, Advanced, History. KHÔNG có Data access section, KHÔNG có Display and validation section — General tab rất đơn giản*

#### O16-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Property",
  "propertyName": "ReportingDeadline",
  "label": "Reporting Deadline",
  "description": "Deadline date for finalizing submissions in this reporting period.",
  "usage": "",
  "appliesTo": "MyOrg-Financial_2-Data-ReportingPeriod",
  "ruleSet": "Financial_2",
  "propertyType": "Date",
  "propertyMode": "SingleValue",

  "dataAccess": {
    "mode": "MANUAL",
    "linkedClassRef": null,
    "linkedPropertyRef": null,
    "description": "At run time, the user adds data to this property through the UI. Data transforms and other rules may be required to support this workflow."
  },

  "displayAndValidation": {
    "uiControl": "pxDateTime",
    "uiControlParameters": {},
    "tableType": "None",
    "tableTypeConfig": null
  },

  "advancedConfig": {
    "expectedLength": null,
    "overrideSortFunction": null,
    "accessWhen": null,
    "editInput": null,
    "useValidate": null,
    "columnInclusion": null
  },

  "security": {
    "cannotBeDeclarativeTarget": false,
    "cannotBeIncludedAsInputField": false,
    "allowUseAsReferencePropertyInActivities": false,
    "cannotBeLocalizedInUIControls": false,
    "declarativeNetwork": null
  },

  "optimizedForClasses": [
    "MyOrg-Financial_2-Data-ReportingPeriod"
  ],

  "propertyQualifiers": [
    {
      "qualifier": "none",
      "value": ""
    }
  ],

  "additionalInfo": null,

  "specifications": [],

  "history": {
    "lastAddedBy": {
      "operatorId": "duc.nguyen.10@fecredit.com.vn",
      "operatorName": "Duc Nguyen",
      "date": "2026-03-05T11:22:30-05:00",
      "systemId": "pega"
    },
    "lastUpdatedBy": {
      "operatorId": "duc.nguyen.10@fecredit.com.vn",
      "operatorName": "Duc Nguyen",
      "date": "2026-03-05T11:22:30-05:00",
      "systemId": "pega"
    },
    "lastMovedBy": null
  },

  "customFields": [],

  "pxObjClass": "Rule-Obj-Property"
}
```

#### O16-B: Property Types & UI Control Mapping

Pega hỗ trợ nhiều kiểu Property, mỗi kiểu có UI Control mặc định khác nhau:

| Property Type | Pega Type Label | Default UI Control | Java Mapping | JSONB Value Type | Ghi chú |
|---|---|---|---|---|---|
| Text | Text | `pxTextInput` | `String` | `string` | |
| Text (multi-line) | Text | `pxTextArea` | `String` | `string` | UI Control thay đổi |
| Integer | Integer | `pxInteger` | `Integer` / `Long` | `number` | |
| Decimal | Decimal | `pxNumber` | `BigDecimal` | `number` | |
| Decimal (Currency) | Decimal | `pxCurrency` | `BigDecimal` | `number` | Simplified mode hiển thị "Currency", thực chất là Decimal + pxCurrency UI control |
| Date | Date only | `pxDateTime` | `LocalDate` | `string (ISO)` | |
| DateTime | Date & Time | `pxDateTime` | `LocalDateTime` | `string (ISO)` | |
| Time | Time only | `pxDateTime` | `LocalTime` | `string (ISO)` | |
| TrueFalse | Boolean | `pxCheckbox` | `Boolean` | `boolean` | |
| Identifier | Identifier | `pxTextInput` | `String` | `string` | |
| Password | Password | `pxPassword` | `String` | `string` | |
| Single Page | Embedded page | N/A | `Map<String,Object>` | `object` | Có Page definition + Data access (3 options) |
| Page List | Page List | N/A | `List<Map<String,Object>>` | `array` | Có Page definition + Data access (3 options) + Load individually checkbox |
| Page Group | Page Group | N/A | `Map<String,Map<String,Object>>` | `object` | Chỉ có Page definition, KHÔNG có Data access section |
| Value List | Value List | N/A | `List<String>` | `array` | |
| Value Group | Value Group | N/A | `Map<String,String>` | `object` | |

**Lưu ý quan trọng từ Pega Dev Studio:**
- **Currency** không phải kiểu riêng — nó là `Decimal` với UI Control = `pxCurrency`. Simplified mode hiển thị label "Currency" nhưng advanced mode cho thấy Property type = Decimal.
- **Query** trong simplified mode là cách hiển thị Page List/Page Group khi Data access = "Refer to a data page". Advanced mode cho thấy kiểu thực sự (Page List hoặc Page Group).
- **Page types** (Single Page, Page List, Page Group) có `Page definition*` field bắt buộc — chỉ định class reference cho embedded object.
- **Page Group** KHÔNG có section "Data access" trong General tab (khác với Single Page và Page List).
- **Page List** có thêm checkbox "Load each page in this page list individually" và "Save parameters with this property for access on reopen".

#### O16-C: Property Modes

| Mode | Pega Label | Description |
|---|---|---|
| `SingleValue` | Single Value | Một giá trị duy nhất |
| `ValueList` | Value List | Danh sách giá trị đơn giản (ordered) |
| `ValueGroup` | Value Group | Map key-value đơn giản |
| `Page` | Page | Embedded object (single) |
| `PageList` | Page List | Danh sách embedded objects |
| `PageGroup` | Page Group | Map key → embedded object |

#### O16-D: Table Type Options (Display and Validation)

Dropdown "Table type" trong phần Display and validation cho phép cấu hình nguồn dữ liệu cho dropdown/picklist:

| Table Type | Description | Config Fields |
|---|---|---|
| `None` | Không có danh sách giá trị | — |
| `Local List` | Danh sách giá trị cố định trong rule | `localListValues: [{value, label}]` |
| `Field Value` | Lấy từ Field Value rules | `fieldValueClass`, `fieldValueProperty` |
| `Class Key Value` | Lấy từ class key | `classKeyValueClass` |
| `Remote List` | Lấy từ data source bên ngoài | `remoteListConfig` |
| `Prompt List` | Hiển thị prompt cho user chọn | `promptListConfig` |
| `Data page` | Lấy từ Data Page | `dataPageName`, `dataPageValueProperty`, `dataPageDisplayProperty` |

#### O16-E: Data Access Modes

Data access configuration phụ thuộc vào Property Type:

**Scalar types (Text, Integer, Decimal, Date, DateTime, Time, TrueFalse, Identifier, Password):**

| Mode | Label | Description |
|---|---|---|
| `MANUAL` | Manual | User nhập dữ liệu qua UI. Data transforms và rules hỗ trợ workflow. |
| `AUTO_LINKED` | Automatic reference to class instance (linked) | Tự động tham chiếu đến class instance. Property được link tới data source. |

**Page types (Single Page, Page List) — 3 radio options:**

| Mode | Label | Description |
|---|---|---|
| `MANUAL` | Manual | User nhập dữ liệu qua UI. Data transforms và rules hỗ trợ workflow. |
| `REFER_DATA_PAGE` | Refer to a data page | Khi data page parameters thay đổi và reference tới non-parameter value, system load data page mới. Reads/writes xảy ra trên data page mới. |
| `COPY_DATA_PAGE` | Copy data from a data page | Copy dữ liệu từ data page vào property. Sau khi copy, property độc lập với data page. |

**Page List specific options (khi Data access = REFER_DATA_PAGE hoặc COPY_DATA_PAGE):**
- `loadIndividually` (Boolean) — "Load each page in this page list individually"
- `dataPageRef` (String, Required) — Reference tới Data Page
- `parameters` (Array) — Danh sách parameters truyền vào Data Page, mỗi parameter có:
  - `name` (String) — Tên parameter
  - `sourceType` (ENUM: `CONSTANT`, `FIELD`) — Nguồn giá trị
  - `value` (String) — Giá trị constant hoặc property reference
- `saveParametersOnReopen` (Boolean) — "Save parameters with this property for access on reopen"

**Page Group — KHÔNG có Data access section:**
- Page Group chỉ có `Page definition*` field
- Không hiển thị radio buttons Manual/Refer/Copy
- Dữ liệu được quản lý hoàn toàn qua code (Data Transform, Activity)


#### O16-F: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** Property rule có 3 hoặc 4 tabs tùy thuộc vào Property Type:
- Scalar types (Text, Integer, Decimal, Date, TrueFalse, etc.): **4 tabs** — General, Advanced, Specifications, History
- Page types (Single Page, Page List, Page Group): **3 tabs** — General, Advanced, History (KHÔNG có Specifications tab)

**Simplified vs Advanced Mode:**
- Pega mặc định hiển thị Property ở **Simplified mode** (giao diện đơn giản hóa)
- Link "Convert to advance configuration" ở đầu General tab cho phép chuyển sang **Advanced mode**
- Advanced mode hiển thị đầy đủ tất cả fields và options
- Simplified mode ẩn nhiều chi tiết, hiển thị dạng tóm tắt (VD: Currency thay vì Decimal + pxCurrency, Query thay vì Page List + Data Page reference)

---

**Tab 1: General — Scalar Types (Text, Integer, Decimal, Date, DateTime, Time, TrueFalse, Identifier, Password)**

*Section 1: Property type*
- **Property type label** (Read-only text, VD: "Text", "Integer", "Date", "TrueFalse", "Decimal")

*Section 2: Data access*
- **Radio group** (2 options):
  - ○ Manual — "At run time, the user adds data to this property through the UI. Data transforms and other rules may be required to support this workflow."
  - ○ Automatic reference to class instance (linked)
- Khi chọn "Automatic": hiển thị thêm Class reference picker và Property reference picker

*Section 3: Display and validation*
- **UI Control** (Dropdown/Text, VD: `pxDateTime`, `pxInteger`, `pxTextInput`, `pxCheckbox`, `pxCurrency`, `pxNumber`)
- **Parameters** (Collapsible section — click "Advanced" để bung ra):
  - Danh sách key-value parameters cho UI control
  - VD: Date format, min/max values, placeholder text
- **Table type** (Dropdown: None / Local List / Field Value / Class Key Value / Remote List / Prompt List / Data page)
  - Khi chọn khác "None": hiển thị thêm config fields tương ứng (xem O16-D)

---

**Tab 1: General — Single Page Type**

*Section 1: Property type*
- **Property type label**: "Single Page"
- **Page definition*** (Text input + class picker button) — Class reference cho embedded object (VD: "Work-", "Data-Party")

*Section 2: Data access*
- **Radio group** (3 options — khác với scalar types):
  - ○ Manual — "At run time, the user adds data to this property through the UI. Data transforms and other rules may be required to support this workflow."
  - ○ Refer to a data page — "When data page parameters change and a reference to a non-parameter value is made, the system loads a new data page. Reads from and writes to the property occur on the new data page."
  - ○ Copy data from a data page
- Khi chọn "Refer to a data page" hoặc "Copy data from a data page":
  - **Data Page** (Text input + picker, Required) — Reference tới Data Page rule
  - **Parameters** section — Bảng parameters truyền vào Data Page

**Lưu ý:** Single Page KHÔNG có section "Display and validation" (không có UI Control, Table type)

---

**Tab 1: General — Page List Type**

*Section 1: Property type*
- **Property type label**: "Page List"
- **Page definition*** (Text input + class picker button) — Class reference (VD: "Link-Attachment", "Data-Party")

*Section 2: Data access*
- **Radio group** (3 options — giống Single Page):
  - ○ Manual
  - ○ Refer to a data page (checked trong ví dụ pyAttachments)
  - ○ Copy data from a data page
- Khi chọn "Refer to a data page":
  - Description text: "When data page parameters change and a reference to a non-parameter value is made, the system loads a new data page. Reads from and writes to the property occur on the new data page."
  - ☐ **Load each page in this page list individually** (Checkbox)
  - **Data Page:** (Text input + picker, Required) — VD: "D_AttachmentList"
  - Class reference label hiển thị bên cạnh Data Page input (VD: "Link-Attachment")
  - **Parameters** section (heading level 2):
    - Bảng parameters, mỗi row gồm:
      - Parameter name (Text, VD: "LinkRefFrom") + tooltip icon với mô tả
      - Value input (Text input + picker) — VD: ".pzInsKey"
    - Mỗi parameter có thể là Constant hoặc Field (dropdown trong simplified mode)
  - ☐ **Save parameters with this property for access on reopen** (Checkbox)

**Lưu ý:** Page List KHÔNG có section "Display and validation"

---

**Tab 1: General — Page Group Type**

*Section 1: Property type*
- **Property type label**: "Page Group"
- **Page definition*** (Text input + class picker button) — Class reference (VD: "Data-Party")

**KHÔNG có Section 2 (Data access)** — Page Group không hiển thị Data access options

**KHÔNG có Section 3 (Display and validation)** — Page Group không có UI Control hay Table type

**Lưu ý:** Page Group General tab rất đơn giản — chỉ có Property type label và Page definition field.

---

**Tab 2: Advanced (Chung cho tất cả Property types)**

*Section 1: Validation*
- **Expected length** (Number input) — Độ dài dự kiến
- **Override sort function** (Text input) — Override hàm sort
- **Access when** (Text input + When rule picker) — Điều kiện truy cập
- **Edit input** (Text input + Edit Input rule picker) — Rule xử lý input
- **Use validate** (Text input + Edit Validate rule picker) — Rule validate
- **Column inclusion** (Dropdown: Required / Recommended / Optional / No) — Mức độ bao gồm trong reporting columns

*Section 2: Security (4 checkboxes)*
- ☐ Cannot be declarative target
- ☐ Cannot be included as input field
- ☐ Allow use as reference property in activities
- ☐ Cannot be localized in UI controls
- **Declarative network** (Button) — Mở diagram declarative network

*Section 3: Optimized for classes*
- Danh sách classes mà property được tối ưu hóa cho (VD: "MyOrg-Financial_2-Data-ReportingPeriod")

*Section 4: Property qualifiers*
- Bảng: Qualifier (Text) | Value (Text)
- Cho phép thêm metadata qualifiers cho property

*Section 5: Additional info*
- Text area cho thông tin bổ sung

---

**Tab 3: Specifications (CHỈ có cho Scalar types — KHÔNG có cho Page types)**

- Bảng với columns:
  - **Name** (Text)
  - **Case type** (Text)
  - **Short description** (Text)
- Cho phép liên kết property với các specifications/requirements
- Bảng có thể rỗng

---

**Tab 3/4: History (Chung cho tất cả Property types — tab cuối cùng)**

*Section 1: Documentation*
- **Description** (Text area) — Mô tả property
- **Usage** (Text area) — Hướng dẫn sử dụng

*Section 2: Custom fields*
- Bảng: Name | Value | Type
- Cho phép thêm custom metadata fields

*Section 3: History details*
- **Last added by:**
  - Operator ID (Text, VD: "duc.nguyen.10@fecredit.com.vn")
  - Operator name (Text, VD: "Duc Nguyen")
  - Date (DateTime, VD: "03/05/2026 11:22:30 AM EST")
  - System ID (Text, VD: "pega")
- **Last updated by:** (same fields as above)
- **Last moved by:** (same fields, có thể null)
- **View full history** (Button) — Mở full history log


#### O16-G: Validation Rules

1. `propertyName` bắt buộc, phải là valid Java identifier (bắt đầu bằng chữ cái, không có ký tự đặc biệt ngoài underscore)
2. `propertyType` bắt buộc, phải thuộc ENUM: Text, Integer, Decimal, Date, DateTime, Time, TrueFalse, Identifier, Password, SinglePage, PageList, PageGroup, ValueList, ValueGroup
3. `appliesTo` bắt buộc — phải là class reference hợp lệ (tồn tại trong hệ thống)
4. `propertyMode` phải tương thích với `propertyType`:
   - SingleValue: tất cả scalar types
   - ValueList/ValueGroup: chỉ scalar types
   - Page/PageList/PageGroup: chỉ Page types
5. Page types (SinglePage, PageList, PageGroup): `pageDefinition` bắt buộc — phải là class reference hợp lệ
6. Scalar types: `uiControl` bắt buộc — phải là UI control hợp lệ cho kiểu dữ liệu
7. Data access mode `REFER_DATA_PAGE` hoặc `COPY_DATA_PAGE`: `dataPageRef` bắt buộc — Data Page phải tồn tại
8. Data Page parameters: tất cả required parameters của Data Page phải có giá trị
9. `tableType` khác "None": phải có config tương ứng (localListValues cho Local List, fieldValueClass cho Field Value, etc.)
10. `columnInclusion` phải thuộc ENUM: Required, Recommended, Optional, No (hoặc null)
11. `accessWhen` nếu có: phải là When rule reference hợp lệ
12. `editInput` nếu có: phải là Edit Input rule reference hợp lệ
13. `useValidate` nếu có: phải là Edit Validate rule reference hợp lệ
14. `expectedLength` nếu có: phải > 0
15. `optimizedForClasses`: mỗi entry phải là class reference hợp lệ
16. Page Group: KHÔNG được có `dataAccess` configuration (Page Group không hỗ trợ Data access)
17. Property name không được trùng với property khác trong cùng class (unique constraint trên appliesTo + propertyName)



## PHẦN A: DANH MỤC ĐẦY ĐỦ CÁC LOẠI RULE (Rule Types Catalog)

![Dev Studio — Records Panel — SysAdmin and Technical categories mở rộng](../../../screenshots/125-records-sysadmin-technical-expanded.png)

> **Tham khảo Pega Infinity '25:** Dev Studio Records Panel hiển thị 16 nhóm Rule chính, mỗi nhóm mở rộng ra danh sách Rule Types chi tiết.

![Dev Studio — Records Panel hiển thị 16 nhóm Rule Categories](../../../screenshots/08-dev-studio-records-panel.png)

*Hình: Dev Studio Records Panel — Danh mục 16 nhóm Rule chính trong Pega Infinity '25*

---

### Yêu Cầu A1: Kiến Trúc Rule Meta-Model Tổng Quát

**User Story:** Là một Platform Architect, tôi muốn hệ thống lưu trữ tất cả Rule dưới dạng JSONB schema-less trong một bảng duy nhất, để có thể mở rộng loại Rule mới mà không cần thay đổi schema database.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL lưu trữ tất cả 158 loại Rule trong một bảng `rules` với cấu trúc: `id` (UUID), `rule_type` (VARCHAR), `name` (VARCHAR), `applies_to` (VARCHAR), `version` (VARCHAR), `status` (VARCHAR), `content` (JSONB), `tenant_id` (UUID), `created_by` (VARCHAR), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).
2. THE BPM_Platform SHALL phân loại 158 loại Rule thành 28 nhóm chủ đề kỹ thuật theo cấu trúc được định nghĩa trong tài liệu Rule Meta-Models.
3. WHEN một Rule mới được tạo, THE BPM_Platform SHALL validate JSON payload của trường `content` theo schema tương ứng với `rule_type` trước khi lưu.
4. THE BPM_Platform SHALL hỗ trợ versioning cho mỗi Rule với format `MM.mm.pp` (Major.Minor.Patch).
5. WHEN một Rule được cập nhật, THE BPM_Platform SHALL tạo version mới thay vì ghi đè version cũ.
6. THE BPM_Platform SHALL hỗ trợ 4 trạng thái Rule: `DRAFT`, `CHECKED_IN`, `LOCKED`, `AVAILABLE`.

---

### Yêu Cầu A2: Nhóm 1 — Process & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa luồng xử lý nghiệp vụ bằng các Rule về Process, để tự động hóa quy trình từ đầu đến cuối.

> **Tham khảo Pega:** Nhóm Process trong Dev Studio chứa 15 loại Rule con (Flow, FlowAction, Activity...).

![Dev Studio — Process category mở rộng hiển thị 15 sub-types](../../../screenshots/09-dev-studio-records-process-expanded.png)

*Hình: Dev Studio Records — Nhóm Process mở rộng với 15 loại Rule con*

> **Tham khảo Pega — Flow Designer Canvas:**

![Flow Designer — Sơ đồ BPMN với các Shape và Connectors](../../../screenshots/75-flow-designer-detail.png)

*Hình: Flow Designer — Sơ đồ luồng BPMN hiển thị các Shape (Start, Assignment, Decision, End) với Connectors trên canvas kéo thả*

> **Tham khảo Pega — Flow Instance List:**

![Dev Studio — Danh sách Flow instances (8 trang)](../../../screenshots/35-flow-instance-list.png)

*Hình: Flow Instance List — Danh sách các Flow rules với cột Applies To, Purpose, RuleSet:Version*

> **Tham khảo Pega — Activity Designer:**

![Activity Designer — pxExecuteAgent (Pega-GenAI) với Parameters table](../../../screenshots/45-activity-designer-forced.png)

*Hình: Activity Designer — Rule "pxExecuteAgent" hiển thị: Description, Parameters table (Name, ID, Data type, Required)*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Flow` — Sơ đồ luồng BPMN với các Shape (Start, End, Assignment, Decision, Fork, Join, SubProcess, Utility, Notify, Wait) và Connector, lưu trữ tọa độ canvas để hiển thị trực quan trên Flow Designer.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-FlowAction` — Hành động trong Assignment, bao gồm Section hiển thị, pre/post processing (Data Transform, Activity), và danh sách Action Buttons (Submit, Reject, Save).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Activity` — Mã xử lý tuần tự với danh sách Steps, mỗi Step gọi một method (Property-Set, Obj-Save, Connect-REST...) với tham số, điều kiện When Rule, và Jump Condition khi có exception.

---

### Yêu Cầu A3: Nhóm 2 — User Interface / Constellation DX (2 Rule Types)

**User Story:** Là một UI Designer, tôi muốn định nghĩa giao diện người dùng bằng metadata, để tạo form và layout mà không cần viết code React thủ công.

> **Tham khảo Pega — Section Instance List:**

![Dev Studio — Danh sách Section instances (188 trang)](../../../screenshots/38-section-instance-list.png)

*Hình: Section Instance List — 188 trang Section rules, bao gồm các Section cho form layout, review screens, và UI components*

> **Tham khảo Pega — Section Designer:**

![Section Designer — Design tab với layout và field controls](../../../screenshots/73-section-designer-design-tab.png)

*Hình: Section Designer — Tab Design hiển thị layout editor với các field controls, cho phép kéo thả để tạo form UI*

> **Tham khảo Pega — Harness Instance List:**

![Dev Studio — Danh sách Harness instances (14 trang)](../../../screenshots/46-harness-instance-list.png)

*Hình: Harness Instance List — 14 trang Harness rules với các loại Purpose: Perform, Review, pyCreate. Harness là container UI bao bọc Section để tạo thành màn hình hoàn chỉnh*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Section` — Cấu trúc Form/Layout với rootLayout chứa các children (Field, Group, Layout), mỗi Field có control type (TextInput, DatePicker, Dropdown...), propertyReference, label, required, readOnly, và validationRule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Harness` — Khung bao bọc màn hình View với type (PERFORM, REVIEW, CONFIRM, NEW), scripts, stylesheets, và content trỏ đến Section chính.

---

### Yêu Cầu A4: Nhóm 3 — Core Data Model (3 Rule Types)

**User Story:** Là một Data Architect, tôi muốn định nghĩa mô hình dữ liệu bằng metadata, để quản lý class hierarchy và property definitions một cách linh hoạt.

> **Tham khảo Pega — Class Instance List & Definition:**

![Dev Studio — Danh sách Class instances](../../../screenshots/21-class-instance-list.png)

*Hình: Class Instance List — Danh sách các Class definitions với cột Class Name, Description, Pattern, Directed Inheritance*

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

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Class` — Khai báo thực thể với className, classType (ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE), inheritsFrom, directedInheritance, keys, và description.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Property` — Trường dữ liệu với propertyName, appliesTo, dataType (TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE, PAGE_LIST, PAGE_GROUP, IDENTIFIER, PASSWORD, BINARY), uiControl, tableType, maxLength, và defaultValue.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Pages` — Data Virtualization (Data Pages) với structure (PAGE, PAGE_LIST), objectClass, scope (THREAD, REQUESTOR, NODE), refreshStrategy, và dataSource (REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION).

---

### Yêu Cầu A5: Nhóm 4 — Decision & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa logic quyết định bằng bảng, cây, và biểu thức, để tách biệt business rules khỏi code.

> **Tham khảo Pega:** Nhóm Decision trong Dev Studio chứa 18 loại Rule con (DecisionTable, DecisionTree, When, Expressions...).

![Dev Studio — Decision category mở rộng hiển thị 18 decision rule types](../../../screenshots/12-dev-studio-records-decision-expanded.png)

*Hình: Dev Studio Records — Nhóm Decision mở rộng với 18 loại Rule con*

> **Tham khảo Pega — Decision Table Instance List & Designer:**

![Dev Studio — Danh sách Decision Table instances](../../../screenshots/29-decision-table-instance-list.png)

*Hình: Decision Table Instance List — Danh sách các Decision Table rules*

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

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-DecisionTable` — Bảng quyết định với evaluationStrategy (FIRST_HIT, ALL_HITS, WEIGHTED), conditions (column, operator, type), resultsColumn, rows, và defaultReturn.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-When` — Quy tắc Boolean với logicString (A AND B OR C) và conditions map, mỗi condition có property, operator, và value.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Expressions` — Tính toán tự động với targetProperty, calculationContext (FORWARD_CHAINING, BACKWARD_CHAINING), và expression string.

---

### Yêu Cầu A6: Nhóm 5 — Integration Connectors (2 Rule Types cốt lõi + 12 mở rộng)

**User Story:** Là một Integration Architect, tôi muốn định nghĩa kết nối tới hệ thống bên ngoài bằng metadata, để cấu hình tích hợp mà không cần viết code Java cho mỗi endpoint.

> **Tham khảo Pega — Connect REST Instance List:**

![Dev Studio — Danh sách Connect REST instances](../../../screenshots/40-connect-rest-instance-list.png)

*Hình: Connect REST Instance List — Danh sách các Connect REST rules với cột Applies To, Connector Name, Service URL, Method*

> **Tham khảo Pega — Connect REST Designer:**

![Connect REST Designer — Service tab với URL, Method, Authentication](../../../screenshots/69-connect-rest-service-tab-v2.png)

*Hình: Connect REST Designer — Tab Service hiển thị: Service URL, HTTP Method, Authentication Profile, Request/Response mapping*

> **Tham khảo Pega — Integration Connectors mở rộng:**

![Dev Studio — Danh sách Connect SQL instances](../../../screenshots/215-connect-sql-instance-list.png)

*Hình: Connect SQL Instance List — Danh sách các Connect SQL rules (truy vấn DB ngoài)*

![Dev Studio — Danh sách Connect SAP instances](../../../screenshots/213-connect-sap-instance-list.png)

*Hình: Connect SAP Instance List — Danh sách các Connect SAP rules (BAPI call)*

![Dev Studio — Danh sách Connect JMS instances](../../../screenshots/209-connect-jms-instance-list.png)

*Hình: Connect JMS Instance List — Danh sách các Connect JMS rules (Java Message Service)*

![Dev Studio — Danh sách Connect MQ instances](../../../screenshots/211-connect-mq-instance-list.png)

*Hình: Connect MQ Instance List — Danh sách các Connect MQ rules (IBM MQ)*

![Dev Studio — Danh sách Kafka instances](../../../screenshots/134-kafka-instance-list.png)

*Hình: Kafka Instance List — Danh sách các Kafka rules*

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

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-REST` — Kết nối REST API với serviceURL, method (GET/POST/PUT/DELETE), authenticationProfile, request mapping (headers, bodyType, mapFrom), response mapping (mapTo, errorHandling với timeout và fallback).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Service-REST` — Expose REST API ra bên ngoài với servicePackage, serviceVersion, serviceName, method, primaryPageClass, executionActivity, và requestHeaders mapping.
3. THE BPM_Platform SHALL hỗ trợ 12 loại Connector mở rộng: `Rule-Connect-SQL` (truy vấn DB ngoài), `Rule-Connect-SAP` (BAPI call), `Rule-Connect-File` (đọc/ghi file), `Rule-Connect-HTTP` (HTTP generic), `Rule-Connect-CMIS` (Content Management), `Rule-Connect-EJB` (Enterprise JavaBeans), `Rule-Connect-Java` (gọi Java class trực tiếp), `Rule-Connect-HBase`, `Rule-Connect-Cassandra`, `Rule-Connect-OData`, `Rule-Connect-JMS` (Java Message Service), `Rule-Connect-MQ` (IBM MQ), `Rule-Connect-dotNet` (gọi .NET assembly), `Rule-Connect-Kafka` (Kafka producer).
4. WHEN một Connector được thực thi, THE BPM_Platform SHALL áp dụng Resilience4j patterns: Circuit Breaker (failureRateThreshold 50%), Retry (maxAttempts 3), và TimeLimiter (timeout 10s) theo cấu hình của từng Connector.

---

### Yêu Cầu A7: Nhóm 6 — Background Processing & DevOps (2 Rule Types)

**User Story:** Là một System Administrator, tôi muốn lên lịch và quản lý các tác vụ nền, để tự động hóa các công việc định kỳ và xử lý hàng đợi bất đồng bộ.

> **Tham khảo Pega — Agent Schedule & Queue Processor:**

![Dev Studio — Danh sách Agent Schedule instances](../../../screenshots/123-agent-schedule-instance-list.png)

*Hình: Agent Schedule Instance List — Danh sách các Agent Schedule rules*

![Agent Schedule Designer — Detail](../../../screenshots/124-agent-schedule-designer-detail.png)

*Hình: Agent Schedule Designer — Hiển thị schedule configuration, execution context, và activity reference*

![Dev Studio — Danh sách Job Scheduler instances](../../../screenshots/135-job-scheduler-instance-list.png)

*Hình: Job Scheduler Instance List — Danh sách các Job Scheduler rules*

![Dev Studio — Danh sách Queue Processor instances](../../../screenshots/133-queue-processor-instance-list.png)

*Hình: Queue Processor Instance List — Danh sách các Queue Processor rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Async-JobScheduler` — Định tuyến định kỳ với schedule (CRON expression), executionContext (accessGroup), activity tham chiếu, và nodeClassification để chỉ định node xử lý.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Async-QueueProcessor` — Hàng đợi bất đồng bộ với queueType (STANDARD, PRIORITY), maxRetries, delayBetweenRetries (FIXED, EXPONENTIAL), activity xử lý, và dlqActivity (Dead Letter Queue handler).

---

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

---

### Yêu Cầu A9: Nhóm 8 — Reporting & Analytics (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa báo cáo bằng metadata, để tạo report mà không cần viết SQL thủ công.

> **Tham khảo Pega — Report Definition Instance List & Designer:**

![Dev Studio — Danh sách Report Definition instances (20 trang)](../../../screenshots/42-report-definition-instance-list.png)

*Hình: Report Definition Instance List — 20 trang Report Definition rules với cột Applies To, Report Name, Category*

![Report Definition Designer — pyDefaultSummaryReport (Query tab)](../../../screenshots/43-report-definition-designer.png)

*Hình: Report Definition Designer — Rule "pyDefaultSummaryReport" hiển thị Query tab với: Edit columns, Edit filters, Sorting, Max rows*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Report-Definition` — Định nghĩa báo cáo với appliesTo, columns (property, heading), summaries (property, function: COUNT/SUM/AVG/MIN/MAX), filters (logicString, conditions), sorting (property, direction), và maxRows.

---

### Yêu Cầu A10: Nhóm 9 — AI & Generative Features (2 Rule Types)

**User Story:** Là một AI Engineer, tôi muốn định nghĩa AI Agent và Adaptive Model bằng metadata, để tích hợp AI vào quy trình nghiệp vụ mà không cần deploy model riêng.

> **Tham khảo Pega — GenAI & Adaptive Model:**

![Dev Studio — Danh sách GenAI Coach instances](../../../screenshots/202-genai-coach-instance-list.png)

*Hình: GenAI Coach Instance List — Danh sách các GenAI Coach rules*

![Dev Studio — Danh sách Tool instances](../../../screenshots/204-tool-instance-list.png)

*Hình: Tool Instance List — Danh sách các AI Tool rules*

![Dev Studio — Danh sách Adaptive Model instances](../../../screenshots/189-adaptive-model-instance-list.png)

*Hình: Adaptive Model Instance List — Danh sách các Adaptive Model rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Agentic-Copilot` — Định nghĩa AI Persona với persona type (REVIEWER, ASSISTANT, ADVISOR), llmProvider (OpenAI, Anthropic, Google, Azure, AWS Bedrock), temperature, systemPrompt, availableTools list, và tracingEnabled flag.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-AdaptiveModel` — Mô hình AI học máy với contextClass, predictors (property, type: NUMERIC/SYMBOLIC), outcomes (positive/negative lists), và performanceMetric (AUC, F1, ACCURACY).

---

### Yêu Cầu A11: Nhóm 10 — Organization & Application (4 Rule Types)

**User Story:** Là một Application Architect, tôi muốn định nghĩa cấu trúc ứng dụng, ruleset, và phiên bản bằng metadata, để quản lý vòng đời phát triển và triển khai ứng dụng.

> **Tham khảo Pega — Records Panel Organization Category:**

![Dev Studio — Records Panel Organization category mở rộng](../../../screenshots/111-records-organization-expanded.png)

*Hình: Dev Studio Records — Nhóm Organization mở rộng hiển thị các Rule Types: Application, Ruleset, Ruleset Version, Product*

![Dev Studio — Records Panel Application Definition category](../../../screenshots/120-records-app-definition-expanded.png)

*Hình: Dev Studio Records — Nhóm Application Definition mở rộng*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Application` — Định nghĩa ứng dụng với name, version (MM.mm.pp), builtOn (danh sách application dependencies), applicationRulesets (name + version), và associatedClasses.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Name` — Tập luật với name, type (APPLICATION, FRAMEWORK, SYSTEM), và description.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Version` — Phiên bản tập luật với rulesetName, version, isLocked flag, và prerequisiteRulesets.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Product` — Đóng gói triển khai (RAP - Rule Application Package) với name, version, applications list, includeDataTypes, includeOperators, và includeAccessGroups flags.

---

### Yêu Cầu A12: Nhóm 11 — UX & Localization (3 Rule Types)

**User Story:** Là một UX Designer, tôi muốn quản lý giá trị hiển thị, văn bản đa ngôn ngữ, và menu hệ thống bằng metadata, để hỗ trợ bản địa hóa và tùy chỉnh giao diện.

> **Tham khảo Pega — Records Panel User Interface Category:**

![Dev Studio — Records Panel User Interface category mở rộng](../../../screenshots/112-records-ui-expanded.png)

*Hình: Dev Studio Records — Nhóm User Interface mở rộng hiển thị các Rule Types: Section, Harness, Navigation, Portal, Skin, View, Theme...*

![Dev Studio — Records Panel User Interface (cuộn xuống)](../../../screenshots/113-records-ui-expanded-scrolled.png)

*Hình: Dev Studio Records — Nhóm User Interface (tiếp) hiển thị thêm các Rule Types UI*

![Dev Studio — Records Panel User Interface (phần dưới)](../../../screenshots/114-records-ui-expanded-bottom.png)

*Hình: Dev Studio Records — Nhóm User Interface (phần dưới) hiển thị các Rule Types UI còn lại*

> **Tham khảo Pega — Navigation Instance List & Designer:**

![Dev Studio — Danh sách Navigation instances](../../../screenshots/103-navigation-instance-list.png)

*Hình: Navigation Instance List — Danh sách các Navigation rules*

![Navigation Designer — Editor tab](../../../screenshots/104-navigation-designer-editor-tab.png)

*Hình: Navigation Designer — Tab Editor hiển thị menu items tree (label, icon, action, children)*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-FieldValue` — Giá trị hiển thị đa ngôn ngữ với appliesTo, fieldName, fieldValue, localizedValue, và language code (vi_VN, en_US...).
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Paragraph` — Văn bản Rich-text tái sử dụng với name, content (HTML), và category (Legal, Marketing, System).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Navigation` — Menu hệ thống với name và items tree (label, icon, action: OPEN_URL/CREATE_CASE/RUN_ACTIVITY, children).

---

### Yêu Cầu A13: Nhóm 12 — Advanced Logic & Declarative (3 Rule Types)

**User Story:** Là một Platform Developer, tôi muốn định nghĩa các trigger tự động và index bằng metadata, để hệ thống phản ứng tự động khi dữ liệu thay đổi.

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

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Trigger` — Kích hoạt khi dữ liệu thay đổi trên DB với appliesTo, triggerWhen (SAVED, DELETED), condition (property, hasChanged), và action (activity reference).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Onchange` — Kích hoạt khi Property thay đổi trên Clipboard với propertiesToWatch list và action (activity reference).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Index` — Tự động đánh chỉ mục sang bảng con với appliesTo, sourcePageOrList, indexClass, và propertyMappings (source → target).

---

### Yêu Cầu A14: Nhóm 13 — Core Case Management (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa cấu trúc vòng đời Case và SLA bằng metadata, để quản lý quy trình xử lý công việc từ đầu đến cuối.

> **Tham khảo Pega — Case Type Instance List & Workflow Designer:**

![Dev Studio — Danh sách Case Type instances](../../../screenshots/G-EXT-036-case-type-instance-list.png)

*Hình: Case Type Instance List — Danh sách các Case Type definitions với cột Applies To, Case Type Name, Description*

![Case Type Workflow Designer — Stages, Processes, Steps](../../../screenshots/03-case-type-workflow-designer.png)

*Hình: Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages pipeline, Processes, và Steps*

![Case Type Workflow Tab](../../../screenshots/03-case-type-workflow-tab.png)

*Hình: Case Type Workflow Tab — Tab Workflow hiển thị lifecycle canvas với các Stages*

> **Tham khảo Pega — SLA Instance List & Designer:**

![Dev Studio — Danh sách SLA instances](../../../screenshots/36-sla-instance-list.png)

*Hình: SLA Instance List — Danh sách các Service Level Agreement rules*

![SLA Designer — pyCaseTypeDefault](../../../screenshots/37-sla-designer.png)

*Hình: SLA Designer — Rule "pyCaseTypeDefault" hiển thị: Goal (days/hours + action), Deadline (days/hours + action + urgency increase), Passed Deadline (repeats, interval, action, urgency increase). Ba mức escalation: Goal → Deadline → Passed Deadline*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-CaseType` — Cấu trúc vòng đời Case với name, stages (id, name, processes list với flowRule reference), và caseStatusMap. Mỗi Stage chứa Processes, mỗi Process tham chiếu đến một Flow Rule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-SLADefinition` — Khung thỏa thuận dịch vụ với appliesTo, goal (days, hours, action), deadline (days, hours, action, urgencyIncrease), và passedDeadline (repeats, hoursInterval, action, urgencyIncrease).

---

### Yêu Cầu A15: Nhóm 14 — Integration Mapping & Databases (2 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping dữ liệu và truy vấn database ngoài bằng metadata, để tích hợp với hệ thống legacy.

> **Tham khảo Pega — Connect SQL & Parse XML:**

![Dev Studio — Danh sách Connect SQL instances](../../../screenshots/215-connect-sql-instance-list.png)

*Hình: Connect SQL Instance List — Danh sách các Connect SQL rules*

![Dev Studio — Danh sách Parse XML instances](../../../screenshots/222-parse-xml-instance-list.png)

*Hình: Parse XML Instance List — Danh sách các Parse XML rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-SQL` — Thao tác cơ sở dữ liệu ngoài với database reference, className, và sqlStatements (browse, save, list, delete) với parameter binding.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Parse-XML` — Trích xuất dữ liệu từ XML với rootElementName và mappings (xpath → mapTo property).

---

### Yêu Cầu A16: Nhóm 15 — File Assets (2 Rule Types)

**User Story:** Là một Developer, tôi muốn quản lý tệp tĩnh (hình ảnh, CSS, JS) bằng metadata, để version control và deploy cùng với ứng dụng.

> **Tham khảo Pega — Binary File & Text File:**

![Dev Studio — Danh sách Binary File instances](../../../screenshots/160-binary-file-instance-list.png)

*Hình: Binary File Instance List — Danh sách các Binary File rules (hình ảnh, PDF, v.v.)*

![Dev Studio — Danh sách Text File instances](../../../screenshots/174-text-file-instance-list.png)

*Hình: Text File Instance List — Danh sách các Text File rules (JS, CSS, v.v.)*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-File-Binary` — Tệp nhị phân (hình ảnh, PDF) với name, extension, directory, và contentBase64.
2. THE BPM_Platform SHALL hỗ trợ `Rule-File-Text` — Tệp mã nguồn (JS, CSS) với name, extension, và content text.

---

### Yêu Cầu A17: Nhóm 16 — Routing & Work Organization (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa hàng đợi công việc và kỹ năng operator bằng metadata, để cấu hình phân công công việc tự động.

> **Tham khảo Pega — Constraints Instance List & Designer:**

![Dev Studio — Danh sách Constraints instances](../../../screenshots/93-constraints-instance-list.png)

*Hình: Constraints Instance List — Danh sách các Constraints rules*

![Constraints Designer — Detail](../../../screenshots/94-constraints-designer-detail.png)

*Hình: Constraints Designer — Hiển thị constraint conditions và actions*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Workbasket` — Hàng đợi công việc với organization, division, unit, workGroup, rolesAllowed list, và contacts.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Skill` — Kỹ năng Operator với name, description, và ratingScale (min, max).

---

### Yêu Cầu A18: Nhóm 17 — Advanced UI & Theming (2 Rule Types)

**User Story:** Là một UX Designer, tôi muốn định nghĩa theme và control formatting bằng metadata, để tùy chỉnh giao diện theo thương hiệu doanh nghiệp.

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

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-UI-Theme` — Design System/Skin với baseTheme, tokens (color.primary, color.secondary, font.family.base...), và componentOverrides (Button, Input, Card...).
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Property` — Control Definition với name, formatting (symbol, position, thousandsSeparator, decimalSeparator), và behavior (NumberInput, TextInput, DatePicker...).

---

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

---

### Yêu Cầu A20: Nhóm 19 — Advanced Decision & Campaign (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa ma trận quyết định và chiến lược Next Best Action bằng metadata, để tối ưu hóa quyết định nghiệp vụ.

> **Tham khảo Pega — Strategy & Decision Data:**

![Dev Studio — Danh sách Strategy instances](../../../screenshots/199-strategy-instance-list.png)

*Hình: Strategy Instance List — Danh sách các Strategy rules cho Next Best Action*

![Dev Studio — Danh sách Decision Data instances](../../../screenshots/192-decision-data-instance-list.png)

*Hình: Decision Data Instance List — Danh sách các Decision Data rules*

![Dev Studio — Danh sách Scorecard instances](../../../screenshots/198-scorecard-instance-list.png)

*Hình: Scorecard Instance List — Danh sách các Scorecard rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-MapValue` — Ma trận ra quyết định 1D/2D với rowInput, colInput, matrix (key-value nested), và default value.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-Strategy` — Chiến lược NBA (Next Best Action) với appliesTo, nodes (PropositionData, Filter, Prioritization, ScoreCard), connections, và expression-based prioritization.

---

### Yêu Cầu A21: Nhóm 20 — Security & Auth Policies (2 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa chính sách từ chối quyền và ABAC bằng metadata, để kiểm soát truy cập chi tiết đến mức property.

> **Tham khảo Pega — Access Deny & Access Control Policy:**

![Dev Studio — Danh sách Access Deny instances](../../../screenshots/264-access-deny-instance-list.png)

*Hình: Access Deny Instance List — Danh sách các Access Deny rules*

![Dev Studio — Danh sách Access Control Policy instances](../../../screenshots/262-access-control-policy-instance-list.png)

*Hình: Access Control Policy Instance List — Danh sách các Access Control Policy (ABAC) rules*

![Dev Studio — Danh sách Property Security instances](../../../screenshots/277-property-security-instance-list.png)

*Hình: Property Security Instance List — Danh sách các Property Security rules cho masking*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Deny-Obj` — Luật từ chối cấp quyền tuyệt đối với accessRole, appliesToClass, và permissions map (chỉ chứa các quyền bị từ chối = 0).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Policy` — Attribute Based Access Control (ABAC) với appliesToClass, action (Read, Write, Delete), condition (PropertyLevel với targetProperty, when rule, maskingStrategy: ALL_ASTERISKS, PARTIAL_MASK, HIDE).

---

### Yêu Cầu A22: Nhóm 21 — System Administration & DevOps (3 Rule Types)

**User Story:** Là một System Administrator, tôi muốn quản lý mapping database, authentication profile, và feature toggle bằng metadata, để cấu hình hệ thống mà không cần restart.

> **Tham khảo Pega — Authentication Profile & Database Mapping:**

![Dev Studio — Danh sách Authentication Profile instances](../../../screenshots/268-authentication-profile-instance-list.png)

*Hình: Authentication Profile Instance List — Danh sách các Authentication Profile rules*

![Dev Studio — Danh sách Database instances](../../../screenshots/128-database-instance-list.png)

*Hình: Database Instance List — Danh sách các Database mapping rules*

![Dev Studio — Danh sách Database Table instances](../../../screenshots/129-database-table-instance-list.png)

*Hình: Database Table Instance List — Danh sách các Database Table mapping rules*

![Dev Studio — Danh sách Dynamic System Settings instances](../../../screenshots/130-dynamic-system-settings-instance-list.png)

*Hình: Dynamic System Settings Instance List — Danh sách các Dynamic System Settings (DSS) rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-DB-Table` — Mapping Java Class và bảng DB với className, database, tableName, và schema (tenant-specific).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-AuthProfile` — Hồ sơ xác thực cho Connector với authProtocol (OAuth2, Basic, API_KEY, CERTIFICATE), grantType, tokenEndpoint, clientId, và clientSecret (encrypted).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Feature` — Feature Toggle với name, description, status (ON/OFF), và evaluatePerUser flag.


---

### Yêu Cầu A23: Nhóm 22 — Ruleset, Patch & Testing (2 Rule Types)

**User Story:** Là một QA Engineer, tôi muốn định nghĩa test case và hotfix patch bằng metadata, để tự động hóa kiểm thử và triển khai bản vá.

> **Tham khảo Pega — Product Patch & Test Suite:**

![Dev Studio — Danh sách Product Patch instances](../../../screenshots/141-product-patch-instance-list.png)

*Hình: Product Patch Instance List — Danh sách các Product Patch rules*

![Dev Studio — Danh sách Test Suite instances](../../../screenshots/173-test-suite-instance-list.png)

*Hình: Test Suite Instance List — Danh sách các Test Suite rules*

![Dev Studio — Danh sách Scenario Test Suite instances](../../../screenshots/170-scenario-test-suite-instance-list.png)

*Hình: Scenario Test Suite Instance List — Danh sách các Scenario Test Suite rules*

![Dev Studio — Danh sách Ruleset instances](../../../screenshots/132-ruleset-instance-list.png)

*Hình: Ruleset Instance List — Danh sách các Ruleset rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-RuleTest-Case` — PegaUnit test với targetRuleClass, targetRuleName, setup (clipboardPages với mock data), và assertions (PROPERTY_EQUALS, PROPERTY_NOT_NULL, EXCEPTION_THROWN).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Patch` — Gói vá lỗi khẩn cấp với name, description, và includedRules list (class + name references).


---

### Yêu Cầu A24: Nhóm 23 — Data & Extension Patterns (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa quy tắc phát hiện Case trùng lặp bằng metadata, để ngăn chặn tạo Case duplicate.

> **Tham khảo Pega — Case Match Instance List:**

![Dev Studio — Danh sách Case Match instances](../../../screenshots/190-case-match-instance-list.png)

*Hình: Case Match Instance List — Danh sách các Case Match rules cho phát hiện Case trùng lặp*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-CaseMatch` — Quy tắc phát hiện Case trùng lặp với appliesTo, mustMatch (exact match conditions), weightedMatch (property, weight, operator), và threshold (0-100).

---

### Yêu Cầu A25: Nhóm 24 — Integration Services mở rộng (8 Rule Types)

**User Story:** Là một Integration Architect, tôi muốn expose API ra bên ngoài qua nhiều protocol, để hệ thống bên ngoài có thể tương tác với BPM Platform.

> **Tham khảo Pega — Integration Services:**

![Dev Studio — Records Panel Integration Resources & Services mở rộng](../../../screenshots/118-records-integration-resources-services-expanded.png)

*Hình: Dev Studio Records — Nhóm Integration Resources & Services mở rộng hiển thị các loại Service*

![Dev Studio — Danh sách Service File instances](../../../screenshots/240-service-file-instance-list.png)

*Hình: Service File Instance List — Danh sách các Service File rules*

![Dev Studio — Danh sách Service JMS instances](../../../screenshots/241-service-jms-instance-list.png)

*Hình: Service JMS Instance List — Danh sách các Service JMS rules*

![Dev Studio — Danh sách Service SOAP instances](../../../screenshots/244-service-soap-instance-list.png)

*Hình: Service SOAP Instance List — Danh sách các Service SOAP rules*

![Dev Studio — Danh sách Service SAP instances](../../../screenshots/243-service-sap-instance-list.png)

*Hình: Service SAP Instance List — Danh sách các Service SAP rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 8 loại Service: `Rule-Service-SOAP` (WSDL-based), `Rule-Service-File` (file listener), `Rule-Service-JMS` (JMS listener), `Rule-Service-MQ` (IBM MQ listener), `Rule-Service-Email` (email inbound), `Rule-Service-HTTP` (generic HTTP), `Rule-Service-Java` (Java API), `Rule-Service-EJB` (EJB facade).
2. WHEN một Service nhận request, THE BPM_Platform SHALL thực thi processingActivity được chỉ định trong Service definition.

---

### Yêu Cầu A26: Nhóm 25-26 — Integration Mapping & Parsing (6 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping và parsing cho nhiều định dạng dữ liệu, để chuyển đổi dữ liệu giữa hệ thống nội bộ và bên ngoài.

> **Tham khảo Pega — Mapping & Parsing Rules:**

![Dev Studio — Danh sách Map Structured instances](../../../screenshots/218-map-structured-instance-list.png)

*Hình: Map Structured Instance List — Danh sách các Map Structured rules*

![Dev Studio — Danh sách Parse Delimited instances](../../../screenshots/219-parse-delimited-instance-list.png)

*Hình: Parse Delimited Instance List — Danh sách các Parse Delimited rules*

![Dev Studio — Danh sách Parse Structured instances](../../../screenshots/221-parse-structured-instance-list.png)

*Hình: Parse Structured Instance List — Danh sách các Parse Structured rules*

![Dev Studio — Danh sách Parse XML instances](../../../screenshots/222-parse-xml-instance-list.png)

*Hình: Parse XML Instance List — Danh sách các Parse XML rules*

![Dev Studio — Danh sách XML Stream instances](../../../screenshots/223-xml-stream-instance-list.png)

*Hình: XML Stream Instance List — Danh sách các XML Stream rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 3 loại Map: `Rule-Map-Structured` (fixed-length record), `Rule-Map-XML` (XML generation), `Rule-Map-JSON` (JSON serialization với mappingDirection: CLIPBOARD_TO_JSON hoặc JSON_TO_CLIPBOARD).
2. THE BPM_Platform SHALL hỗ trợ 3 loại Parse: `Rule-Parse-Structured` (fixed-length parsing), `Rule-Parse-JSON` (JSON deserialization), `Rule-Parse-Excel` (Excel import với templateFile và mappingRow).
3. FOR ALL Rule-Map-JSON và Rule-Parse-JSON, serialize rồi deserialize SHALL tạo ra dữ liệu tương đương trên Clipboard (round-trip property).


---

### Yêu Cầu A27: Nhóm 27 — Security Profiles & SSO (9 Rule Types)

**User Story:** Là một Security Architect, tôi muốn định nghĩa đầy đủ các chính sách bảo mật, SSO, và access control bằng metadata, để quản lý bảo mật toàn diện.

> **Tham khảo Pega — Security Rules:**

![Dev Studio — Records Panel Security category mở rộng](../../../screenshots/121-records-security-expanded.png)

*Hình: Dev Studio Records — Nhóm Security mở rộng hiển thị các Rule Types bảo mật*

![Dev Studio — Records Panel Security Survey & SysAdmin](../../../screenshots/122-records-security-survey-sysadmin.png)

*Hình: Dev Studio Records — Nhóm Security Survey và SysAdmin mở rộng*

![Dev Studio — Danh sách Access Control Policy instances](../../../screenshots/262-access-control-policy-instance-list.png)

*Hình: Access Control Policy Instance List — Danh sách các Access Control Policy rules*

![Dev Studio — Danh sách Access Control Policy Condition instances](../../../screenshots/263-access-control-policy-condition-instance-list.png)

*Hình: Access Control Policy Condition Instance List — Danh sách các Access Control Policy Condition rules*

![Dev Studio — Danh sách Access Deny instances](../../../screenshots/264-access-deny-instance-list.png)

*Hình: Access Deny Instance List — Danh sách các Access Deny rules*

![Dev Studio — Danh sách Access Role Name instances](../../../screenshots/265-access-role-name-instance-list.png)

*Hình: Access Role Name Instance List — Danh sách các Access Role Name rules*

![Dev Studio — Danh sách Access When instances](../../../screenshots/266-access-when-instance-list.png)

*Hình: Access When Instance List — Danh sách các Access When rules*

![Dev Studio — Danh sách OAuth 2.0 Client Registration instances](../../../screenshots/274-oauth-20-client-registration-instance-list.png)

*Hình: OAuth 2.0 Client Registration Instance List — Danh sách các OAuth 2.0 Client Registration rules*

![Dev Studio — Danh sách OAuth 2.0 Provider instances](../../../screenshots/275-oauth-20-provider-instance-list.png)

*Hình: OAuth 2.0 Provider Instance List — Danh sách các OAuth 2.0 Provider rules*

![Dev Studio — Danh sách Keystore instances](../../../screenshots/273-keystore-instance-list.png)

*Hình: Keystore Instance List — Danh sách các Keystore rules*

![Dev Studio — Danh sách Identity Mapping instances](../../../screenshots/272-identity-mapping-instance-list.png)

*Hình: Identity Mapping Instance List — Danh sách các Identity Mapping rules*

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


---

### Yêu Cầu A28: Nhóm 28 — Case Management Entities (7 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa các thực thể hỗ trợ Case Management bằng metadata, để quản lý ticket, attachment, folder, và routing nâng cao.

> **Tham khảo Pega — Case Management Entities:**

![Dev Studio — Danh sách Case Type instances](../../../screenshots/G-EXT-036-case-type-instance-list.png)

*Hình: Case Type Instance List — Danh sách các Case Type definitions*

![Case Type Workflow Designer](../../../screenshots/03-case-type-workflow-designer.png)

*Hình: Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages, Processes, Steps*

![Dev Studio — Danh sách Stage instances](../../../screenshots/G-EXT-054-stage-instance-list.png)

*Hình: Stage Instance List — Danh sách các Stage rules*

![Dev Studio — Danh sách Ticket instances](../../../screenshots/259-ticket-instance-list.png)

*Hình: Ticket Instance List — Danh sách các Ticket rules*

![Dev Studio — Danh sách Attachment Category instances](../../../screenshots/252-attachment-category-instance-list.png)

*Hình: Attachment Category Instance List — Danh sách các Attachment Category rules*

![Dev Studio — Danh sách Work Parties instances](../../../screenshots/260-work-parties-instance-list.png)

*Hình: Work Parties Instance List — Danh sách các Work Parties rules*

![Dev Studio — Danh sách Work Queue instances](../../../screenshots/251-work-queue-instance-list.png)

*Hình: Work Queue Instance List — Danh sách các Work Queue rules*

![Dev Studio — Danh sách Skill instances](../../../screenshots/257-skill-instance-list.png)

*Hình: Skill Instance List — Danh sách các Skill rules*

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Ticket` — Ticket dùng để nhảy đến điểm bất kỳ trong Flow khi nhận sự kiện.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-AttachResource` — Định nghĩa loại tài liệu đính kèm với attachmentCategory và required flag.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Folder` — Folder nhóm các Case liên quan của cùng một đối tượng.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Cover` — Parent Case chứa danh sách childCaseTypes.
5. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-WorkLink` — Liên kết giữa các Case với linkType (RelatedTo, DependsOn, DuplicateOf).
6. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-ActivityType` — Phân loại Activity (Utility, Connector, Router).
7. THE BPM_Platform SHALL hỗ trợ `Rule-Router-ToSkilledGroup` — Routing nâng cao dựa trên kỹ năng Operator với requiredSkills, minimumRating, và fallbackWorkbasket.


---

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
| 97 | Correspondence | Rule-Obj-Corr | Email Template | Correspondence Designer |
| 98-99 | Circumstancing | Rule-Circumstance-Template, Rule-Circumstance-Definition | Rule Specialization | Dev Studio |

2. WHEN người dùng tìm kiếm Rule Type trong Dev Studio, THE BPM_Platform SHALL hỗ trợ tìm kiếm theo tên, nhóm, và mục đích.
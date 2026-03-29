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
5. THE Case_Type_Designer SHALL có nút "+ Add Stage" ở cuối bên phải canvas và nút "+ Add Process" ở cuối mỗi Stage.
5a. THE Case_Type_Designer SHALL **KHÔNG** có chức năng thêm Step trực tiếp trên Workflow canvas. Việc thêm/xóa/sắp xếp Steps chỉ được thực hiện trong Flow Designer (C2). **(Ref: KB #5642 — Adding Steps to Processes, KB #5848 — Step types)**
5b. WHEN người dùng click vào tên Process trên Workflow canvas, THE Case_Type_Designer SHALL navigate sang Flow Designer (C2) để mở Process đó, cho phép thêm Steps với dropdown menu gồm 6 loại: Collect information, Approve/Reject, Multi-step Form, More > Processes (subprocess), More > User action, More > Automations. **(Ref: KB #5642)**
5c. WHEN người dùng click vào một Step card trên Workflow canvas, THE Case_Type_Designer SHALL mở Context Panel (read-only summary) hiển thị Step type, Routing, View, SLA — nhưng KHÔNG cho phép thêm/xóa Step từ đây.
5d. THE Case_Type_Designer Workflow canvas SHALL hiển thị Steps trong mỗi Process dưới dạng read-only overview cards với icon phân loại (📋 Collect Info, ✅ Approve/Reject, 📧 Send Email, ⚙️ Automation, 🔄 Sub-process, 👤 User Action).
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

1. THE Flow_Designer SHALL hiển thị BPMN canvas với khả năng kéo thả (drag-drop) các Shape từ palette bên trái. Palette phải tổ chức Shape theo 3 nhóm có thể collapse/expand.
2. THE Flow_Designer SHALL hỗ trợ đầy đủ 37 loại Shape theo Pega Infinity '25 (Ref: KB #5773 — Process shapes), tổ chức thành 3 nhóm:

   **General (11 shapes):**
   - Start ▶ — Điểm bắt đầu Process
   - End ⏹ — Điểm kết thúc Process
   - Assignment 👤 — Tạo task cho user (Worklist/Workbasket)
   - Decision ◆ — Rẽ nhánh theo When Rule
   - Sub-Process ☐ — Gọi Process khác
   - Utility ⚙ — Gọi Activity/Automation (Dev Studio only)
   - Split Join ⑃ — Tạo nhiều Subprocess song song (Dev Studio only)
   - Split for Each ⇉ — Tạo nhiều instance cùng Subprocess (Dev Studio only)
   - Integrator 🔌 — Kết nối hệ thống ngoài (Dev Studio only)
   - Swimlane ≡ — Nhóm shapes theo organizational unit (Dev Studio only)
   - Annotation 📝 — Ghi chú không ảnh hưởng flow

   **Automations (22 shapes):**
   - Approval ✅ — Route Case cho reviewer phê duyệt (single/cascading/authority matrix)
   - Send Email 📧 — Gửi email cho work parties
   - Send Notification 🔔 — Gửi notification qua nhiều channel
   - Create Case 📋 — Tạo child Case hoặc top-level Case
   - Run Data Transform 🔄 — Gọi Data Transform để mapping dữ liệu
   - Change to Stage ⏭ — Chuyển Case đến Stage cụ thể
   - Change Next Stage ⏩ — Chuyển Case đến Stage tiếp theo
   - Change Prev Stage ⏪ — Quay lại Stage trước
   - Wait ⏳ — Tạm dừng Process theo thời gian hoặc điều kiện
   - Post to Pulse 💬 — Đăng message lên Pulse social stream
   - Attach Content 📎 — Đính kèm file/URL vào Case
   - Create PDF 📄 — Tạo PDF từ Section và đính kèm vào Case
   - Generate Document 📃 — Sinh document từ template Word
   - Search Duplicates 🔍 — Tìm Case trùng lặp
   - Update a Case ✏️ — Cập nhật Case hoặc child Cases
   - Push Notification 📱 — Gửi push notification đến mobile
   - Load Data Page 📥 — Preload Data Page (Dev Studio only)
   - Save Data Page 📤 — Lưu Data Page (Dev Studio only)
   - Run in Background ⚡ — Chạy activity bất đồng bộ qua queue processor
   - Agent (GenAI) 🤖 — Chạy Pega GenAI Agent Rule
   - GenAI Connect 🧠 — Gọi Generative AI Rule
   - Questionnaire ❓ — Chạy questionnaire child Case

   **Conversation (4 shapes):**
   - Ask a Question ❔ — Hỏi user câu hỏi trong chatbot
   - Send a Message 💭 — Hiển thị text message cho user
   - Conversation Flow 🗨️ — Bắt đầu conversation Process khác
   - Custom Event ⚡ — Trigger custom client-side event
3. THE Flow_Designer SHALL hỗ trợ vẽ Connector giữa các Shape bằng cách kéo từ output port của Shape nguồn đến input port của Shape đích.
4. WHEN người dùng click vào một Shape, THE Flow_Designer SHALL mở Properties Panel bên phải để cấu hình thuộc tính riêng cho từng loại Shape:
   - **Assignment**: Assign To (Operator/Work Queue)
   - **Decision**: When Rule reference
   - **SubProcess**: Sub-Flow Name
   - **Wait**: Wait Duration (minutes)
   - **Approval**: Approver, Approval Type (Single/Cascading/Authority Matrix)
   - **Send Email**: To (Participants), Correspondence rule
   - **Send Notification**: Notification Rule
   - **Create Case**: Case Type, Relationship (Child/Top-level/Spin-off)
   - **Run Data Transform**: Data Transform name
   - **Change to Stage**: Target Stage name
   - **Post to Pulse**: Message text
   - **Attach Content**: Attachment Category
   - **Create PDF**: Section Name
   - **Generate Document**: Document Template
   - **Search Duplicates**: Match Criteria
   - **Update Case**: Target Case, Property to Update
   - **Load/Save Data Page**: Data Page name
   - **Run in Background**: Activity name
   - **Agent (GenAI)**: Agent Rule name
   - **GenAI Connect**: GenAI Connect Rule name
   - **Questionnaire**: Questionnaire name
   - **Integrator**: Connector Activity
   - **Conversation shapes**: Question Text / Message Text / Conversation Process
5. WHEN người dùng click vào một Connector, THE Flow_Designer SHALL cho phép cấu hình When Rule (điều kiện rẽ nhánh) cho Connector đó.
6. THE Flow_Designer SHALL hỗ trợ zoom in/out, pan, auto-layout, và snap-to-grid.
7. THE Flow_Designer SHALL lưu toàn bộ sơ đồ thành JSON payload tương thích với `Rule-Obj-Flow` schema, bao gồm shapes (id, type, coordinates) và connectors (from, to, whenRule).
8. THE Flow_Designer SHALL hiển thị validation errors trực tiếp trên canvas (ví dụ: Shape không có Connector đầu ra, Decision không có nhánh).
8a. THE Flow_Designer SHALL hỗ trợ thêm Step vào Process thông qua nút "+ Step" hoặc "Step" button trên canvas, hiển thị dropdown menu với 6 loại Step type theo Pega Infinity '25: **Collect information**, **Approve/Reject**, **Multi-step Form**, **More > Processes** (subprocess), **More > User action**, **More > Automations** (send email, create child case, attach content, create PDF, run agent, post message, populate data transform, move to stage, pause/resume process, find duplicates...). **(Ref: KB #5642 — Adding Steps to Processes, KB #5848 — Step types)**
8b. WHEN người dùng thêm Approve/Reject Step, THE Flow_Designer SHALL tự động tạo Alternate Stage trong Case Lifecycle. **(Ref: KB #5642)**
8c. THE Flow_Designer SHALL có thể được mở trực tiếp từ Case Type Designer (C1) bằng cách click vào tên Process trên Workflow canvas.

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

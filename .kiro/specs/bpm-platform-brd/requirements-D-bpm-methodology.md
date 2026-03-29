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
2. THE Case_Type_Designer SHALL hỗ trợ **4 loại Stage** (theo Pega '25, doc #5661):
   - **Create Stage** — Stage đặc biệt đầu tiên, thu thập dữ liệu ban đầu trước khi Case chính thức bắt đầu. Không tính vào Primary path. Pega '25 tự động tạo Create Stage cho mọi Case Type mới.
   - **Primary Stages** — Các giai đoạn chính trong vòng đời Case, xử lý tuần tự. Best practices: dùng tên danh từ (không dùng động từ), nên có 4-7 Primary Stages.
   - **Alternate Stages** — Các giai đoạn ngoại lệ (VD: "Escalation", "On Hold", "Approval Rejection"). Case có thể chuyển từ Primary sang Alternate và quay lại Primary path.
   - **Resolution Stages** — Giai đoạn kết thúc Case. Mỗi Case Type phải có ít nhất 1 Resolution Stage. Thường là Primary Stage cuối cùng, nhưng cũng có thể nằm trong Alternate Stages.
3. THE Case_Type_Designer SHALL hỗ trợ 3 loại Stage Transition: AutoAdvance (tự động chuyển khi tất cả Process hoàn thành), ManualAdvance (yêu cầu người dùng xác nhận), ConditionalAdvance (chuyển khi điều kiện When Rule thỏa mãn).
4. WHEN Stage được tạo, THE Case_Type_Designer SHALL tự động tạo status mapping: Create Stage → `New`, Primary Stages đầu → `Open`, Primary Stages giữa → `Open` hoặc `Pending-{StageName}`, Resolution Stage → `Resolved-Completed`.
5. THE Case_Type_Designer SHALL hỗ trợ cấu hình Resolution Stage với nhiều outcomes: `Resolved-Completed`, `Resolved-Rejected`, `Resolved-Withdrawn`, và custom resolution statuses.
6. THE Case_Type_Designer SHALL validate rằng Case Type có ít nhất một `startingProcess` hợp lệ.
7. THE Case_Type_Designer SHALL hỗ trợ **Alternate Stage re-entry**: khi Case rời Alternate Stage, có thể quay lại Primary Stage trước đó hoặc chuyển đến Primary Stage tiếp theo.
8. THE Case_Type_Designer SHALL hỗ trợ **Stage entrance criteria**: điều kiện (When Rule) phải thỏa mãn trước khi Case được phép vào Stage.
9. THE Case_Type_Designer SHALL hỗ trợ **Stage skip conditions**: điều kiện để tự động bỏ qua Stage (VD: bỏ qua "Thẩm định" nếu loan amount < threshold).

> **Best Practices từ Pega '25 (doc #5661):**
> - Đặt tên Stage bằng danh từ (VD: "Submission", "Review", "Approval") thay vì động từ
> - Nên có 4-7 Primary Stages cho mỗi Case Type
> - Mỗi Case Type nên có ít nhất 1 Resolution Stage
> - Resolution Stages nên dùng tên mô tả kết quả (VD: "Completed", "Rejected")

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
2. WHEN Goal time đạt, THE SLA_Engine SHALL thực thi action được cấu hình (ví dụ: gửi notification cho Manager) và tăng Urgency theo `urgencyIncrementGoal`.
3. WHEN Deadline time đạt, THE SLA_Engine SHALL thực thi escalation action (ví dụ: chuyển Assignment cho Director) và tăng Urgency theo `urgencyIncrementDeadline`.
4. WHEN Passed-Deadline, THE SLA_Engine SHALL lặp lại action theo interval được cấu hình (ví dụ: mỗi 24 giờ gửi notification) và tăng Urgency theo `urgencyIncrementPassed`.
5. THE SLA_Engine SHALL tính thời gian SLA theo Service Calendar (chỉ tính giờ hành chính, trừ ngày nghỉ).
6. WHEN Case chuyển sang trạng thái `Pending`, THE SLA_Engine SHALL tạm dừng (pause) SLA timer và lưu `pausedAt` timestamp.
7. THE BPM_Platform SHALL triển khai **Urgency Model** theo Pega '25 (doc #5864):
   - Urgency là giá trị số từ 0 đến 100, biểu thị mức độ quan trọng của Case/Assignment
   - **Case Urgency** (`pxUrgencyWork`): tính bằng Declare Expression, kết hợp initial urgency + SLA increments + manual adjustments
   - **Assignment Urgency** (`pxUrgencyAssign`): tính dựa trên Case Urgency + assignment-specific adjustments
   - Giá trị Urgency mặc định khi tạo Case: 10
   - Urgency càng cao → Assignment hiển thị càng trên đầu Worklist
8. THE SLA_Engine SHALL hỗ trợ cấu hình Urgency increment cho mỗi mốc SLA:
   - `urgencyIncrementGoal` — Tăng khi đạt Goal (mặc định: +5)
   - `urgencyIncrementDeadline` — Tăng khi đạt Deadline (mặc định: +10)
   - `urgencyIncrementPassed` — Tăng khi quá Deadline (mặc định: +20)
9. THE BPM_Platform SHALL hỗ trợ SLA cho nhiều cấp: Case-level SLA, Stage-level SLA, Process-level SLA, và Step-level SLA. SLA cấp thấp hơn override cấp cao hơn.
10. THE BPM_Platform SHALL hỗ trợ `pyUrgencyWorkAdjust` property để manual adjust Case Urgency tại runtime (VD: VIP customer → +20 urgency).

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

# Tài Liệu Yêu Cầu: BPM Platform Full (AntiGravity)

## Giới Thiệu

BPM Platform Full (AntiGravity) là nền tảng quản lý quy trình nghiệp vụ (Business Process Management) cấp doanh nghiệp, được xây dựng tương đương Pega Infinity 25. Nền tảng cung cấp đầy đủ công cụ thiết kế, thực thi, giám sát và tối ưu hóa quy trình nghiệp vụ, tích hợp AI/Agentic, bảo mật đa lớp và kiến trúc đa thuê bao (multi-tenancy).

Nền tảng được xây dựng trên Java 21 + Spring Boot 3.5 (backend) và React 19 + Vite (frontend), áp dụng kiến trúc Situational Layer Cake và mô hình Case-centric workflow. Package naming chuẩn: `com.antigravity.pega.*`.

## Bảng Chú Giải

- **Platform**: Toàn bộ hệ thống BPM Platform Full (AntiGravity)
- **Case_Engine**: Module quản lý vòng đời Case (pega-case)
- **Workflow_Engine**: Module điều phối quy trình (pega-workflow)
- **BRE**: Business Rules Engine - module đánh giá logic nghiệp vụ (pega-decision)
- **Assignment_Router**: Module phân công và định tuyến công việc
- **Process_Designer**: Công cụ thiết kế quy trình trực quan (FlowDesigner frontend)
- **UI_Designer**: Công cụ thiết kế giao diện low-code (pega-ui)
- **Data_Modeler**: Công cụ định nghĩa mô hình dữ liệu (pega-data)
- **Rules_Studio**: Môi trường quản lý và phiên bản hóa quy tắc
- **Integration_Engine**: Lớp kết nối với hệ thống bên ngoài (pega-integration)
- **Data_Persistence**: Module lưu trữ và cache dữ liệu Case
- **Reporting_BI**: Module báo cáo và phân tích nghiệp vụ (pega-reporting)
- **Security_Module**: Module bảo mật RBAC/ABAC (pega-security)
- **SLA_Engine**: Module quản lý Service Level Agreement (pega-sla)
- **DevOps_Manager**: Module quản lý phiên bản và triển khai
- **Notification_Service**: Module thông báo và sự kiện
- **Auth_Service**: Module xác thực và phân quyền (JWT/OAuth2/OIDC)
- **Tenant_Manager**: Module quản lý đa thuê bao (multi-tenancy)
- **GenAI_Blueprint**: Module tạo ứng dụng bằng AI
- **Prediction_Studio**: Module phân tích dự đoán và ML
- **Agentic_Fabric**: Lớp điều phối AI Agent và con người
- **Agent_Tracer**: Module kiểm tra và kiểm toán quyết định AI
- **Case**: Một đơn vị công việc (work item) trong hệ thống
- **CaseType**: Định nghĩa blueprint cho một loại Case
- **Stage**: Giai đoạn chính trong vòng đời Case
- **Step**: Bước công việc trong một Stage
- **Assignment**: Đơn vị công việc được giao cho người dùng hoặc hàng đợi
- **Worklist**: Hàng đợi cá nhân của một Operator
- **Workbasket**: Hàng đợi chia sẻ của một nhóm
- **Operator**: Người dùng hoặc tài khoản dịch vụ trong hệ thống
- **Access_Group**: Nhóm quyền truy cập liên kết Operator với ứng dụng
- **Access_Role**: Định nghĩa quyền hạn cho một persona
- **Privilege**: Token quyền hạn chi tiết
- **Ruleset**: Tập hợp các quy tắc nghiệp vụ có phiên bản
- **Rule_Resolution**: Thuật toán tìm quy tắc phù hợp nhất theo ngữ cảnh
- **Layer_Cake**: Kiến trúc phân lớp quy tắc (Global → App → Division → Case)
- **Clipboard**: Bộ nhớ dữ liệu trong phiên làm việc của người dùng (ScopedValue)
- **Data_Page**: Lớp truy cập dữ liệu có cache (Data Access Page)
- **SLA**: Service Level Agreement - thỏa thuận mức dịch vụ
- **Tenant**: Một tổ chức/khách hàng trong môi trường đa thuê bao
- **Guardrail**: Kiểm tra chất lượng và tuân thủ quy tắc phát triển
- **AI_Agent**: Tác nhân AI tự động thực hiện công việc trong quy trình
- **Tool**: Khả năng cụ thể mà AI Agent có thể gọi
- **GenConnect**: Kết nối tới nhà cung cấp LLM (OpenAI, Anthropic, Google, Azure, AWS Bedrock)
- **Blueprint**: Đặc tả ứng dụng được tạo bởi AI từ mô tả nghiệp vụ
- **Adaptive_Model**: Mô hình ML tự học từ mỗi tương tác
- **BPMN**: Business Process Model and Notation
- **Virtual_Thread**: Luồng ảo Java 21 (Project Loom)
- **Scoped_Value**: Cơ chế truyền context an toàn qua Virtual Threads (Java 21)
- **Connector**: Định nghĩa kết nối tới hệ thống bên ngoài
- **Service_Calendar**: Lịch làm việc với giờ hành chính và ngày nghỉ
- **Harness**: Container UI cho một màn hình (PERFORM/REVIEW/CONFIRM/NEW)
- **Portal**: Giao diện người dùng theo vai trò (WORKER/MANAGER/ADMIN/DEVELOPER)
- **Section**: Đơn vị UI tái sử dụng được
- **Theme**: Bộ design token cho giao diện


## Yêu Cầu

---

### Yêu Cầu 1: Quản Lý Vòng Đời Case (Case Management Engine)

**User Story:** Là một Business Analyst, tôi muốn tạo và quản lý các Case từ đầu đến cuối, để theo dõi toàn bộ tiến trình xử lý công việc theo từng giai đoạn và bước.

#### Tiêu Chí Chấp Nhận

1. WHEN một yêu cầu tạo Case được gửi đến `POST /cases`, THE Case_Engine SHALL tạo một CaseInstance mới với ID duy nhất theo định dạng `{CaseType}-{sequence}` và trạng thái ban đầu là `New`.
2. THE Case_Engine SHALL lưu trữ toàn bộ dữ liệu Case dưới dạng JSONB trong PostgreSQL để hỗ trợ schema linh hoạt.
3. WHEN một Case chuyển trạng thái, THE Case_Engine SHALL ghi một bản ghi bất biến vào bảng `case_history` bao gồm trạng thái trước, trạng thái sau, Operator thực hiện và timestamp.
4. THE Case_Engine SHALL hỗ trợ cấu trúc phân cấp Case cha-con (Journey Case → Supporting Case) với tối đa 5 cấp lồng nhau.
5. WHEN một Case được tạo, THE Case_Engine SHALL tự động khởi chạy Flow được chỉ định trong trường `startingProcess` của CaseType.
6. THE Case_Engine SHALL hỗ trợ đúng 5 trạng thái Case: `New`, `Open`, `Pending`, `Resolved-Completed`, `Resolved-Withdrawn`.
7. WHEN một Case ở trạng thái `Open`, THE Case_Engine SHALL cho phép chuyển sang trạng thái hợp lệ theo cấu hình Stage Transition của CaseType.
8. IF một Case không tồn tại khi được truy vấn, THEN THE Case_Engine SHALL trả về HTTP 404 kèm thông báo mô tả rõ ràng.
9. THE Case_Engine SHALL xử lý đồng thời tối thiểu 10.000 CaseInstance đang hoạt động bằng Virtual_Thread của Java 21.
10. WHEN một Case được giải quyết, THE Case_Engine SHALL kích hoạt sự kiện `case.resolved` trên EventBus để các module downstream xử lý.
11. THE Case_Engine SHALL cung cấp API: `POST /cases`, `GET /cases/{id}`, `PUT /cases/{id}/advance`, `GET /cases/{id}/history`, `GET /worklist/{operatorId}`.
12. WHEN một CaseType được định nghĩa, THE Case_Engine SHALL validate rằng CaseType có ít nhất một Stage và một startingProcess hợp lệ.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Bất biến trạng thái**: Với mọi CaseInstance, trạng thái hiện tại SHALL luôn là một trong 5 trạng thái hợp lệ đã định nghĩa.
- **Tính bất biến của lịch sử**: Với mọi bản ghi trong `case_history`, bản ghi đó SHALL không thể bị sửa đổi hoặc xóa sau khi được tạo.
- **Tính nhất quán ID**: Với mọi CaseInstance được tạo, ID SHALL là duy nhất trên toàn hệ thống và không bao giờ được tái sử dụng.

---

### Yêu Cầu 2: Điều Phối Quy Trình (Workflow Engine)

**User Story:** Là một System Architect, tôi muốn định nghĩa và thực thi các quy trình nghiệp vụ phức tạp bằng BPMN, để tự động hóa luồng công việc từ bước này sang bước khác.

#### Tiêu Chí Chấp Nhận

1. THE Workflow_Engine SHALL hỗ trợ đầy đủ 9 loại Shape: `Start`, `End`, `Assignment`, `Utility`, `Decision`, `Fork`, `Join`, `SubProcess`, `Notify`, `Wait`.
2. WHEN một FlowDefinition được thực thi, THE Workflow_Engine SHALL tạo một FlowInstance và lưu trạng thái hiện tại vào PostgreSQL sau mỗi bước chuyển tiếp.
3. WHEN một DecisionShape được đánh giá, THE Workflow_Engine SHALL gọi BRE để đánh giá điều kiện và chọn FlowConnector phù hợp theo thứ tự ưu tiên.
4. WHEN một ForkShape được thực thi, THE Workflow_Engine SHALL khởi chạy các nhánh song song bằng StructuredTaskScope của Java 21 và chờ kết quả theo chiến lược `ALL`, `ANY`, hoặc `SOME(n)`.
5. THE Workflow_Engine SHALL hỗ trợ cơ chế Ticket để nhảy đến một Shape bất kỳ trong Flow khi nhận được sự kiện kích hoạt từ EventBus.
6. WHEN một FlowInstance gặp lỗi không phục hồi được, THE Workflow_Engine SHALL lưu thông tin lỗi, chuyển trạng thái sang `Error` và kích hoạt sự kiện `flow.error`.
7. THE Workflow_Engine SHALL hỗ trợ tạm dừng (`suspend`) và tiếp tục (`resume`) một FlowInstance đang chạy.
8. WHEN một SubProcessShape được thực thi, THE Workflow_Engine SHALL khởi chạy FlowDefinition con và chờ kết quả trước khi tiếp tục Flow cha.
9. THE Workflow_Engine SHALL lưu lịch sử thực thi đầy đủ cho mỗi FlowInstance bao gồm tên Shape, thời gian vào/ra và Operator thực hiện.
10. THE Workflow_Engine SHALL hỗ trợ tối thiểu 50.000 FlowInstance đang chạy đồng thời với thời gian phản hồi dưới 500ms cho các thao tác chuyển tiếp thông thường.
11. THE Workflow_Engine SHALL cung cấp API: `POST /flows`, `POST /flows/{id}/execute`, `PUT /flow-instances/{id}/advance`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính xác định của State Machine**: Với cùng một FlowDefinition và cùng một tập dữ liệu đầu vào, FlowInstance SHALL luôn đi qua cùng một chuỗi Shape.
- **Tính toàn vẹn Fork/Join**: Với mọi ForkShape, số lượng nhánh được khởi chạy SHALL bằng số lượng nhánh được JoinShape chờ đợi.
- **Tính bền vững trạng thái**: Sau khi FlowInstance được lưu và tải lại từ cơ sở dữ liệu, trạng thái thực thi SHALL tiếp tục chính xác từ điểm đã lưu.


---

### Yêu Cầu 3: Business Rules Engine (BRE)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa logic nghiệp vụ bằng Decision Table và Decision Tree mà không cần viết code, để cập nhật quy tắc kinh doanh mà không cần triển khai lại hệ thống.

#### Tiêu Chí Chấp Nhận

1. THE BRE SHALL hỗ trợ 9 loại quy tắc: `DecisionTable`, `DecisionTree`, `WhenRule`, `MapValue`, `DeclareExpression`, `DeclareOnChange`, `DeclareConstraint`, `DataTransform`, `Activity`.
2. WHEN một DecisionTable được đánh giá, THE BRE SHALL hỗ trợ ba chiến lược: `FIRST_HIT` (dừng ở hàng đầu tiên khớp), `ALL_HITS` (trả về tất cả hàng khớp), `WEIGHTED` (tính điểm trọng số).
3. THE BRE SHALL cache các quy tắc đã được compile bằng Caffeine cache với TTL có thể cấu hình, và tự động invalidate khi quy tắc được cập nhật.
4. WHEN một DeclareExpression được kích hoạt, THE BRE SHALL tự động tính toán lại giá trị thuộc tính phụ thuộc theo chiến lược `IMMEDIATE` hoặc `DEFERRED`.
5. WHEN một DeclareConstraint bị vi phạm, THE BRE SHALL trả về danh sách lỗi validation kèm thông báo mô tả rõ ràng cho từng vi phạm.
6. THE BRE SHALL thực hiện Rule Resolution theo thuật toán Situational Layer Cake: ưu tiên theo thứ tự Circumstance → Organization → Division → Application → Framework, và trong cùng cấp thì chọn phiên bản Ruleset cao nhất.
7. WHEN một DataTransform được thực thi, THE BRE SHALL hỗ trợ các hành động: `Set`, `Append`, `Remove`, `ApplyDataTransform`, `UpdatePage`, `ForEach`, `Conditional`.
8. THE BRE SHALL ghi log kết quả đánh giá của mỗi quy tắc vào hệ thống tracing để hỗ trợ debug và kiểm toán.
9. WHEN một quy tắc được cập nhật, THE BRE SHALL thông báo cho tất cả module phụ thuộc thông qua sự kiện `rule.updated` trên EventBus.
10. THE BRE SHALL đánh giá một DecisionTable có tối đa 1.000 hàng trong vòng 50ms.
11. THE BRE SHALL cung cấp API: `POST /rules/decision-tables/{id}/evaluate`, `POST /rules/data-transforms/{id}/execute`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính xác định của FIRST_HIT**: Với cùng một DecisionTable và cùng một tập điều kiện đầu vào, kết quả FIRST_HIT SHALL luôn trả về cùng một hàng.
- **Tính đầy đủ của ALL_HITS**: Với ALL_HITS, tập kết quả trả về SHALL là tập con của tất cả các hàng trong DecisionTable.
- **Tính bất biến của cache**: Sau khi invalidate cache và đánh giá lại, kết quả SHALL giống hệt kết quả trước khi cache bị invalidate với cùng dữ liệu đầu vào.
- **Tính idempotent của DataTransform**: Với DataTransform chỉ chứa hành động `Set`, việc thực thi nhiều lần với cùng dữ liệu đầu vào SHALL cho kết quả giống nhau.

---

### Yêu Cầu 4: Phân Công và Định Tuyến Công Việc (Assignment & Routing)

**User Story:** Là một Process Manager, tôi muốn tự động phân công công việc đến đúng người hoặc nhóm dựa trên kỹ năng và tải công việc, để tối ưu hóa hiệu suất xử lý.

#### Tiêu Chí Chấp Nhận

1. THE Assignment_Router SHALL hỗ trợ 5 chiến lược định tuyến: `Worklist` (cá nhân), `Workbasket` (nhóm), `SkillBased` (theo kỹ năng), `RoundRobin` (luân phiên), `LoadBased` (theo tải).
2. WHEN một Assignment được tạo với chiến lược `SkillBased`, THE Assignment_Router SHALL tìm Operator có kỹ năng phù hợp và tải công việc thấp nhất trong Workbasket tương ứng.
3. WHEN một Assignment được tạo với chiến lược `LoadBased`, THE Assignment_Router SHALL phân công cho Operator có số lượng Assignment đang mở ít nhất trong nhóm.
4. THE Assignment_Router SHALL cho phép Operator nhận (pull) Assignment từ Workbasket hoặc được đẩy (push) trực tiếp vào Worklist.
5. WHEN một Assignment quá hạn SLA Goal, THE Assignment_Router SHALL tự động leo thang (escalate) đến Manager của Operator được giao.
6. THE Assignment_Router SHALL hỗ trợ chuyển giao (transfer) Assignment giữa các Operator hoặc Workbasket kèm ghi chú lý do.
7. WHEN một Operator bị vô hiệu hóa, THE Assignment_Router SHALL tự động chuyển tất cả Assignment đang mở của Operator đó sang Workbasket mặc định của nhóm.
8. THE Assignment_Router SHALL cung cấp API để truy vấn Worklist và Workbasket với bộ lọc theo trạng thái, độ ưu tiên và thời hạn.
9. THE Assignment_Router SHALL hỗ trợ cấu hình Urgency (0-100) cho mỗi Assignment để xác định thứ tự hiển thị trong Worklist.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính bảo toàn Assignment**: Khi một Operator bị vô hiệu hóa, tổng số Assignment đang mở trước và sau khi chuyển SHALL bằng nhau.
- **Tính công bằng RoundRobin**: Sau N chu kỳ phân công với N Operator, mỗi Operator SHALL nhận đúng một Assignment trong mỗi chu kỳ.


---

### Yêu Cầu 5: Bảo Mật RBAC/ABAC (Security Module)

**User Story:** Là một Security Administrator, tôi muốn kiểm soát quyền truy cập chi tiết đến từng Case, Rule và dữ liệu dựa trên vai trò và thuộc tính, để đảm bảo tuân thủ chính sách bảo mật doanh nghiệp.

#### Tiêu Chí Chấp Nhận

1. THE Security_Module SHALL triển khai pipeline bảo mật theo thứ tự: Authentication → Session → AccessGroup → RBAC → ABAC → Row-Level Security → Property-Level Security.
2. THE Security_Module SHALL hỗ trợ 4 phương thức xác thực: `LOCAL` (username/password), `OIDC`, `SAML`, `LDAP`.
3. WHEN một Operator đăng nhập thành công, THE Auth_Service SHALL phát hành JWT access token với thời hạn 15 phút và refresh token với thời hạn 8 giờ.
4. THE Security_Module SHALL hỗ trợ cấu trúc phân quyền: Operator → Access_Group → Access_Role → Privilege → RoleObjectAccess (CRUD per class).
5. WHEN một Operator thực hiện thao tác trên một đối tượng, THE Security_Module SHALL kiểm tra RBAC (vai trò) trước, sau đó kiểm tra ABAC (thuộc tính) nếu RBAC cho phép.
6. THE Security_Module SHALL hỗ trợ ABAC với 3 loại điều kiện: `SubjectAttribute` (thuộc tính Operator), `ResourceAttribute` (thuộc tính Case/Object), `EnvironmentAttribute` (thời gian, địa điểm).
7. WHEN một Operator không có quyền truy cập, THE Security_Module SHALL trả về HTTP 403 kèm thông báo mô tả quyền còn thiếu.
8. THE Security_Module SHALL hỗ trợ Row-Level Security để lọc danh sách Case theo điều kiện dữ liệu (ví dụ: chỉ xem Case của phòng ban mình).
9. THE Security_Module SHALL hỗ trợ Property-Level Security để ẩn hoặc chỉ đọc các trường dữ liệu nhạy cảm theo vai trò.
10. THE Security_Module SHALL hỗ trợ MFA (Multi-Factor Authentication) với phương thức TOTP.
11. THE Security_Module SHALL ghi audit log cho mọi thao tác xác thực và phân quyền bao gồm Operator, hành động, đối tượng và kết quả.
12. THE Security_Module SHALL cung cấp API: `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `POST /security/check`, `POST /operators`, `POST /access-groups`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính từ chối mặc định**: Với mọi Operator không có Access_Group được gán, THE Security_Module SHALL từ chối tất cả các thao tác trừ đăng nhập.
- **Tính nhất quán RBAC/ABAC**: Nếu RBAC từ chối một thao tác, ABAC SHALL không được đánh giá và kết quả cuối cùng SHALL là từ chối.
- **Tính bất biến của audit log**: Mọi bản ghi audit log SHALL không thể bị sửa đổi hoặc xóa sau khi được tạo.
- **Round-trip JWT**: Với mọi JWT hợp lệ được phát hành, việc xác thực JWT đó SHALL trả về đúng thông tin Operator đã đăng nhập.

---

### Yêu Cầu 6: Quản Lý SLA (SLA Engine)

**User Story:** Là một Process Manager, tôi muốn định nghĩa và giám sát Service Level Agreement cho từng loại Case và Assignment, để đảm bảo công việc được xử lý đúng hạn.

#### Tiêu Chí Chấp Nhận

1. THE SLA_Engine SHALL hỗ trợ định nghĩa SLA với 3 mốc thời gian: `Goal` (mục tiêu), `Deadline` (hạn chót), `PassedDeadline` (quá hạn).
2. WHEN một Case hoặc Assignment được tạo, THE SLA_Engine SHALL tính toán thời hạn SLA dựa trên Service_Calendar (giờ hành chính, ngày nghỉ, múi giờ).
3. WHEN mốc SLA Goal được đạt đến, THE SLA_Engine SHALL kích hoạt sự kiện `sla.goal.reached` và thực hiện SLAAction được cấu hình.
4. WHEN mốc SLA Deadline được đạt đến, THE SLA_Engine SHALL kích hoạt sự kiện `sla.deadline.reached` và thực hiện SLAAction leo thang.
5. THE SLA_Engine SHALL hỗ trợ 4 loại SLAAction: `Notify` (gửi thông báo), `Escalate` (leo thang đến Manager), `Reroute` (chuyển Assignment), `AutoResolve` (tự động giải quyết).
6. THE SLA_Engine SHALL sử dụng Virtual_Thread để giám sát SLA timer mà không chặn luồng chính.
7. WHEN một Case được giải quyết trước Deadline, THE SLA_Engine SHALL ghi nhận trạng thái `MET` cho SLA tương ứng.
8. WHEN một Case được giải quyết sau Deadline, THE SLA_Engine SHALL ghi nhận trạng thái `BREACHED` và thời gian vi phạm.
9. THE SLA_Engine SHALL hỗ trợ tạm dừng (pause) và tiếp tục (resume) SLA timer khi Case ở trạng thái `Pending`.
10. THE SLA_Engine SHALL cung cấp dữ liệu SLA cho Reporting_BI để hiển thị trên SLA Dashboard.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính đơn điệu của timer**: Thời gian còn lại của SLA SHALL chỉ giảm khi Case đang ở trạng thái `Open` và SHALL không thay đổi khi Case ở trạng thái `Pending`.
- **Tính nhất quán Service_Calendar**: Với cùng một SLADefinition và cùng thời điểm bắt đầu, thời hạn SLA được tính SHALL luôn giống nhau bất kể thời điểm tính toán.


---

### Yêu Cầu 7: Mô Hình Hóa Dữ Liệu và Clipboard (Data Model)

**User Story:** Là một Data Architect, tôi muốn định nghĩa cấu trúc dữ liệu phân cấp theo kiến trúc Layer Cake, để tái sử dụng data class trên nhiều ứng dụng và CaseType.

#### Tiêu Chí Chấp Nhận

1. THE Data_Modeler SHALL hỗ trợ định nghĩa 6 loại class: `AbstractClass`, `ConcreteClass`, `DataClass`, `CaseClass`, `EmbedClass`, `CodeClass` theo cấu trúc phân cấp `@baseclass → Work- → Data- → Embed- → Code-`.
2. THE Data_Modeler SHALL hỗ trợ 12 loại Property: `TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`, `DATETIME`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `IDENTIFIER`, `PASSWORD`, `BINARY`.
3. WHEN một Property được định nghĩa với `computedExpression`, THE Data_Modeler SHALL đăng ký DeclareExpression tương ứng trong BRE để tự động tính toán giá trị.
4. THE Data_Modeler SHALL hỗ trợ kế thừa thuộc tính từ class cha theo cơ chế Pattern Inheritance của Rule_Resolution.
5. THE Data_Modeler SHALL hỗ trợ định nghĩa Data_Page với các cấu hình: `structure` (LIST/PAGE), `scope` (THREAD/REQUESTOR/NODE), `source` (Connector/Activity/Report/Lookup) và `refreshStrategy`.
6. WHEN một Data_Page được tải, THE Data_Modeler SHALL cache kết quả theo `scope` và `refreshStrategy` đã cấu hình.
7. THE Data_Modeler SHALL triển khai Clipboard bằng Scoped_Value của Java 21 để lưu trữ dữ liệu trong phiên làm việc với khả năng truy cập theo đường dẫn thuộc tính (ví dụ: `.Customer.Address.City`).
8. WHEN một class được tạo, THE Data_Modeler SHALL tự động thêm 4 thuộc tính hệ thống: `pxCreateOperator`, `pxCreateDateTime`, `pxUpdateOperator`, `pxUpdateDateTime`.
9. THE Data_Modeler SHALL hỗ trợ export/import định nghĩa class dưới dạng JSON Schema.
10. THE Data_Modeler SHALL cung cấp API: `POST /data/classes`, `GET /data/pages/{name}`, `POST /connectors/{id}/invoke/{method}`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính nhất quán kế thừa**: Với mọi class con, tập thuộc tính của class con SHALL là tập cha của tập thuộc tính class cha (bao gồm tất cả thuộc tính kế thừa).
- **Tính idempotent của Data_Page**: Với Data_Page có scope `NODE` và refreshStrategy `ONCE`, việc tải Data_Page nhiều lần SHALL trả về cùng một kết quả cho đến khi cache bị invalidate.
- **Round-trip JSON Schema**: Với mọi ClassDefinition hợp lệ, export ra JSON Schema rồi import lại SHALL tạo ra ClassDefinition tương đương.

---

### Yêu Cầu 8: Tích Hợp Hệ Thống Bên Ngoài (Integration Engine)

**User Story:** Là một Integration Developer, tôi muốn kết nối nền tảng BPM với các hệ thống bên ngoài qua nhiều giao thức, để trao đổi dữ liệu và kích hoạt quy trình từ các nguồn bên ngoài.

#### Tiêu Chí Chấp Nhận

1. THE Integration_Engine SHALL hỗ trợ 6 loại Connector: `REST`, `SOAP`, `SQL`, `Kafka`, `File`, `Email`.
2. THE Integration_Engine SHALL hỗ trợ 5 phương thức xác thực cho Connector: `NoAuth`, `BasicAuth`, `OAuth2`, `ApiKey`, `Certificate`.
3. WHEN một Connector được gọi, THE Integration_Engine SHALL áp dụng cấu hình Resilience4j bao gồm: Circuit Breaker, Retry (tối đa 3 lần), Timeout.
4. WHEN Circuit Breaker của một Connector chuyển sang trạng thái `OPEN`, THE Integration_Engine SHALL trả về lỗi ngay lập tức mà không gọi hệ thống bên ngoài và kích hoạt sự kiện `connector.circuit.open`.
5. THE Integration_Engine SHALL hỗ trợ request/response mapping để chuyển đổi dữ liệu giữa định dạng bên ngoài và Clipboard của Platform.
6. WHEN một Connector được test, THE Integration_Engine SHALL thực hiện kết nối thử và trả về kết quả kiểm tra trong vòng 10 giây.
7. THE Integration_Engine SHALL ghi log đầy đủ cho mỗi lần gọi Connector bao gồm request, response, thời gian và trạng thái.
8. THE Integration_Engine SHALL hỗ trợ Kafka consumer để nhận sự kiện từ bên ngoài và kích hoạt Case hoặc Flow tương ứng.
9. THE Integration_Engine SHALL cung cấp API: `POST /connectors`, `POST /connectors/{id}/test`, `POST /connectors/{id}/invoke/{method}`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính idempotent của Retry**: Với Connector có cấu hình retry, nếu lần gọi đầu tiên thành công, THE Integration_Engine SHALL không thực hiện thêm lần gọi nào.
- **Tính bảo toàn dữ liệu mapping**: Với mọi request mapping hợp lệ, dữ liệu sau khi mapping SHALL chứa đầy đủ các trường bắt buộc được định nghĩa trong ConnectorMethod.


---

### Yêu Cầu 9: Báo Cáo và Phân Tích (Reporting & BI)

**User Story:** Là một Process Manager, tôi muốn xem báo cáo và dashboard thời gian thực về hiệu suất quy trình và SLA, để ra quyết định dựa trên dữ liệu.

#### Tiêu Chí Chấp Nhận

1. THE Reporting_BI SHALL hỗ trợ 5 loại ReportDefinition: `LIST`, `SUMMARY`, `CHART`, `DASHBOARD_WIDGET`, `EXPORT`.
2. THE Reporting_BI SHALL hỗ trợ 6 loại ChartConfig: `BAR`, `LINE`, `PIE`, `DONUT`, `AREA`, `SCATTER`.
3. WHEN một Report được thực thi, THE Reporting_BI SHALL trả về kết quả trong vòng 3 giây cho tập dữ liệu tối đa 10.000 bản ghi.
4. THE Reporting_BI SHALL hỗ trợ DashboardDefinition với các loại widget: `KPI`, `Chart`, `Worklist`, `SLAGauge`, `Pulse`.
5. THE Reporting_BI SHALL hỗ trợ lọc (filter), sắp xếp (sort) và phân trang (pagination) cho tất cả loại Report.
6. WHEN một Dashboard được tải, THE Reporting_BI SHALL tải song song tất cả widget và hiển thị kết quả trong vòng 5 giây.
7. THE Reporting_BI SHALL hỗ trợ export Report ra định dạng CSV và PDF.
8. THE Reporting_BI SHALL hỗ trợ lên lịch chạy Report tự động và gửi kết quả qua email.
9. THE Reporting_BI SHALL cung cấp SLA Dashboard hiển thị tỷ lệ tuân thủ SLA theo CaseType, Operator và khoảng thời gian.
10. THE Reporting_BI SHALL cung cấp API: `POST /reports`, `GET /reports/{id}/execute`, `GET /dashboards/{id}`.

---

### Yêu Cầu 10: Giao Diện Người Dùng Constellation (UI Engine)

**User Story:** Là một UI Developer, tôi muốn xây dựng form và portal bằng công cụ low-code dựa trên JSON schema, để tạo giao diện nhất quán trên nhiều kênh mà không cần viết CSS/HTML thủ công.

#### Tiêu Chí Chấp Nhận

1. THE UI_Designer SHALL hỗ trợ định nghĩa 4 loại cấu trúc UI: `Section`, `Harness`, `Portal`, `Theme`.
2. THE UI_Designer SHALL cung cấp thư viện 9 loại field component: `TextField`, `DropdownField`, `DatePickerField`, `AutocompleteField`, `CheckboxField`, `RadioGroupField`, `CurrencyField`, `FileUploadField`, `RichTextField`.
3. WHEN một Section được render, THE UI_Designer SHALL hỗ trợ 5 loại layout: `GridLayout`, `ColumnLayout`, `TabLayout`, `RepeatLayout`, `DynamicContainer`.
4. THE UI_Designer SHALL hỗ trợ hệ thống Design Token (màu sắc, typography, spacing, border, shadow) theo ThemeDefinition.
5. WHEN một field được thay đổi giá trị, THE UI_Designer SHALL kích hoạt sự kiện `ui.field.changed` để trigger DeclareExpression và validation tương ứng.
6. THE UI_Designer SHALL hỗ trợ điều kiện hiển thị (visibility condition) cho từng field, section và tab dựa trên WhenRule.
7. THE UI_Designer SHALL render form từ SectionDefinition JSON trong vòng 100ms cho form có tối đa 50 fields.
8. THE UI_Designer SHALL hỗ trợ 3 chế độ field: `EDIT`, `READ`, `AUTO` (tự động chọn dựa trên trạng thái Case).
9. WHERE tính năng đa kênh được bật, THE UI_Designer SHALL tự động điều chỉnh layout cho desktop (≥1024px), tablet (768-1023px) và mobile (<768px).
10. THE UI_Designer SHALL hỗ trợ 4 loại Harness: `PERFORM`, `REVIEW`, `CONFIRM`, `NEW`.
11. THE UI_Designer SHALL hỗ trợ 4 loại Portal: `WORKER`, `MANAGER`, `ADMIN`, `DEVELOPER`.
12. THE UI_Designer SHALL cung cấp API: `GET /ui/sections/{name}`, `GET /ui/render/{caseId}`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính nhất quán render**: Với cùng một SectionDefinition JSON và cùng dữ liệu Clipboard, THE UI_Designer SHALL render ra cùng một cấu trúc HTML.
- **Tính bảo toàn dữ liệu form**: Sau khi người dùng điền form và submit, dữ liệu được lưu vào Clipboard SHALL khớp chính xác với dữ liệu người dùng đã nhập.


---

### Yêu Cầu 11: Quản Lý Phiên Bản và Triển Khai (DevOps Manager)

**User Story:** Là một Lead System Architect, tôi muốn quản lý phiên bản Ruleset và triển khai ứng dụng qua các môi trường, để kiểm soát chất lượng và đảm bảo triển khai an toàn.

#### Tiêu Chí Chấp Nhận

1. THE DevOps_Manager SHALL quản lý vòng đời Ruleset theo 3 trạng thái: `OPEN` → `LOCKED` → `AVAILABLE`.
2. WHEN một Ruleset được chuyển sang `LOCKED`, THE DevOps_Manager SHALL ngăn mọi thay đổi đối với các quy tắc trong Ruleset đó và ghi nhận thời gian khóa.
3. THE DevOps_Manager SHALL hỗ trợ đóng gói (package) một ApplicationDefinition thành artifact để triển khai sang môi trường khác.
4. WHEN một artifact được triển khai, THE DevOps_Manager SHALL chạy pre-deploy checks bao gồm: kiểm tra dependency, kiểm tra Guardrail score và kiểm tra tính tương thích schema.
5. IF pre-deploy checks thất bại, THEN THE DevOps_Manager SHALL từ chối triển khai và trả về danh sách lỗi chi tiết.
6. THE DevOps_Manager SHALL hỗ trợ Guardrail check với điểm số từ 0-100, trong đó điểm dưới 70 SHALL tạo cảnh báo và điểm dưới 50 SHALL chặn triển khai.
7. THE DevOps_Manager SHALL hỗ trợ Rule Explorer cho phép tìm kiếm full-text trên toàn bộ Ruleset Stack.
8. THE DevOps_Manager SHALL hỗ trợ so sánh (diff) giữa hai phiên bản của cùng một quy tắc.
9. THE DevOps_Manager SHALL hỗ trợ tính năng Delegation cho phép Business Owner chỉnh sửa tập con quy tắc được ủy quyền.
10. THE DevOps_Manager SHALL cung cấp API: `POST /deploy`, `POST /guardrails/check`, `GET /rulesets`, `POST /rulesets/{id}/lock`.

---

### Yêu Cầu 12: Dịch Vụ Thông Báo (Notification Service)

**User Story:** Là một Process Designer, tôi muốn gửi thông báo tự động đến người dùng qua nhiều kênh khi có sự kiện quan trọng trong quy trình, để đảm bảo người liên quan được thông tin kịp thời.

#### Tiêu Chí Chấp Nhận

1. THE Notification_Service SHALL hỗ trợ 4 kênh thông báo: `EMAIL`, `SMS`, `PUSH`, `IN_APP`.
2. THE Notification_Service SHALL hỗ trợ NotificationTemplate với Handlebars syntax để render nội dung động từ dữ liệu Case.
3. WHEN một sự kiện kích hoạt thông báo, THE Notification_Service SHALL gửi thông báo trong vòng 5 giây qua kênh được cấu hình.
4. IF việc gửi thông báo thất bại, THEN THE Notification_Service SHALL thử lại tối đa 3 lần với khoảng cách tăng dần (exponential backoff) trước khi ghi nhận lỗi.
5. THE Notification_Service SHALL hỗ trợ thông báo IN_APP hiển thị trong portal của Operator với trạng thái `UNREAD`/`READ`.
6. THE Notification_Service SHALL ghi log đầy đủ cho mỗi thông báo bao gồm kênh, người nhận, nội dung, thời gian gửi và trạng thái.
7. THE Notification_Service SHALL hỗ trợ lên lịch gửi thông báo vào thời điểm cụ thể.
8. WHEN một Operator đọc thông báo IN_APP, THE Notification_Service SHALL cập nhật trạng thái thành `READ` và ghi nhận thời gian đọc.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính idempotent của template render**: Với cùng một NotificationTemplate và cùng dữ liệu Case, nội dung thông báo được render SHALL luôn giống nhau.
- **Tính bảo toàn retry**: Sau tối đa 3 lần retry thất bại, trạng thái thông báo SHALL là `FAILED` và không có lần retry nào thêm được thực hiện.


---

### Yêu Cầu 13: Đa Thuê Bao (Multi-Tenancy)

**User Story:** Là một Platform Administrator, tôi muốn vận hành nhiều tổ chức độc lập trên cùng một hạ tầng, để tối ưu chi phí vận hành trong khi đảm bảo cô lập dữ liệu hoàn toàn.

#### Tiêu Chí Chấp Nhận

1. THE Tenant_Manager SHALL hỗ trợ cô lập dữ liệu theo Tenant bằng cơ chế schema-per-tenant trong PostgreSQL.
2. WHEN một request đến Platform, THE Tenant_Manager SHALL xác định Tenant từ subdomain hoặc JWT claim `tenantId` và thiết lập Scoped_Value tương ứng.
3. THE Tenant_Manager SHALL đảm bảo rằng mọi truy vấn cơ sở dữ liệu SHALL tự động được lọc theo `tenantId` của request hiện tại.
4. IF một request cố gắng truy cập dữ liệu của Tenant khác, THEN THE Tenant_Manager SHALL từ chối và ghi nhận sự kiện bảo mật.
5. THE Tenant_Manager SHALL hỗ trợ cấu hình riêng biệt cho mỗi Tenant: Ruleset Stack, Theme, Authentication provider.
6. THE Tenant_Manager SHALL hỗ trợ tạo, vô hiệu hóa và xóa Tenant thông qua Admin API.
7. WHEN một Tenant bị vô hiệu hóa, THE Tenant_Manager SHALL từ chối tất cả request từ Tenant đó và trả về HTTP 403.
8. THE Tenant_Manager SHALL hỗ trợ giới hạn tài nguyên (resource quota) cho mỗi Tenant: số Case tối đa, số Operator tối đa, dung lượng lưu trữ.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính cô lập tuyệt đối**: Với mọi truy vấn dữ liệu, kết quả trả về SHALL chỉ chứa dữ liệu thuộc về Tenant của request hiện tại.
- **Tính nhất quán tenantId**: Với mọi bản ghi được tạo trong một request, `tenantId` của bản ghi SHALL bằng `tenantId` của request đó.

---

### Yêu Cầu 14: Xác Thực và Phân Quyền (Authentication Service)

**User Story:** Là một Security Administrator, tôi muốn tích hợp hệ thống xác thực với các nhà cung cấp identity bên ngoài và quản lý session an toàn, để đảm bảo chỉ người dùng hợp lệ mới truy cập được hệ thống.

#### Tiêu Chí Chấp Nhận

1. THE Auth_Service SHALL tích hợp Spring Security với hỗ trợ JWT Bearer token cho tất cả API endpoint.
2. THE Auth_Service SHALL hỗ trợ đăng nhập LOCAL với bcrypt password hashing (cost factor ≥ 12).
3. WHEN một JWT access token hết hạn, THE Auth_Service SHALL cho phép làm mới bằng refresh token hợp lệ mà không cần đăng nhập lại.
4. THE Auth_Service SHALL hỗ trợ OIDC integration với các nhà cung cấp: Google, Microsoft Azure AD, Keycloak.
5. WHEN một Operator đăng nhập thất bại 5 lần liên tiếp, THE Auth_Service SHALL khóa tài khoản trong 15 phút và gửi thông báo đến email đã đăng ký.
6. THE Auth_Service SHALL hỗ trợ SAML 2.0 SSO cho tích hợp với hệ thống enterprise identity.
7. THE Auth_Service SHALL hỗ trợ LDAP/Active Directory để đồng bộ thông tin Operator.
8. WHEN một refresh token bị thu hồi (revoke), THE Auth_Service SHALL vô hiệu hóa tất cả access token được phát hành từ refresh token đó.
9. THE Auth_Service SHALL hỗ trợ TOTP-based MFA với QR code enrollment.
10. THE Auth_Service SHALL ghi audit log cho mọi sự kiện xác thực: đăng nhập thành công, thất bại, đăng xuất, làm mới token.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính bảo mật token**: Với mọi JWT được phát hành, token đó SHALL không thể được sử dụng sau khi hết hạn hoặc bị thu hồi.
- **Round-trip xác thực**: Với mọi Operator đăng nhập thành công, JWT được phát hành SHALL chứa đúng `operatorId`, `tenantId` và danh sách `roles`.


---

### Yêu Cầu 15: Công Cụ Thiết Kế Quy Trình Trực Quan (Process Designer)

**User Story:** Là một Business Analyst, tôi muốn thiết kế quy trình nghiệp vụ bằng giao diện kéo-thả BPMN, để mô hình hóa luồng công việc mà không cần viết code.

#### Tiêu Chí Chấp Nhận

1. THE Process_Designer SHALL cung cấp canvas kéo-thả hỗ trợ tất cả 9 loại Shape của Workflow_Engine với biểu diễn trực quan theo chuẩn BPMN 2.0 bằng thư viện `@xyflow/react`.
2. WHEN một Shape được thêm vào canvas, THE Process_Designer SHALL hiển thị panel cấu hình thuộc tính tương ứng ở phía bên phải.
3. THE Process_Designer SHALL hỗ trợ vẽ FlowConnector giữa các Shape bằng cách kéo từ điểm kết nối của Shape nguồn đến Shape đích.
4. WHEN một FlowDefinition được lưu, THE Process_Designer SHALL serialize toàn bộ canvas thành JSON và gửi đến Workflow_Engine để lưu trữ.
5. THE Process_Designer SHALL validate cấu trúc Flow trước khi lưu và hiển thị danh sách lỗi nếu có (ví dụ: Shape không có kết nối đầu ra, Fork không có Join tương ứng).
6. THE Process_Designer SHALL hỗ trợ chế độ xem thực thi (execution view) hiển thị trạng thái hiện tại của FlowInstance trên canvas với màu sắc phân biệt.
7. THE Process_Designer SHALL hỗ trợ undo/redo tối thiểu 50 thao tác trong một phiên thiết kế.
8. WHERE tính năng cộng tác thời gian thực được bật, THE Process_Designer SHALL đồng bộ hóa thay đổi canvas giữa nhiều người dùng qua WebSocket trong vòng 200ms.
9. THE Process_Designer SHALL hỗ trợ import/export FlowDefinition dưới dạng JSON.
10. THE Process_Designer SHALL hiển thị danh sách tất cả FlowDefinition trong ứng dụng với khả năng tìm kiếm và lọc theo tên, loại và trạng thái.

---

### Yêu Cầu 16: Môi Trường Quản Lý Quy Tắc (Rules Management Studio)

**User Story:** Là một Lead System Architect, tôi muốn quản lý phiên bản và vòng đời của tất cả quy tắc nghiệp vụ trong một môi trường tập trung, để kiểm soát chất lượng và triển khai an toàn.

#### Tiêu Chí Chấp Nhận

1. THE Rules_Studio SHALL tổ chức tất cả quy tắc theo Ruleset với vòng đời: `OPEN` → `LOCKED` → `AVAILABLE`.
2. WHEN một Ruleset được chuyển sang trạng thái `LOCKED`, THE Rules_Studio SHALL ngăn mọi thay đổi đối với các quy tắc trong Ruleset đó.
3. THE Rules_Studio SHALL hỗ trợ cơ chế Shadowing: quy tắc trong class con ghi đè quy tắc cùng tên trong class cha mà không làm thay đổi class cha.
4. THE Rules_Studio SHALL hiển thị Rule Explorer cho phép tìm kiếm, lọc và xem tất cả quy tắc theo class, Ruleset, loại và trạng thái.
5. WHEN một quy tắc được mở để chỉnh sửa, THE Rules_Studio SHALL kiểm tra xem Ruleset chứa quy tắc đó có ở trạng thái `OPEN` không; IF không, THEN THE Rules_Studio SHALL từ chối thao tác và hiển thị thông báo lỗi.
6. THE Rules_Studio SHALL hỗ trợ tính năng Delegation cho phép Business Owner chỉnh sửa tập con quy tắc được ủy quyền mà không cần quyền Developer.
7. THE Rules_Studio SHALL hiển thị lịch sử thay đổi (change history) cho mỗi quy tắc bao gồm Operator thay đổi, thời gian và nội dung thay đổi.
8. THE Rules_Studio SHALL hỗ trợ so sánh (diff) giữa hai phiên bản của cùng một quy tắc.
9. WHEN một quy tắc được lưu, THE Rules_Studio SHALL chạy kiểm tra Guardrail và hiển thị cảnh báo nếu có vi phạm.
10. THE Rules_Studio SHALL hỗ trợ tìm kiếm quy tắc theo nội dung (full-text search) trên toàn bộ Ruleset Stack của ứng dụng.


---

### Yêu Cầu 17: Agentic AI Engine

**User Story:** Là một Process Architect, tôi muốn tích hợp AI Agent vào quy trình nghiệp vụ để tự động hóa các tác vụ phức tạp, để giảm thời gian xử lý và tăng độ chính xác.

#### Tiêu Chí Chấp Nhận

1. THE Agentic_Fabric SHALL hỗ trợ 4 loại AI_Agent persona: `CASE_WORKER`, `REVIEWER`, `ANALYST`, `ORCHESTRATOR`.
2. THE Agentic_Fabric SHALL hỗ trợ 5 loại Tool mà AI_Agent có thể gọi: `CASE_ACTION`, `DATA_LOOKUP`, `CONNECTOR_CALL`, `RULE_EVALUATION`, `NOTIFICATION`.
3. WHEN một AI_Agent được thực thi, THE Agentic_Fabric SHALL ghi lại toàn bộ chuỗi quyết định vào Agent_Tracer bao gồm: prompt, tool calls, kết quả và lý do.
4. THE Agentic_Fabric SHALL hỗ trợ kết nối tới 5 nhà cung cấp LLM qua GenConnect: `OpenAI`, `Anthropic`, `Google`, `Azure OpenAI`, `AWS Bedrock`.
5. WHEN một AI_Agent thực hiện CASE_ACTION, THE Agentic_Fabric SHALL yêu cầu xác nhận của con người (human-in-the-loop) nếu hành động được đánh dấu `requiresApproval`.
6. THE Agentic_Fabric SHALL hỗ trợ AgenticProcessFabric để điều phối luồng công việc kết hợp Human + AI + System.
7. THE Agent_Tracer SHALL lưu trữ toàn bộ audit trail cho mọi quyết định AI và không cho phép sửa đổi sau khi ghi.
8. THE Agentic_Fabric SHALL cung cấp API: `POST /agents/{id}/execute`, `GET /agents/{id}/traces`.

---

### Yêu Cầu 18: GenAI Blueprint và Dự Đoán (AI Studio)

**User Story:** Là một Business Analyst, tôi muốn tạo ứng dụng BPM từ mô tả nghiệp vụ bằng ngôn ngữ tự nhiên và sử dụng mô hình dự đoán để tối ưu quy trình, để rút ngắn thời gian phát triển.

#### Tiêu Chí Chấp Nhận

1. THE GenAI_Blueprint SHALL nhận mô tả nghiệp vụ bằng ngôn ngữ tự nhiên và tạo ra Blueprint bao gồm: CaseType, Stages, Steps, DataModel và FlowDefinition đề xuất.
2. WHEN một Blueprint được tạo, THE GenAI_Blueprint SHALL cho phép người dùng xem xét, chỉnh sửa và xác nhận trước khi áp dụng vào ứng dụng.
3. THE Prediction_Studio SHALL hỗ trợ 3 loại Adaptive_Model: `NEXT_BEST_ACTION`, `PROPENSITY`, `PRIORITIZATION`.
4. WHEN một Adaptive_Model được gọi, THE Prediction_Studio SHALL trả về kết quả dự đoán kèm điểm tin cậy (confidence score) trong vòng 200ms.
5. THE Prediction_Studio SHALL tự động cập nhật Adaptive_Model dựa trên kết quả thực tế (outcome feedback) từ các Case đã hoàn thành.
6. THE Prediction_Studio SHALL hỗ trợ TEXT_ANALYTICS để phân loại và trích xuất thông tin từ văn bản không cấu trúc.
7. THE GenAI_Blueprint SHALL cung cấp API: `POST /blueprint/sessions`, `PUT /blueprint/sessions/{id}/confirm`.
8. THE Prediction_Studio SHALL cung cấp API: `POST /predictions/{id}/predict`, `POST /predictions/{id}/feedback`.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính hội tụ của Adaptive_Model**: Sau khi nhận đủ outcome feedback, điểm dự đoán của Adaptive_Model SHALL cải thiện so với baseline ban đầu.
- **Tính minh bạch của AI**: Với mọi quyết định của AI_Agent, Agent_Tracer SHALL chứa đủ thông tin để tái tạo lại chuỗi suy luận dẫn đến quyết định đó.


---

### Yêu Cầu 19: Kiến Trúc Nền Tảng và Package Naming

**User Story:** Là một Java Architect, tôi muốn chuẩn hóa cấu trúc package và cấu hình Spring Boot cho toàn bộ dự án, để đảm bảo tính nhất quán và khả năng bảo trì lâu dài.

#### Tiêu Chí Chấp Nhận

1. THE Platform SHALL sử dụng package naming chuẩn `com.antigravity.pega.*` cho tất cả module, thay thế hoàn toàn `com.example.pega_bpm_backend`.
2. THE Platform SHALL cấu hình Spring Security với JWT filter chain trong module `pega-app` để bảo vệ tất cả API endpoint.
3. THE Platform SHALL cấu hình datasource với HikariCP connection pool trong `pega-app` với các tham số: `maximumPoolSize`, `minimumIdle`, `connectionTimeout`.
4. THE Platform SHALL triển khai EventBus trong `pega-core` sử dụng Spring ApplicationEvents với Virtual_Thread executor để xử lý sự kiện bất đồng bộ.
5. THE Platform SHALL triển khai Scoped_Value trong `pega-core` để truyền `tenantId`, `operatorId` và `accessGroupId` an toàn qua Virtual_Thread.
6. THE Platform SHALL cấu hình Flyway migration để quản lý schema database với naming convention `V{version}__{description}.sql`.
7. THE Platform SHALL cấu hình Actuator endpoints cho health check, metrics và info.
8. THE Platform SHALL hỗ trợ cấu hình môi trường qua Spring profiles: `dev`, `test`, `prod`.
9. THE Platform SHALL triển khai GlobalExceptionHandler để chuẩn hóa format lỗi API theo RFC 7807 (Problem Details).
10. THE Platform SHALL cấu hình CORS cho phép frontend React (Vite dev server port 5173) truy cập API trong môi trường `dev`.

---

### Yêu Cầu 20: Rule Resolution Engine (Core)

**User Story:** Là một Platform Developer, tôi muốn có một engine tìm kiếm quy tắc thống nhất theo thuật toán Situational Layer Cake, để đảm bảo mọi module đều sử dụng cùng một logic phân giải quy tắc.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai thuật toán tìm kiếm theo thứ tự: Current Class → Pattern Inheritance (strip name segments) → Directed Inheritance.
2. WHEN nhiều phiên bản của cùng một quy tắc tồn tại trong cùng một class, THE Rule_Resolution SHALL chọn phiên bản có số version cao nhất.
3. THE Rule_Resolution SHALL áp dụng Shadowing Policy: dừng tìm kiếm tại class đầu tiên (gần nhất) chứa ruleKey tương ứng.
4. THE Rule_Resolution SHALL hỗ trợ Pattern Inheritance bằng cách strip name segments: `A-B-C` → `A-B` → `A` → `@baseclass`.
5. THE Rule_Resolution SHALL hỗ trợ Directed Inheritance theo trường `directedInheritance` hoặc `parentClass` trong ClassRule.
6. WHEN một quy tắc không được tìm thấy sau khi duyệt toàn bộ cây kế thừa, THE Rule_Resolution SHALL trả về `Optional.empty()` và ghi log cảnh báo.
7. THE Rule_Resolution SHALL được sử dụng bởi tất cả module (BRE, Workflow_Engine, UI_Designer) thông qua `RuleResolutionService` trong `pega-core`.
8. THE Rule_Resolution SHALL cache kết quả phân giải với key là `{className}:{ruleName}:{ruleType}` và tự động invalidate khi class hierarchy thay đổi.

#### Thuộc Tính Đúng Đắn (Correctness Properties)

- **Tính xác định**: Với cùng một `className` và `ruleName`, THE Rule_Resolution SHALL luôn trả về cùng một quy tắc (hoặc `empty`) bất kể thứ tự gọi.
- **Tính ưu tiên Shadowing**: Nếu class con và class cha đều có quy tắc cùng tên, THE Rule_Resolution SHALL luôn trả về quy tắc của class con.
- **Tính nhất quán cache**: Kết quả từ cache SHALL luôn giống hệt kết quả tính toán trực tiếp không qua cache với cùng tham số đầu vào.


---

### Yêu Cầu 21: Frontend Dynamic Form và DynamicForm Component

**User Story:** Là một Frontend Developer, tôi muốn có component DynamicForm render form từ JSON schema, để hiển thị giao diện Case phù hợp với từng bước trong quy trình.

#### Tiêu Chí Chấp Nhận

1. THE Platform SHALL tạo component `DynamicForm.jsx` trong `frontend/src/components/portal/` để render form từ SectionDefinition JSON nhận từ API `GET /ui/render/{caseId}`.
2. WHEN một SectionDefinition được nhận, THE DynamicForm SHALL render đúng loại field component tương ứng với `fieldType` trong FieldReference.
3. THE DynamicForm SHALL hỗ trợ validation client-side dựa trên DeclareConstraint được nhúng trong SectionDefinition.
4. WHEN người dùng submit form, THE DynamicForm SHALL gọi API `PUT /cases/{id}/advance` với dữ liệu form đã được validate.
5. THE DynamicForm SHALL hiển thị loading state trong khi chờ API response và error state khi API trả về lỗi.
6. THE DynamicForm SHALL sử dụng file `DynamicForm.css` đã tồn tại cho styling.
7. THE DynamicForm SHALL hỗ trợ chế độ `READ` để hiển thị dữ liệu Case ở dạng chỉ đọc.

---

## Ưu Tiên Triển Khai

Thứ tự triển khai theo mức độ ưu tiên:

1. **Tầng 1 - Core Engines** (Yêu Cầu 19, 20, 1, 2, 3): Kiến trúc nền tảng, Rule Resolution, Case Engine, Workflow Engine, BRE
2. **Tầng 2 - Security & Auth** (Yêu Cầu 14, 5, 13): Authentication, Security RBAC/ABAC, Multi-tenancy
3. **Tầng 3 - Routing & SLA** (Yêu Cầu 4, 6): Assignment Router, SLA Engine
4. **Tầng 4 - Data & Integration** (Yêu Cầu 7, 8): Data Model, Integration Engine
5. **Tầng 5 - UI & Reporting** (Yêu Cầu 10, 15, 9, 21): UI Engine, Process Designer, Reporting, DynamicForm
6. **Tầng 6 - DevOps & Notification** (Yêu Cầu 11, 12, 16): DevOps Manager, Notification Service, Rules Studio
7. **Tầng 7 - AI** (Yêu Cầu 17, 18): Agentic AI Engine, GenAI Blueprint, Prediction Studio


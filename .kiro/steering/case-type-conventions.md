# Case Type & Workflow Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-case` và thiết kế Case Type, dựa trên mô hình của Pega Infinity '25 Case Management Engine. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Case Lifecycle States & Statuses
Mọi Case Instance phải tuân theo vòng đời chuẩn với các prefix trạng thái (status):
- Bắt đầu bằng: `New`
- Chuyển sang xử lý: `Open`
- Chờ duyệt/phản hồi: `Pending-<Lý do>` (Ví dụ: `Pending-Approval`, `Pending-Investigation`)
- Kết thúc: `Resolved-<Kết quả>` (Ví dụ: `Resolved-Completed`, `Resolved-Rejected`, `Resolved-Withdrawn`)

## 2. Core Entities Mapping
Khi ánh xạ các khái niệm từ Pega sang Java/Spring Boot:
- **Case Type**: Entity `CaseTypeDefinition` (lưu định nghĩa blueprint của case).
- **Case Instance**: Entity `CaseInstance` (dữ liệu một case đang chạy). ID phải có dạng prefix, VD: `C-10001`.
- **Stage, Process & Step**: Vòng đời của case chia thành nhiều `Stage` (Giai đoạn). Mỗi Stage chứa một hoặc nhiều `Process` (Quy trình). Các Process trong cùng một Stage có thể được thiết lập chạy song song (parallel) hoặc tuần tự (sequential). Cuối cùng, mỗi Process bao gồm nhiều `Step` (Bước xử lý).
- **Assignment**: Khi một Step yêu cầu người dùng xử lý, phải tạo ra một `Assignment`.

### 2.1. Entity `CaseTypeDefinition`

```java
record CaseTypeDefinition(
    UUID id,
    String caseTypeName,            // VD: "Loan Application", "Onboarding"
    String caseTypeId,              // VD: "Work-Loan", "Work-Onboarding"
    String caseIdPrefix,            // VD: "C", "L", "ONB" → generates "C-10001"
    List<StageDefinition> stages,
    String defaultViewId,           // FK → ViewDefinition (form mặc định)
    LockStrategy lockStrategy,      // Pessimistic hoặc Optimistic
    String slaDefinitionId,         // nullable — SLA tổng cho case
    String rulesetName,
    int rulesetVersion,
    String description,
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}
```

### 2.2. Entity `CaseInstance`

```java
record CaseInstance(
    String caseId,                  // VD: "C-10001" (prefix + sequence)
    UUID caseTypeId,                // FK → CaseTypeDefinition
    String status,                  // VD: "New", "Open", "Pending-Approval", "Resolved-Completed"
    String currentStage,            // tên stage hiện tại
    String assignedTo,              // operator ID (nullable)
    String workQueue,               // work queue name (nullable)
    int urgency,                    // 10 → 100
    JsonNode caseData,              // JSONB — dữ liệu nghiệp vụ động
    String parentCaseId,            // nullable — FK → CaseInstance cha
    String createdBy,
    Instant createdAt,
    Instant updatedAt,
    Instant resolvedAt,             // nullable
    long versionNumber              // cho optimistic locking
) {}
```

## 3. Data Persistence & JSONB
- Dữ liệu động nghiệp vụ của Case (**case_data**) PHẢI được lưu bằng kiểu dữ liệu **JSON/JSONB** trong PostgreSQL. Điều này mô phỏng cơ chế `pzPVStream` (BLOB) của Pega, giúp linh hoạt thay đổi data model mà không cần migrate schema liên tục.
- Các metadata dùng để tìm kiếm, phân quyền, hiển thị danh sách (như `status`, `assigned_to`, `work_queue`, `urgency`, `current_stage`) phải được lưu thành column riêng biệt (exposed columns).

## 4. Stage Transition & Java 21 Pattern Matching
Việc xử lý chuyển Stage bắt buộc sử dụng Java 21 Sealed Interfaces:
```java
sealed interface StageTransition permits AutoAdvance, ManualAdvance, ConditionalAdvance {
    record AutoAdvance(String nextStage) implements StageTransition {}
    record ManualAdvance(String nextStage, String requiredRole) implements StageTransition {}
    record ConditionalAdvance(String nextStage, String whenExpression) implements StageTransition {}
}
```

## 4a. Stage Types (Primary, Alternate, Resolution)

Pega Infinity '25 phân biệt 3 loại Stage trong Case Life Cycle:

### 4a.1. StageType Enum

```java
enum StageType {
    PRIMARY,        // Giai đoạn chính — default path, tuần tự từ trái sang phải
    ALTERNATE,      // Giai đoạn thay thế — deviation từ normal flow (VD: Rejection, Escalation)
    RESOLUTION      // Giai đoạn kết thúc — đánh dấu case resolved, không tự chuyển sang stage khác
}
```

### 4a.2. Stage Definition (mở rộng)

```java
record StageDefinition(
    String stageId,
    String stageName,
    StageType stageType,            // PRIMARY, ALTERNATE, RESOLUTION
    StageTransition transition,     // chỉ áp dụng cho PRIMARY (ALTERNATE/RESOLUTION không auto-advance)
    List<ProcessDefinition> processes,
    String entryCondition,          // nullable — When Rule ID cho ALTERNATE stages
    String resolvedStatus,          // nullable — status khi case resolved (chỉ cho RESOLUTION)
    int order                       // thứ tự hiển thị (PRIMARY stages sắp xếp theo order)
) {}
```

### 4a.3. Quy tắc theo Stage Type

**PRIMARY Stages:**
- Hiển thị trên pipeline chính (thanh ngang) của Case Type Designer.
- Tự động chuyển tiếp khi tất cả processes hoàn thành (theo `StageTransition`).
- Tuần tự từ trái sang phải. Case bắt đầu ở PRIMARY stage đầu tiên.

**ALTERNATE Stages:**
- Hiển thị **bên dưới** pipeline chính (khu vực riêng "Alternate Stages").
- KHÔNG tự động chuyển tiếp — case chỉ vào alternate stage khi:
  - Flow action chuyển stage (ChangeToStageShape).
  - Approval bị reject → tự động vào alternate stage (VD: "Rejection").
  - Manual operator action.
- Từ alternate stage, case có thể quay lại PRIMARY stage hoặc đi đến RESOLUTION stage.
- Pega tự động tạo alternate stage "Rejection" khi thêm Approval step.

**RESOLUTION Stages:**
- Đánh dấu case **kết thúc** (resolved). Mỗi case type phải có ≥ 1 resolution stage.
- Khi case vào resolution stage → status chuyển thành `Resolved-<resolvedStatus>`.
- KHÔNG có transition đi ra (terminal stage).
- Ví dụ: "Resolved-Completed", "Resolved-Rejected", "Resolved-Withdrawn".
- Resolution stages hiển thị ở **cuối cùng bên phải** của pipeline.

### 4a.4. Events bổ sung

| Event | Khi nào |
|-------|---------|
| `case.stage.alternate.entered` | Case chuyển vào alternate stage |
| `case.stage.resolution.entered` | Case vào resolution stage (case resolved) |

## 5. Audit Trail (Lịch sử)
Mọi thao tác thay đổi trạng thái, cập nhật dữ liệu, chuyển giao (routing) trên một Case đều PHẢI lưu vào bảng lịch sử `case_history` để phục vụ audit. Dữ liệu lịch sử là **immutable** (không được sửa xóa).

## 6. Routing (Phân công công việc)
- **Worklist**: Danh sách việc của từng cá nhân (gán qua `assigned_to`).
- **Workbasket / Work Queue**: Hàng đợi của một nhóm, phòng ban (gán qua `work_queue`).
- Khi Case yêu cầu xử lý bởi một người hoặc một nhóm, trạng thái assignment tương ứng phải được tạo và quản lý độc lập với Case.

## 7. Event-Driven & Hooks
Quá trình chuyển đổi của Case cần phát ra các domain events (vd: dùng Spring ApplicationEventPublisher hoặc Kafka) để các module khác tương tác:
- `case.created`
- `case.stage.entered`
- `case.assigned`
- `case.sla.deadline`
- `case.resolved`
Điều này giúp tách biệt module Case với module Notification hay SLA.

## 8. Assignment Lifecycle (Chi tiết)

### 8.1. Entity `Assignment`

```java
record Assignment(
    UUID id,
    String caseInstanceId,      // FK → CaseInstance (VD: "C-10001")
    String flowInstanceId,      // FK → FlowInstance
    String shapeId,             // shape trong flow tạo ra assignment này
    String assignTo,            // operator ID (worklist)
    String workQueue,           // work queue name (workbasket), nullable
    AssignmentStatus status,
    String viewId,              // FK → ViewDefinition (form hiển thị)
    String instructionText,
    int urgency,                // 10 (low) → 100 (critical)
    Instant createdAt,
    Instant deadline,           // nullable — từ SLA
    Instant completedAt         // nullable
) {}

enum AssignmentStatus { OPEN, IN_PROGRESS, COMPLETED, CANCELLED, DELEGATED }
```

### 8.2. Routing Strategies

```java
sealed interface RoutingStrategy permits
    DirectRouting, QueueRouting, RoundRobinRouting, SkillBasedRouting, RuleBasedRouting {

    record DirectRouting(String operatorId) implements RoutingStrategy {}
    record QueueRouting(String workQueueName) implements RoutingStrategy {}
    record RoundRobinRouting(String workQueueName) implements RoutingStrategy {}
    record SkillBasedRouting(
        String workQueueName,
        Map<String, String> requiredSkills  // skill → minimum level
    ) implements RoutingStrategy {}
    record RuleBasedRouting(String routingRuleId) implements RoutingStrategy {}
}
```

### 8.3. Assignment Actions
- **Claim**: Operator lấy assignment từ work queue về worklist cá nhân.
- **Release**: Trả assignment về work queue.
- **Delegate**: Chuyển assignment cho operator khác (ghi audit).
- **Transfer**: Chuyển assignment sang work queue khác.
- **Complete**: Hoàn thành assignment → advance flow.

### 8.4. Events

| Event | Khi nào |
|-------|---------|
| `assignment.created` | Assignment mới được tạo |
| `assignment.claimed` | Operator claim từ queue |
| `assignment.released` | Operator release về queue |
| `assignment.delegated` | Chuyển cho operator khác |
| `assignment.completed` | Assignment hoàn thành |

## 9. Case Hierarchy (Parent-Child)

### 9.1. Quan hệ Case

```java
sealed interface CaseRelation permits ChildCase, SpinOffCase, CoverCase {
    record ChildCase(
        String parentCaseId,
        String childCaseId,
        String childCaseTypeId,
        PropagationMode propagation     // NONE, PARENT_TO_CHILD, BIDIRECTIONAL
    ) implements CaseRelation {}

    record SpinOffCase(
        String sourceCaseId,
        String spinOffCaseId,
        String spinOffCaseTypeId
    ) implements CaseRelation {}

    record CoverCase(
        String coverCaseId,
        List<String> subCaseIds
    ) implements CaseRelation {}
}

enum PropagationMode { NONE, PARENT_TO_CHILD, BIDIRECTIONAL }
```

### 9.2. Quy tắc
- **Child Case**: Tạo từ bên trong flow cha (AutomationShape hoặc Step). Khi parent resolved → tất cả child cases chưa resolved sẽ bị cancel.
- **Spin-off**: Tạo case mới độc lập, copy một phần data từ source case. Không bị ảnh hưởng khi source resolved.
- **Cover Case**: Case cha bao trùm nhiều sub-cases. Cover case chỉ resolved khi TẤT CẢ sub-cases resolved.
- **Data Propagation**: Child case có thể nhận data từ parent (PARENT_TO_CHILD) hoặc đồng bộ 2 chiều (BIDIRECTIONAL).

### 9.3. Events

| Event | Khi nào |
|-------|---------|
| `case.child.created` | Child case được tạo |
| `case.child.resolved` | Child case hoàn thành |
| `case.spinoff.created` | Spin-off case được tạo |
| `case.cover.resolved` | Cover case hoàn thành (tất cả sub-cases done) |

## 10. Case Type UI & Screen Layout (Màn hình Case Type)
Màn hình thiết kế Case Type (Case Type Designer) và màn hình làm việc của Case (Case Worker UI) phải tuân thủ nghiêm ngặt các nguyên tắc thiết kế Constellation UI của Pega Infinity '25.

### 8.1. Cấu trúc màn hình Case Type Designer (Thiết kế Workflow)
*   **Header:** Tên Case Type, Icon, Version, Nút "Save", "Run".
*   **Workflow Tab (Giao diện chính):**
    *   Hiển thị trực quan theo dạng đường ống (pipeline) cho các **Stages**.
    *   Mỗi Stage hiển thị như một cột hoặc một khối ngang lớn.
    *   Bên trong mỗi Stage chứa các **Processes** (có thể chọn chạy tuần tự hoặc song song).
    *   Bên trong Process là danh sách các **Steps** (mỗi step có icon đại diện cho loại hành động: Collect Information, Approval, Send Email, Automation, v.v.).
*   **Data Model / Data Tab:** Quản lý các trường dữ liệu (Properties) gắn với Case.
*   **Views Tab:** Quản lý các UI Form được gọi ra tại các Steps.
*   **Settings Tab:** Cấu hình SLA tổng, Audit, Locking và Routing.

**Chi tiết thiết kế giao diện (Bản nháp cho Kiro sinh React Component):**
*(Kiro bắt buộc đọc kỹ cấu trúc này để sinh ra các component mô phỏng chính xác Pega Constellation UI, thay vì dùng ảnh)*

*   **Header Section:**
    *   Tiêu đề Case (VD: "Onboarding").
    *   Các nút hành động: "Save", "Run", "Actions" (dropdown).
    *   Navigation Tabs: **Workflow**, **Data model**, **Views**, **Settings**.
*   **Workflow Tab (Giao diện chính - Visual Designer):**
    *   **Life cycle canvas:** Khu vực hiển thị dạng Kanban ngang, có thể cuộn ngang.
    *   **Stages (Giai đoạn):** Hiển thị thành các cột lớn (Column/Card). Tiêu đề Stage bao gồm Tên và loại chuyển tiếp (Tự động/Thủ công). Góc phải Stage có menu context (dấu 3 chấm) để cấu hình. Nút "+ Add stage" nằm ở cuối cùng bên phải.
    *   **Processes (Quy trình):** Nằm bên trong mỗi Stage. Một Stage có thể có nhiều Process xếp theo chiều dọc. Header của Process hiển thị Tên quy trình.
    *   **Steps (Bước):** Nằm bên trong Process. Mỗi Step là một thẻ (card) hình chữ nhật nhỏ. Có Icon đại diện cho loại hành động (User icon cho Assignment, Cog icon cho Automation, Checkmark cho Approval). Steps hiển thị dạng read-only overview trên Case Type Designer. Việc thêm/xóa/sắp xếp Steps chỉ thực hiện trong Flow Designer (mở bằng cách click vào tên Process).
    *   **Context Panel (Right Side Drawer):** Khi click vào bất kỳ Stage hoặc Process nào, một Panel bên phải sẽ trượt ra (slide out) để cấu hình chi tiết (Routing: chỉ định người làm, SLA: cấu hình thời gian, Validation, View: chọn form hiển thị). Khi click vào Step, Context Panel hiển thị read-only summary.
*   **Data Model / Data Tab:** Hiển thị dạng bảng (Table) danh sách các trường dữ liệu (Field Name, Type, ID, Options). Có nút "+ Add field".
*   **Views Tab:** Trình tạo Form (Form Builder) kéo thả, cấu hình xem trường dữ liệu nào (Read-only, Required, Optional) hiển thị ở Step nào.
*   **Settings Tab:** Cấu hình chung cho Case Type (General, SLA tổng, Security/Audit).

### 8.2. Cấu trúc màn hình xử lý Case (Case Worker UI - Giao diện cho End-User)
Khi người dùng mở một Case để xử lý (thực hiện Assignment), màn hình phải có layout 3 cột chuẩn của Constellation:
*   **Vùng trên cùng (Case Header & Path):**
    *   Hiển thị Icon Case, ID (VD: `C-1001`), Tiêu đề Case và Label Status (VD: `Pending-Approval`).
    *   **Stages Path (Thanh tiến trình):** Hiển thị dạng Chevron Stepper trải dài theo chiều ngang, đánh dấu các Stage đã qua (Màu xanh/Hoàn thành), Stage hiện tại (Đậm/Đang Active) và các Stage tương lai (Xám).
*   **Cột trái (Summary Panel - 25% chiều rộng):** Hiển thị tóm tắt thông tin quan trọng nhất của Case dưới dạng Key-Value (Trạng thái, Urgency, SLA Deadlines, Người tạo). Vùng này luôn ghim cố định khi cuộn trang.
*   **Vùng giữa (Work Area - 50% chiều rộng):** Hiển thị **Form** hiện tại do Step yêu cầu (vd: Điền thông tin cá nhân, Phê duyệt). Cuối form là các nút Action như "Submit", "Approve", "Reject", "Cancel". Đây là nơi người dùng tương tác chính.
*   **Cột phải (Utilities/Collaboration - 25% chiều rộng):** Chứa các tab hỗ trợ nghiệp vụ:
    *   **Pulse/Comments:** Nơi người dùng thảo luận, tag tên nhau.
    *   **Attachments:** Danh sách file đính kèm, có nút Upload.
    *   **Audit/History:** Log ghi nhận mọi thay đổi, ai làm gì, vào thời gian nào.

## 11. Case Locking

### 11.1. Core Concepts
Khi nhiều người cùng truy cập một case, cần cơ chế locking để tránh xung đột dữ liệu. Pega cung cấp 2 chiến lược cấu hình ở **Case Type level** (Settings tab):
- **Allow one user** (Pessimistic locking) — mặc định.
- **Allow multiple users** (Optimistic locking) — cho phép nhiều người xử lý đồng thời.

### 11.2. Locking Strategies

```java
sealed interface LockStrategy permits PessimisticLock, OptimisticLock {
    // Allow one user — exclusive lock khi mở case
    record PessimisticLock(
        String lockedBy,            // operator ID
        Instant lockedAt,
        Instant lockExpiresAt,      // auto-release sau timeout
        int lockTimeoutMinutes      // default: 30
    ) implements LockStrategy {}

    // Allow multiple users — không lock, check version khi save
    record OptimisticLock(
        long versionNumber          // tăng mỗi lần save thành công
    ) implements LockStrategy {}
}
```

### 11.3. Pessimistic Locking (Allow one user)
- Khi operator mở case/assignment → hệ thống **lock exclusive** case đó.
- Operator khác mở cùng case → chỉ xem **read-only**, không thể edit.
- Lock tự giải phóng khi:
  - Operator submit/complete assignment.
  - Operator đóng case (navigate away).
  - Hết **lock timeout** (default 30 phút) — tránh deadlock khi user đóng browser.
- **Force unlock**: Admin có privilege `CanForceUnlock` để giải phóng lock thủ công.

### 11.4. Optimistic Locking (Allow multiple users)
- **Nhiều operator có thể mở và edit cùng một case đồng thời.**
- Mỗi case có `versionNumber`, tăng mỗi lần save thành công.
- Khi operator submit:
  1. Hệ thống check `versionNumber` hiện tại trong DB.
  2. Nếu version **khớp** → save thành công, tăng version.
  3. Nếu version **đã thay đổi** (người khác save trước) → **conflict**: hiển thị thông báo yêu cầu reload case, xem lại thay đổi, và nhập lại dữ liệu.
- Người save đầu tiên "thắng" (first-writer-wins).
- Phù hợp cho case cần nhiều người review/cập nhật song song (VD: manager xem case trong khi case worker đang xử lý).

### 11.5. Child Case Locking
- Child case **kế thừa** locking strategy từ parent case. Không thể cấu hình khác.
- Với **Pessimistic**: Khi user mở child case → parent case cũng bị lock (tự động, ngầm). Cả 2 records lock được tạo.
- Tùy chọn: **"Allow other users to access parent case when child case is opened"** — cho phép user khác vẫn edit parent trong khi child đang bị lock.
- Với **Optimistic**: Parent case không bị lock khi mở child case. Không cần cấu hình thêm.
- Lock timeout của child case phải **nhỏ hơn** lock timeout của parent case.

### 11.6. Automated Actions & Locking
- Khi dùng automated action (activity, automation shape) để update case → phải **check lock** trước khi thao tác.
- Nếu case đang bị lock → activity phải xử lý (chờ, skip, hoặc báo lỗi).
- Sau khi hoàn thành → phải **release lock**.

### 11.7. Lock Events

| Event | Khi nào |
|-------|---------|
| `case.locked` | Case bị lock bởi operator (pessimistic) |
| `case.unlocked` | Case được unlock (hoàn thành, timeout, hoặc navigate away) |
| `case.lock.stolen` | Admin force unlock |
| `case.lock.conflict` | Optimistic lock conflict — version mismatch khi save |

### 11.8. UI Behavior

**Pessimistic mode:**
- Khi case đang bị lock bởi người khác → hiển thị banner: "Case đang được xử lý bởi [Operator Name]. Bạn chỉ có thể xem."
- Form chuyển sang **read-only mode**.
- Nút "Request Lock" cho phép gửi yêu cầu chuyển lock (tạo notification cho người đang giữ lock).

**Optimistic mode:**
- Tất cả users mở case ở **edit mode** bình thường.
- Khi submit gặp conflict → hiển thị dialog: "Case đã được cập nhật bởi [Operator Name]. Vui lòng tải lại case để xem thay đổi và nhập lại dữ liệu của bạn."
- 2 options: **"Reload case"** (mất thay đổi chưa save) hoặc **"Close without saving"**.

## 12. Pulse / Social Collaboration

### 12.1. Entity

```java
record PulseMessage(
    UUID id,
    String caseInstanceId,      // FK → CaseInstance
    String authorId,            // FK → OperatorProfile
    String content,             // markdown text
    List<String> mentions,      // operator IDs được tag (@mention)
    List<String> attachmentIds, // FK → Attachment
    Instant createdAt
) {}
```

### 12.2. Quy tắc
- Pulse messages hiển thị trong tab "Pulse/Comments" của Case Worker UI (cột phải).
- Khi `@mention` một operator → tạo IN_APP notification cho người đó.
- Pulse messages là **immutable** (không sửa, chỉ thêm mới).
- Hỗ trợ filter theo thời gian và tìm kiếm nội dung.

## 13. Case Attachments

### 13.1. Attachment Types
Pega hỗ trợ 4 loại attachment (tương đương Data-WorkAttach-* classes):

```java
sealed interface CaseAttachment permits FileAttachment, NoteAttachment, UrlAttachment, ContentAttachment {

    record FileAttachment(
        UUID id,
        String caseInstanceId,      // FK → CaseInstance
        String fileName,
        String mimeType,            // VD: "application/pdf", "image/png"
        long fileSizeBytes,
        String storagePath,         // path trong file storage (S3, local, CMIS)
        String category,            // VD: "Document", "Evidence", "Correspondence", "Photo"
        String uploadedBy,          // operator ID
        Instant uploadedAt
    ) implements CaseAttachment {}

    record NoteAttachment(
        UUID id,
        String caseInstanceId,
        String noteText,            // plain text hoặc markdown
        String category,
        String createdBy,
        Instant createdAt
    ) implements CaseAttachment {}

    record UrlAttachment(
        UUID id,
        String caseInstanceId,
        String url,                 // external URL
        String displayName,
        String category,
        String addedBy,
        Instant addedAt
    ) implements CaseAttachment {}

    record ContentAttachment(
        UUID id,
        String caseInstanceId,
        String contentRepositoryId, // FK → external ECM/CMIS repository
        String externalContentId,   // ID trong external system
        String displayName,
        String category,
        String addedBy,
        Instant addedAt
    ) implements CaseAttachment {}
}
```

### 13.2. Attachment Categories
Categories kiểm soát quyền truy cập attachment theo nhóm:

```java
record AttachmentCategory(
    String categoryName,            // VD: "Document", "Evidence", "Correspondence"
    String description,
    List<String> allowedMimeTypes,  // nullable — null = tất cả types
    long maxFileSizeBytes,          // giới hạn kích thước file
    List<String> accessRoles        // roles được phép xem attachments trong category này
) {}
```

### 13.3. Quy tắc
- Attachments hiển thị trong tab "Attachments" của Case Worker UI (cột phải).
- Mỗi attachment thuộc một **category** — categories kiểm soát visibility theo role.
- File storage hỗ trợ: Local filesystem, Amazon S3, Azure Blob, CMIS (SharePoint, Alfresco).
- Attachments là **immutable** — không sửa, chỉ thêm mới hoặc xóa (soft delete).
- `AttachContentShape` trong flow tự động tạo attachment từ property path.

### 13.4. Events

| Event | Khi nào |
|-------|---------|
| `case.attachment.added` | Attachment mới được thêm |
| `case.attachment.deleted` | Attachment bị xóa (soft delete) |
| `case.attachment.downloaded` | Attachment được download (audit) |

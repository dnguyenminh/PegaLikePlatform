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

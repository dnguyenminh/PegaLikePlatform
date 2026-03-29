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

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

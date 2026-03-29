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

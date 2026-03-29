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

## PHẦN M: TESTING STRATEGY

> **Mục đích:** Phần này đặc tả chiến lược kiểm thử cho BPM Platform — bao gồm Property-Based Testing với jqwik, Integration Testing, E2E Testing, và Performance Testing.

### Yêu Cầu M1: Unit Testing — Kiểm Thử Đơn Vị

**User Story:** Là một Developer, tôi muốn có framework unit testing chuẩn hóa, để viết test nhanh và đáng tin cậy cho mọi module.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng JUnit 5 + Mockito cho unit testing.
2. THE BPM_Platform SHALL sử dụng `@MockitoBean` (Spring Boot 3.5) thay vì `@MockBean` (deprecated) trong tất cả Spring test classes.
3. THE BPM_Platform SHALL đạt code coverage tối thiểu 80% cho business logic (service layer) và 70% cho toàn bộ codebase.
4. EACH module SHALL có test structure mirror production code: `src/test/java/vn/com/fecredit/bpm/<module>/`.
5. THE BPM_Platform SHALL sử dụng AssertJ cho assertions thay vì JUnit built-in assertions.
6. THE BPM_Platform SHALL sử dụng Testcontainers cho tests cần PostgreSQL thực (repository tests).

### Yêu Cầu M2: Property-Based Testing — Kiểm Thử Dựa Trên Thuộc Tính

**User Story:** Là một Quality Engineer, tôi muốn áp dụng Property-Based Testing cho các component quan trọng, để phát hiện edge cases mà example-based testing bỏ sót.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng jqwik (Java Property-Based Testing framework) cho property-based tests.
2. THE BPM_Platform SHALL viết property-based tests cho các component sau:

**Round-Trip Properties (Serialization):**
| Component | Property |
|-----------|----------|
| Clipboard Serialization | `deserialize(serialize(page)) == page` |
| Rule JSONB Serialization | `fromJson(toJson(rule)) == rule` |
| Data Transform Execution | `transform(inverse_transform(data)) == data` (cho invertible transforms) |
| JSON Mapping (G49) | `parse(format(clipboardData)) == clipboardData` |
| XML Mapping (G48/G53) | `parseXml(formatXml(data)) == data` |

**Invariant Properties:**
| Component | Property |
|-----------|----------|
| Rule Resolution | `resolve(className, ruleName, ruleType)` luôn trả về Rule có version cao nhất |
| Pattern Inheritance | Số segments trong className giảm dần qua mỗi bước strip |
| Case Lifecycle | Case status luôn tuân theo state machine hợp lệ (New → Open → Pending/Resolved) |
| PageList Operations | `pageList.add(item); pageList.size() == oldSize + 1` |

**Idempotence Properties:**
| Component | Property |
|-----------|----------|
| Rule Resolution Cache | `resolve(x) == resolve(x)` (cùng input, cùng output) |
| Data Page Load | `loadDataPage(name) == loadDataPage(name)` (idempotent khi cache hit) |
| Event Deduplication | Processing cùng eventId 2 lần cho kết quả giống 1 lần |

**Metamorphic Properties:**
| Component | Property |
|-----------|----------|
| DecisionTable | Thêm row không match → kết quả không đổi |
| Access Policy | Thêm deny rule → quyền chỉ giảm, không tăng |
| SLA Calculation | Tăng deadline → thời gian còn lại tăng |

3. THE BPM_Platform SHALL chạy property-based tests với tối thiểu 1000 iterations mỗi property.
4. THE BPM_Platform SHALL sử dụng jqwik `@Provide` methods để tạo custom Arbitraries cho domain objects (CaseInstance, Rule, ClipboardPage).

### Yêu Cầu M3: Integration Testing — Kiểm Thử Tích Hợp

**User Story:** Là một Developer, tôi muốn có integration tests kiểm tra tương tác giữa các module, để đảm bảo các module hoạt động đúng khi kết hợp.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Spring Boot `@SpringBootTest` với Testcontainers cho integration tests.
2. THE BPM_Platform SHALL cung cấp `@BpmIntegrationTest` meta-annotation bao gồm: `@SpringBootTest`, `@Testcontainers`, `@ActiveProfiles("test")`.
3. THE BPM_Platform SHALL cung cấp shared Testcontainers config: PostgreSQL 16, Kafka (nếu cần), Redis (nếu cần).
4. THE BPM_Platform SHALL viết integration tests cho các luồng chính:
   - Tạo Case → Chạy Flow → Tạo Assignment → Complete Assignment → Resolve Case
   - Rule Resolution qua Pattern Inheritance + Directed Inheritance
   - Data Page load → cache → refresh
   - Connector call → Circuit Breaker → Retry → DLQ
5. THE BPM_Platform SHALL sử dụng `@Sql` annotation để setup test data từ SQL scripts.
6. EACH integration test SHALL chạy trong transaction riêng và rollback sau khi hoàn thành.

### Yêu Cầu M4: E2E Testing — Kiểm Thử End-to-End

**User Story:** Là một QA Engineer, tôi muốn có E2E tests kiểm tra toàn bộ luồng từ UI đến database, để đảm bảo hệ thống hoạt động đúng từ góc nhìn người dùng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Playwright cho E2E testing (browser automation).
2. THE BPM_Platform SHALL sử dụng Serenity BDD cho test reporting và living documentation.
3. THE BPM_Platform SHALL viết E2E tests cho các luồng nghiệp vụ chính:
   - Login → Navigate Dev Studio → Tạo Case Type → Tạo Flow → Save
   - Login → Operator Portal → Mở Case → Complete Assignment → Resolve
   - Login → Admin Console → Quản lý Tenants → Cấu hình
4. THE BPM_Platform SHALL hỗ trợ chạy E2E tests trong CI/CD pipeline với headless browser.
5. THE BPM_Platform SHALL capture screenshots khi test fail để hỗ trợ debugging.
6. THE BPM_Platform SHALL hỗ trợ test data seeding: API endpoint `POST /api/test/seed` (chỉ bật trong profile `test`).

### Yêu Cầu M5: Performance Testing — Kiểm Thử Hiệu Năng

**User Story:** Là một Performance Engineer, tôi muốn có performance tests đo lường throughput và latency, để đảm bảo hệ thống đáp ứng yêu cầu F3 (Performance).

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Gatling hoặc k6 cho performance testing.
2. THE BPM_Platform SHALL có performance test scenarios:
   - `case_creation_load` — Tạo 1000 Cases/phút, đo latency P50/P95/P99
   - `rule_resolution_throughput` — 10.000 Rule Resolution calls/giây
   - `concurrent_users` — 500 concurrent users thao tác trên Operator Portal
   - `data_page_cache_hit` — 50.000 Data Page reads/giây (cache hit)
   - `flow_execution_load` — 100 Flows chạy đồng thời
3. THE BPM_Platform SHALL đạt performance targets (tham chiếu F3):
   - Rule Resolution: ≤ 5ms (cache hit), ≤ 50ms (cache miss)
   - Case Creation: ≤ 200ms (P95)
   - DecisionTable evaluation (≤ 1000 rows): ≤ 50ms
   - API response time: ≤ 500ms (P95) cho mọi endpoint
4. THE BPM_Platform SHALL chạy performance tests trong CI/CD pipeline (nightly build) và fail build nếu vượt ngưỡng.

---

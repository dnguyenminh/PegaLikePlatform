## PHẦN N: DEPLOYMENT & DEVOPS

> **Mục đích:** Phần này đặc tả yêu cầu về triển khai, CI/CD, và vận hành cho BPM Platform — đảm bảo quy trình phát triển và triển khai chuyên nghiệp, tự động hóa.

### Yêu Cầu N1: Docker Containerization — Đóng Gói Container

**User Story:** Là một DevOps Engineer, tôi muốn hệ thống được đóng gói thành Docker containers, để triển khai nhất quán trên mọi môi trường.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL có `Dockerfile` multi-stage build: stage 1 (Gradle build), stage 2 (JRE 21 runtime).
2. THE Docker image SHALL sử dụng `eclipse-temurin:21-jre-alpine` làm base image để giảm kích thước.
3. THE Docker image SHALL chạy application dưới non-root user (`bpm:bpm`, UID 1000).
4. THE BPM_Platform SHALL có `docker-compose.yml` cho local development với services: `bpm-app` (Spring Boot), `postgres` (PostgreSQL 16), `kafka` (Kafka — optional), `prometheus` (Prometheus — optional), `grafana` (Grafana — optional).
5. THE Docker image SHALL hỗ trợ cấu hình qua environment variables: `SPRING_PROFILES_ACTIVE`, `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `KAFKA_BOOTSTRAP_SERVERS`.
6. THE Docker image SHALL có health check: `HEALTHCHECK CMD curl -f http://localhost:8080/actuator/health/liveness || exit 1`.
7. THE Docker image size SHALL không vượt quá 300MB.

### Yêu Cầu N2: CI/CD Pipeline — Quy Trình Tích Hợp & Triển Khai Liên Tục

**User Story:** Là một DevOps Engineer, tôi muốn có CI/CD pipeline tự động hóa build, test, và deploy, để giảm thời gian release và tăng chất lượng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL có CI/CD pipeline definition (GitHub Actions hoặc GitLab CI) với các stages:
   - `build` — Gradle build + compile
   - `unit-test` — Chạy unit tests + property-based tests
   - `integration-test` — Chạy integration tests với Testcontainers
   - `code-quality` — SonarQube analysis, code coverage report
   - `docker-build` — Build Docker image
   - `deploy-dev` — Deploy lên môi trường DEV (auto)
   - `deploy-qa` — Deploy lên QA (manual approval)
   - `deploy-prod` — Deploy lên PROD (manual approval + 2 approvers)
2. THE CI pipeline SHALL fail nếu: unit test fail, code coverage < 70%, SonarQube quality gate fail, Docker build fail.
3. THE CI pipeline SHALL chạy trong tối đa 15 phút cho stages build + unit-test + integration-test.
4. THE BPM_Platform SHALL sử dụng semantic versioning: `MAJOR.MINOR.PATCH` (VD: `1.2.3`).
5. THE CI pipeline SHALL tự động tag Docker image với: `latest`, `{version}`, `{git-sha}`.

### Yêu Cầu N3: Database Migration — Quản Lý Schema Database

**User Story:** Là một Database Administrator, tôi muốn database schema changes được quản lý bằng migration scripts, để đảm bảo schema nhất quán giữa các môi trường.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Flyway cho database migration management (tham chiếu F1).
2. THE migration scripts SHALL nằm trong `src/main/resources/db/migration/` với naming convention: `V{version}__{description}.sql` (VD: `V001__create_rules_table.sql`).
3. THE BPM_Platform SHALL hỗ trợ tenant-aware migration: migration scripts chạy cho mỗi tenant schema.
4. THE BPM_Platform SHALL có migration scripts cho shared schema: `src/main/resources/db/migration/shared/`.
5. THE BPM_Platform SHALL có migration scripts cho tenant schema: `src/main/resources/db/migration/tenant/`.
6. THE BPM_Platform SHALL KHÔNG cho phép sửa migration scripts đã chạy — chỉ thêm scripts mới.
7. WHEN migration fail, THE BPM_Platform SHALL rollback transaction và ghi log ERROR với chi tiết lỗi.
8. THE BPM_Platform SHALL cung cấp API kiểm tra migration status: `GET /api/admin/migrations` trả về danh sách migrations đã chạy và pending.

### Yêu Cầu N4: Environment Configuration — Cấu Hình Môi Trường

**User Story:** Là một DevOps Engineer, tôi muốn cấu hình hệ thống được quản lý theo môi trường (DEV, QA, UAT, PROD), để triển khai an toàn và nhất quán.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL sử dụng Spring Profiles cho environment-specific configuration: `dev`, `qa`, `uat`, `prod`.
2. THE BPM_Platform SHALL có file cấu hình: `application.yml` (shared), `application-dev.yml`, `application-qa.yml`, `application-uat.yml`, `application-prod.yml`.
3. THE BPM_Platform SHALL hỗ trợ override config qua environment variables (12-Factor App).
4. THE BPM_Platform SHALL KHÔNG lưu secrets (passwords, API keys) trong config files — sử dụng environment variables hoặc external secret manager.
5. THE BPM_Platform SHALL hỗ trợ config refresh tại runtime qua Spring Cloud Config hoặc `@RefreshScope` cho selected beans.
6. THE BPM_Platform SHALL log active profile và config sources khi khởi động (INFO level).

### Yêu Cầu N5: Blue-Green Deployment — Triển Khai Không Downtime

**User Story:** Là một Release Manager, tôi muốn triển khai phiên bản mới mà không có downtime, để người dùng không bị gián đoạn.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ blue-green deployment: hai bản (blue/green) chạy song song, traffic được chuyển qua load balancer.
2. THE BPM_Platform SHALL đảm bảo database migration backward-compatible: schema mới phải tương thích với code cũ trong giai đoạn chuyển đổi.
3. THE BPM_Platform SHALL hỗ trợ graceful shutdown: khi nhận SIGTERM, hoàn thành requests đang xử lý (tối đa 30s) trước khi tắt.
4. THE BPM_Platform SHALL hỗ trợ readiness probe: chỉ nhận traffic khi application đã sẵn sàng (database connected, cache warmed up).
5. WHEN deployment mới gặp lỗi (health check fail), THE BPM_Platform SHALL hỗ trợ rollback tự động về version trước.
6. THE BPM_Platform SHALL hỗ trợ canary deployment: chuyển 10% traffic sang version mới, monitor metrics, rồi tăng dần lên 100%.

### Yêu Cầu N6: Backup & Disaster Recovery — Sao Lưu & Khôi Phục

**User Story:** Là một Database Administrator, tôi muốn có chiến lược backup và disaster recovery, để đảm bảo dữ liệu không bị mất trong mọi tình huống.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ automated database backup: full backup hàng ngày, incremental backup mỗi giờ.
2. THE BPM_Platform SHALL lưu backup tại ít nhất 2 locations (local + remote storage).
3. THE BPM_Platform SHALL hỗ trợ point-in-time recovery (PITR) cho PostgreSQL sử dụng WAL archiving.
4. THE BPM_Platform SHALL có Recovery Point Objective (RPO) tối đa 1 giờ và Recovery Time Objective (RTO) tối đa 4 giờ.
5. THE BPM_Platform SHALL có documented disaster recovery procedure và chạy DR drill ít nhất 1 lần/quý.
6. THE BPM_Platform SHALL hỗ trợ export/import tenant data: `POST /api/admin/tenants/{id}/export` và `POST /api/admin/tenants/{id}/import` cho tenant migration.

---

*Tài liệu này là phiên bản mở rộng của BRD với 14 phần (A–N). Các phần H–N bổ sung đặc tả chi tiết cho Clipboard & Data Virtualization, Event-Driven Architecture, Multi-Tenancy, Monitoring & Observability, Error Handling & Resilience, Testing Strategy, và Deployment & DevOps. Vui lòng review và phản hồi để tinh chỉnh.*


---

# AntiGravity BPM Platform

Enterprise-grade BPM platform lấy cảm hứng từ Pega Infinity '25, xây dựng trên Java 21 + Spring Boot 3.5 + React 19.

---

## Yêu cầu hệ thống

| Công cụ | Phiên bản tối thiểu |
|---------|---------------------|
| Java    | 21+                 |
| Node.js | 20+                 |
| npm     | 10+                 |
| Docker  | 24+                 |
| Gradle  | 8+ (wrapper đã có sẵn) |

---

## Cấu trúc project

```
antigravity-bpm-platform/
├── pega-app/               ← Spring Boot main application + Shell SPA
│   └── frontend/           ← Shell SPA (React, Vite)
├── pega-core/              ← Core: UIModule interface, EventBus, RuleResolution
├── pega-case/              ← Case Management Engine + UI module
├── pega-workflow/          ← Workflow Engine + UI module
├── pega-decision/          ← Business Rules Engine + UI module
├── pega-data/              ← Data Model & Clipboard + UI module
├── pega-integration/       ← Integration Engine + UI module
├── pega-sla/               ← SLA Engine + UI module
├── pega-security/          ← RBAC/ABAC Engine + UI module
├── pega-reporting/         ← Reporting & BI + UI module
├── pega-notification/      ← Notification Service
├── pega-agentic/           ← Agentic AI Engine & GenAI Blueprint
├── pega-ui/                ← UI Engine (backend)
└── gradle/
    └── frontend.gradle     ← Reusable Gradle script cho module frontends
```

---

## Kiến trúc Frontend — Plugin-based UI

Toàn bộ UI chạy trên **một server duy nhất** (`pega-app`, port 8080). Không có multi-server.

```
pega-app (Spring Boot — port 8080)
  ├── GET /ui/*              → Shell SPA (React)
  ├── GET /ui/modules/<id>/* → Module JS chunks (từ module JARs)
  └── GET /api/ui/manifest   → Manifest JSON (danh sách modules)

Mỗi pega-* module JAR chứa:
  static/modules/<moduleId>/
    <moduleId>-module.js     ← Vite library build (ES module)
```

**Cơ chế hoạt động:**
1. Mỗi module implement `UIModule` interface → đăng ký như Spring `@Component`
2. `pega-app` inject tất cả `UIModule` beans → tổng hợp manifest tại `GET /api/ui/manifest`
3. Shell SPA fetch manifest → lazy-load JS chunk của từng module theo route
4. Thêm module mới = thêm JAR vào classpath, không cần sửa shell

---

## Khởi động

### 1. Khởi động database

```bash
docker-compose up -d
```

### 2. Production — chạy toàn bộ (1 lệnh)

Build frontend của tất cả modules + shell, rồi chạy Spring Boot:

```bash
./gradlew :pega-app:bootRun
```

Truy cập: **http://localhost:8080**

> Lần đầu chạy sẽ mất vài phút vì Gradle tự động build tất cả module frontends và shell SPA trước khi khởi động.

### 3. Development — hot reload cho shell

Khi đang phát triển UI, dùng 2 terminal để có HMR (Hot Module Replacement):

```bash
# Terminal 1 — Spring Boot backend + module assets
./gradlew :pega-app:bootRun

# Terminal 2 — Vite dev server cho shell (HMR, proxy đến :8080)
cd pega-app/frontend
npm install
npm run dev
```

Truy cập: **http://localhost:5173**

Shell Vite tự proxy `/api` và `/ui/modules` về Spring Boot tại port 8080.

### 4. Development — sửa frontend của một module

Khi sửa UI của module cụ thể (ví dụ `pega-case`):

```bash
# Build module và copy assets vào Spring Boot resources
./gradlew :pega-case:copyFrontendToResources

# Spring Boot DevTools tự reload (nếu đang chạy bootRun)
# Hoặc restart: ./gradlew :pega-app:bootRun
```

---

## Gradle Frontend Tasks

| Task | Mô tả |
|------|-------|
| `./gradlew :pega-app:bootRun` | Build tất cả + chạy server (production) |
| `./gradlew buildAllFrontends` | Build tất cả module frontends → copy vào JARs |
| `./gradlew buildShellFrontend` | Build shell SPA (pega-app/frontend) |
| `./gradlew buildFullFrontend` | Build tất cả modules + shell |
| `./gradlew build` | Full build: Java + frontend + tests |
| `./gradlew :pega-case:buildFrontend` | Build frontend của một module |
| `./gradlew :pega-case:copyFrontendToResources` | Build + copy assets vào JAR resources |

---

## API & Monitoring

Sau khi server chạy tại `http://localhost:8080`:

| Endpoint | Mô tả |
|----------|-------|
| `http://localhost:8080` | UI chính |
| `http://localhost:8080/swagger-ui.html` | API documentation |
| `http://localhost:8080/api/ui/manifest` | Danh sách UI modules đã đăng ký |
| `http://localhost:8080/actuator/health` | Health check |
| `http://localhost:8080/actuator/metrics` | Metrics |

---

## Thêm module UI mới

1. Implement `UIModule` interface từ `pega-core`:
   ```java
   @Component
   @BpmUIModule
   public class MyModuleUIModule implements UIModule {
       @Override public String moduleId()    { return "my-module"; }
       @Override public String displayName() { return "My Module"; }
       @Override public String icon()        { return "🔧"; }
       @Override public int order()          { return 10; }
       @Override public List<NavItem> navItems() { ... }
       @Override public List<RouteDefinition> routes() { ... }
   }
   ```
2. Tạo `frontend/` với Vite library mode, entry `src/index.js`:
   ```js
   export { default } from './MyModuleApp.jsx'
   export { routes, navItems } from './routes.jsx'
   ```
3. Thêm vào `build.gradle`: `apply from: rootProject.file('gradle/frontend.gradle')`
4. Thêm JAR vào dependencies của `pega-app` — shell tự phát hiện

---

## Testing

```bash
# Tất cả tests
./gradlew test

# Test một module
./gradlew :pega-case:test
```

Dùng `@MockitoBean` thay cho `@MockBean` (deprecated từ Spring Boot 3.4).

---

## Package naming

Tất cả Java packages: `vn.com.fecredit.bpm.<module>`

| Module | Package |
|--------|---------|
| pega-core | `vn.com.fecredit.bpm.core` |
| pega-case | `vn.com.fecredit.bpm.case_` |
| pega-workflow | `vn.com.fecredit.bpm.workflow` |
| pega-decision | `vn.com.fecredit.bpm.decision` |
| pega-data | `vn.com.fecredit.bpm.data` |
| pega-integration | `vn.com.fecredit.bpm.integration` |
| pega-sla | `vn.com.fecredit.bpm.sla` |
| pega-security | `vn.com.fecredit.bpm.security` |
| pega-reporting | `vn.com.fecredit.bpm.reporting` |
| pega-app | `vn.com.fecredit.bpm.app` |

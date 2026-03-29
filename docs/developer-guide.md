# Developer Guide — BPM Platform
# Hướng Dẫn Dành Cho Developer

> **Audience / Đối tượng:** Java Developer, Frontend Developer, DevOps Engineer  
> **Stack:** Java 21 · Spring Boot 3.5 · React 19 · Vite · PostgreSQL 15 · Gradle 8

---

## 1. Prerequisites / Yêu Cầu Môi Trường

| Tool | Min Version | Notes |
|------|-------------|-------|
| Java | 21 | Must support `--enable-preview` (Virtual Threads, Scoped Values) |
| Node.js | 20 | LTS recommended |
| npm | 10 | Bundled with Node 20 |
| Docker | 24 | For PostgreSQL local dev |
| Gradle | 8 | Wrapper included (`./gradlew`) |

**Verify / Kiểm tra:**
```bash
java -version        # openjdk 21...
node -v              # v20.x.x
npm -v               # 10.x.x
docker --version     # Docker version 24...
./gradlew --version  # Gradle 8.x
```

---

## 2. Local Setup / Cài Đặt Local

### 2.1 Clone & Database

```bash
git clone <repo-url>
cd PegaLikePlatform

# Start PostgreSQL via Docker
docker-compose up -d

# Verify DB is running
docker ps  # pega-postgres should be Up
```

Database mặc định:
- Host: `localhost:5432`
- DB: `pega_db`
- User/Pass: `postgres/postgres`

### 2.2 First Run / Chạy Lần Đầu

```bash
# Build toàn bộ (Java + frontend + tests)
./gradlew build

# Hoặc chỉ chạy server (tự build frontend trước)
./gradlew :pega-app:bootRun
```

Flyway tự động chạy migrations `V1__` → `V12__` khi Spring Boot khởi động.

Truy cập: **http://localhost:8080**

---

## 3. Development Workflow / Quy Trình Phát Triển

### 3.1 Backend + Shell SPA (Recommended)

Dùng 2 terminal để có HMR cho shell:

```bash
# Terminal 1 — Spring Boot (port 8080)
./gradlew :pega-app:bootRun

# Terminal 2 — Vite shell dev server (port 5173, HMR)
cd pega-app/frontend
npm install
npm run dev
```

Truy cập: **http://localhost:5173**  
Shell Vite proxy `/api/*` và `/ui/modules/*` về `http://localhost:8080`.

### 3.2 Sửa Frontend Của Một Module

```bash
# Ví dụ: sửa pega-case frontend
cd pega-case/frontend
npm install
# ... edit files ...

# Build và copy vào Spring Boot resources
./gradlew :pega-case:copyFrontendToResources
# Spring Boot DevTools tự reload
```

### 3.3 Gradle Frontend Tasks

| Task | Description |
|------|-------------|
| `./gradlew :pega-app:bootRun` | Build all + run server |
| `./gradlew buildAllFrontends` | Build all module frontends |
| `./gradlew buildShellFrontend` | Build shell SPA only |
| `./gradlew buildFullFrontend` | Build all modules + shell |
| `./gradlew :<module>:copyFrontendToResources` | Build + copy one module |

---

## 4. Architecture Overview / Tổng Quan Kiến Trúc

### 4.1 Plugin-Based UI

```
pega-app (Spring Boot — port 8080)
  ├── GET /ui/*              → Shell SPA (React 19)
  ├── GET /ui/modules/<id>/* → Module JS chunks (from JARs)
  └── GET /api/ui/manifest   → Module registry JSON

Each pega-* module JAR:
  static/modules/<moduleId>/
    <moduleId>-module.js     ← Vite library ES module
```

**Flow:**
1. Shell fetches `/api/ui/manifest` on startup
2. Manifest lists all registered `UIModule` beans with `portalType`, routes, navItems
3. Shell lazy-loads module JS chunk when user navigates to that route
4. Adding a new module = add JAR to classpath, no shell changes needed

### 4.2 Dual Portal Architecture

```
/studio/*  → Dev Studio Portal  (portalType = STUDIO)
             System Architect, Developer, BA
             → Flow Designer, Decision Table, Data Model, etc.

/portal/*  → Operator Portal    (portalType = OPERATOR)
             Case Worker, Manager, Supervisor
             → Worklist, Cases, SLA Dashboard, Analytics
```

RBAC enforcement:
- JWT token contains `PORTAL_STUDIO` or `PORTAL_OPERATOR` authority
- Spring Security Chain 1: `/studio/**` requires `PORTAL_STUDIO`
- Spring Security Chain 2: `/portal/**` requires `PORTAL_OPERATOR`
- Shell redirects to correct portal based on `defaultPortal` from login response

### 4.3 Module Structure

```
pega-<module>/
  src/main/java/vn/com/fecredit/bpm/<module>/
    domain/       ← JPA Entities, Value Objects
    service/      ← Business logic
    repository/   ← Spring Data JPA
    api/          ← REST Controllers
    ui/           ← UIModule Spring bean
    config/       ← Spring @Configuration
  src/main/resources/
    db/migration/ ← Flyway SQL scripts
    static/modules/<moduleId>/  ← Frontend build output
  frontend/
    src/
      index.js    ← Entry: export default + routes + navItems
      <Module>App.jsx
      routes.jsx
      pages/
    vite.config.js
    package.json
  build.gradle    ← apply from: rootProject.file('gradle/frontend.gradle')
```

---

## 5. Adding a New Module / Thêm Module Mới

### 5.1 Backend UIModule Bean

```java
package vn.com.fecredit.bpm.mymodule.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

@Component
@BpmUIModule
public class MyModuleUIModule implements UIModule {

    @Override public String moduleId()    { return "my-module"; }
    @Override public String displayName() { return "My Module"; }
    @Override public String icon()        { return "🔧"; }
    @Override public int order()          { return 50; }

    // STUDIO portal — accessible only to developers/architects
    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("My Module", "/studio/my-module", "🔧"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/my-module/*", "MyModuleApp"));
    }
}
```

### 5.2 Frontend Entry Point

```js
// pega-mymodule/frontend/src/index.js
export { default } from './MyModuleApp.jsx'
export { routes, navItems } from './routes.jsx'
```

```jsx
// pega-mymodule/frontend/src/routes.jsx
import { lazy } from 'react'
const ListPage = lazy(() => import('./pages/MyModuleListPage.jsx'))

export const routes = [
  { path: '/', element: <ListPage /> },
]

export const navItems = [
  { label: 'My Module', path: '/my-module', icon: '🔧' },
]
```

### 5.3 Vite Config (Library Mode)

```js
// pega-mymodule/frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: 'my-module-module',  // → dist/my-module-module.js
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios'],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
```

### 5.4 build.gradle

```groovy
// pega-mymodule/build.gradle
dependencies {
    implementation project(':pega-core')
    // ...
}

// Auto-generates: installFrontend, buildFrontend, copyFrontendToResources
apply from: rootProject.file('gradle/frontend.gradle')
```

### 5.5 Register in pega-app

```groovy
// pega-app/build.gradle
dependencies {
    implementation project(':pega-mymodule')
    // Shell auto-discovers UIModule bean via Spring DI
}
```

---

## 6. Testing / Kiểm Thử

### 6.1 Run Tests

```bash
# All tests
./gradlew test

# Single module
./gradlew :pega-case:test

# With output
./gradlew :pega-core:test --info

# E2E tests (requires running server)
./gradlew :pega-e2e:test
```

### 6.2 Test Conventions

```java
// ✅ CORRECT — use @MockitoBean (Spring Boot 3.4+)
@SpringBootTest
class MyServiceTest {
    @MockitoBean
    private SomeDependency dep;
}

// ❌ WRONG — @MockBean is deprecated
@MockBean
private SomeDependency dep;
```

### 6.3 Property-Based Tests (jqwik)

```java
@Property(tries = 100)
void ruleResolutionIsDeterministic(
    @ForAll @AlphaChars @StringLength(min = 1, max = 20) String className,
    @ForAll @AlphaChars @StringLength(min = 1, max = 20) String ruleName
) {
    var result1 = service.resolve(className, ruleName);
    var result2 = service.resolve(className, ruleName);
    assertThat(result1).isEqualTo(result2);
}
```

---

## 7. Configuration / Cấu Hình

### 7.1 application.yml Key Settings

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/pega_db
    username: ${DB_USERNAME:postgres}
    password: ${DB_PASSWORD:postgres}
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      connection-timeout: 30000

app:
  jwt:
    secret: ${JWT_SECRET:your-256-bit-secret-key}

spring:
  threads:
    virtual:
      enabled: true   # Java 21 Virtual Threads
```

### 7.2 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_USERNAME` | `postgres` | Database username |
| `DB_PASSWORD` | `postgres` | Database password |
| `JWT_SECRET` | (dev default) | JWT signing key — **change in production** |
| `DB_HOST` | `localhost` | Database host (Docker: `db`) |
| `DB_PORT` | `5432` | Database port |

### 7.3 Spring Profiles

```bash
# Development (default)
./gradlew :pega-app:bootRun

# Production
./gradlew :pega-app:bootRun --args='--spring.profiles.active=prod'

# Test
./gradlew test  # uses application-test.yml automatically
```

---

## 8. Database Migrations / Flyway

Migrations nằm tại `pega-app/src/main/resources/db/migration/`:

| File | Content |
|------|---------|
| `V1__case_management_schema.sql` | Cases, Assignments, History |
| `V2__workflow_schema.sql` | Flow definitions, instances |
| `V3__decision_schema.sql` | Decision tables, trees, transforms |
| `V4__security_schema.sql` | Operators, Access Groups, Roles |
| `V5__sla_schema.sql` | SLA definitions, instances, calendars |
| `V6__data_model_schema.sql` | Class definitions, properties |
| `V7__ui_schema.sql` | Sections, Harnesses, Portals, Themes |
| `V8__reporting_schema.sql` | Reports, Dashboards |
| `V9__devops_schema.sql` | Rulesets, Versions, Deployments |
| `V10__notification_schema.sql` | Templates, Logs, In-App |
| `V11__agentic_schema.sql` | AI Agents, Tools, Executions |
| `V12__prediction_schema.sql` | Prediction models, results |

Thêm migration mới:
```sql
-- V13__my_feature_schema.sql
ALTER TABLE cases ADD COLUMN priority VARCHAR(20) DEFAULT 'NORMAL';
```

---

## 9. Monitoring / Giám Sát

| Endpoint | Description |
|----------|-------------|
| `GET /actuator/health` | Health check (DB, disk, etc.) |
| `GET /actuator/metrics` | JVM, HTTP, custom metrics |
| `GET /actuator/info` | App version info |
| `GET /api/ui/manifest` | Registered UI modules |
| `GET /swagger-ui.html` | Interactive API docs |

---

## 10. Package Naming Reference

| Module | Java Package |
|--------|-------------|
| pega-core | `vn.com.fecredit.bpm.core` |
| pega-case | `vn.com.fecredit.bpm.case_` |
| pega-workflow | `vn.com.fecredit.bpm.workflow` |
| pega-decision | `vn.com.fecredit.bpm.decision` |
| pega-data | `vn.com.fecredit.bpm.data` |
| pega-integration | `vn.com.fecredit.bpm.integration` |
| pega-sla | `vn.com.fecredit.bpm.sla` |
| pega-security | `vn.com.fecredit.bpm.security` |
| pega-reporting | `vn.com.fecredit.bpm.reporting` |
| pega-ui | `vn.com.fecredit.bpm.ui` |
| pega-notification | `vn.com.fecredit.bpm.notification` |
| pega-agentic | `vn.com.fecredit.bpm.agentic` |
| pega-app | `vn.com.fecredit.bpm.app` |

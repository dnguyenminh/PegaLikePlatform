# BPM Platform — AI Agent Instructions

Đây là file ràng buộc bắt buộc cho tất cả AI agents (Kiro, Gemini, Roo, Cursor, v.v.) khi làm việc trên project này.
Đọc file này trước khi thực hiện bất kỳ thay đổi nào.

---

## 1. Java Package Naming

**Pattern bắt buộc**: `vn.com.fecredit.bpm.<module>`

| Module | Package gốc |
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

❌ KHÔNG dùng: `com.antigravity`, `com.example`, hay bất kỳ prefix nào khác.

---

## 2. Testing

❌ KHÔNG dùng `@MockBean` — deprecated từ Spring Boot 3.4.
✅ PHẢI dùng `@MockitoBean` trong tất cả Spring test classes.

```java
// SAI
@MockBean
private CaseService caseService;

// ĐÚNG
@MockitoBean
private CaseService caseService;
```

---

## 3. Java & Spring Boot

- Java 21, Spring Boot 3.5+
- `--enable-preview` đã bật trong root `build.gradle` cho compile và test
- Ưu tiên: Records, Sealed Classes, Pattern Matching for Switch, Virtual Threads
- Không dùng `@MockBean` (xem mục 2)

---

## 4. Gradle Build

✅ Dùng `project.exec` với npm detect cross-platform cho tất cả Node/npm tasks.
❌ KHÔNG dùng shell scripts (`.sh`, `.ps1`, `.bat`) cho build — không cross-platform.
❌ KHÔNG dùng `NpmTask` class reference trực tiếp trong `.gradle` script files — gây lỗi classloader.
❌ KHÔNG dùng `task buildFrontend(type: Exec) { commandLine 'npm', ... }` — không cross-platform trên Windows.

```groovy
// ĐÚNG — cross-platform, hoạt động trong cả build.gradle và script files
def isWindows = System.getProperty('os.name').toLowerCase().contains('windows')
def npmCmd = isWindows ? ['cmd', '/c', 'npm'] : ['npm']

tasks.register('buildFrontend') {
    doLast {
        exec {
            workingDir file('frontend')
            commandLine npmCmd + ['run', 'build']
        }
    }
}
```

---

## 5. Frontend Architecture — Plugin-based UI (Single Server)

### Nguyên tắc

Toàn bộ UI chạy trên **một server duy nhất** (`pega-app`, port 8080).

❌ KHÔNG dùng Module Federation (`@originjs/vite-plugin-federation`)
❌ KHÔNG dùng multi-server (nhiều Vite dev servers song song)
❌ KHÔNG dùng `remoteEntry.js`, `exposes`, `remotes` config
❌ KHÔNG có `frontend/` ở root project — shell nằm tại `pega-app/frontend/`

### Kiến trúc

```
pega-app (Spring Boot — port 8080)
  ├── GET /ui/*              → Shell SPA (pega-app/frontend)
  ├── GET /ui/modules/<id>/* → Module JS chunks (từ module JARs)
  └── GET /api/ui/manifest   → Manifest JSON (danh sách modules)

Mỗi pega-* module JAR:
  static/modules/<moduleId>/
    <moduleId>-module.js     ← Vite library build (ES module chunk)
```

### Shell SPA — pega-app/frontend

Build vào `pega-app/src/main/resources/static/ui/`.

```js
// pega-app/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../src/main/resources/static/ui',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
      '/ui/modules': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
})
```

### Module Frontend — Vite library mode

Mỗi `pega-*/frontend/` build thành ES module chunk.

```js
// pega-<module>/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: '<module>-module',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios'],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
```

### Module entry point contract

```js
// pega-*/frontend/src/index.js — BẮT BUỘC
export { default } from './<Module>App.jsx'
export { routes, navItems } from './routes.jsx'
```

### UIModule Spring Bean

```java
// vn.com.fecredit.bpm.<module>.ui.<Module>UIModule
@Component
@BpmUIModule
public class CaseUIModule implements UIModule {
    @Override public String moduleId()    { return "case"; }
    @Override public String displayName() { return "Case Management"; }
    @Override public String icon()        { return "💼"; }
    @Override public int order()          { return 1; }
    @Override public List<NavItem> navItems() { ... }
    @Override public List<RouteDefinition> routes() { ... }
}
```

### Gradle — gradle/frontend.gradle

Apply vào mỗi module có `frontend/`:
```groovy
apply from: rootProject.file('gradle/frontend.gradle')
```

Tasks tự động: `installFrontend`, `buildFrontend`, `copyFrontendToResources`
`processResources.dependsOn 'copyFrontendToResources'` — tự động khi build JAR.

Root tasks:
```bash
./gradlew buildAllFrontends    # tất cả modules → JARs
./gradlew buildShellFrontend   # pega-app/frontend → pega-app JAR
./gradlew buildFullFrontend    # cả hai
./gradlew build                # full build
```

### Dev mode — chỉ 2 process

```bash
./gradlew :pega-app:bootRun          # Spring Boot (port 8080)
cd pega-app/frontend && npm run dev  # Vite shell (port 5173)
```

---

## 6. Module Structure

```
pega-<module>/
  src/main/java/vn/com/fecredit/bpm/<module>/
    domain/       ← Entities, Value Objects, Aggregates
    service/      ← Business logic
    repository/   ← Spring Data JPA
    api/          ← REST controllers
    ui/           ← UIModule Spring bean
    config/       ← Spring @Configuration
  src/main/resources/
    static/modules/<moduleId>/   ← Frontend build output (auto-generated)
    META-INF/ui-module.json      ← Module UI descriptor
  frontend/
    src/
      index.js          ← Entry: export default, routes, navItems
      <Module>App.jsx   ← Root component
      routes.jsx        ← Routes + navItems
      pages/
      api/
    vite.config.js      ← Library mode
    package.json
  build.gradle          ← apply from: rootProject.file('gradle/frontend.gradle')
```

### Module order chuẩn

| Module | moduleId | order |
|--------|----------|-------|
| pega-case | case | 1 |
| pega-workflow | workflow | 2 |
| pega-decision | decision | 3 |
| pega-data | data | 4 |
| pega-integration | integration | 5 |
| pega-sla | sla | 6 |
| pega-security | security | 7 |
| pega-reporting | reporting | 8 |

---

## 7. Thêm module UI mới — checklist

- [ ] Implement `UIModule` interface từ `pega-core`, đánh dấu `@Component @BpmUIModule`
- [ ] Tạo `frontend/` với Vite library mode
- [ ] Tạo `frontend/src/index.js` export `default`, `routes`, `navItems`
- [ ] `apply from: rootProject.file('gradle/frontend.gradle')` trong `build.gradle`
- [ ] Thêm JAR vào `pega-app` dependencies
- [ ] Tạo `src/main/resources/META-INF/ui-module.json`

---

## 8. Tài liệu tham khảo

- Architecture: `.agents/knowledge/architecture.md`
- Module list: `.agents/knowledge/modules.md`
- Frontend workflow: `.agents/workflows/micro-frontend-build-workflow.md`
- Skills: `.agents/skills/*/SKILL.md`

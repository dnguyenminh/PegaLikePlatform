---
description: Workflow xây dựng Plugin-based UI cho BPM Platform. Mỗi module Java đóng gói frontend assets vào JAR. pega-app scan classpath và tích hợp tất cả thành một SPA duy nhất trên một server.
tags: [frontend, plugin-ui, vite, react, java, spring-boot, single-server]
---

# Plugin-based UI Build Workflow

Kiến trúc này **không dùng multi-server Micro-Frontend**. Toàn bộ UI chạy trên một server duy nhất (`pega-app`). Mỗi module đóng gói frontend assets vào JAR của mình. `pega-app` scan classpath, tổng hợp manifest và serve một SPA thống nhất.

**Skills yêu cầu**: `java-architect-expert`, `java21`, `ui-constellation`, `qa-expert`

---

## Phase 0: UIModule Interface (pega-core)

### 0.1 Định nghĩa UIModule interface
- **Module**: `pega-core`
- **Package**: `vn.com.fecredit.bpm.core.ui`
- **Actions**:
  1. Tạo interface `UIModule`:
     ```java
     public interface UIModule {
         String moduleId();           // "case", "workflow", "decision"
         String displayName();        // "Case Management"
         String icon();               // "💼"
         List<NavItem> navItems();    // sidebar entries
         List<RouteDefinition> routes();
         int order();                 // thứ tự sidebar
     }
     ```
  2. Tạo record `NavItem(String label, String path, String icon)`
  3. Tạo record `RouteDefinition(String path, String componentPath)`
  4. Tạo annotation `@BpmUIModule` để đánh dấu implementations
  5. Đăng ký interface vào `META-INF/services/vn.com.fecredit.bpm.core.ui.UIModule` cho ServiceLoader

### 0.2 UIModuleDescriptor — JSON manifest per module
- **Actions**:
  1. Mỗi module tạo file `src/main/resources/META-INF/ui-module.json`:
     ```json
     {
       "moduleId": "case",
       "displayName": "Case Management",
       "icon": "💼",
       "order": 1,
       "assetPath": "/ui/modules/case/",
       "entryPoint": "case-module.js",
       "navItems": [
         { "label": "Cases", "path": "/cases", "icon": "💼" }
       ],
       "routes": [
         { "path": "/cases/*", "component": "CaseApp" }
       ]
     }
     ```

---

## Phase 1: UIModuleRegistry (pega-app)

### 1.1 Tạo UIModuleRegistry
- **Module**: `pega-app`
- **Package**: `vn.com.fecredit.bpm.app.ui`
- **Actions**:
  1. Tạo `UIModuleRegistry` bean:
     ```java
     @Component
     public class UIModuleRegistry {
         private final List<UIModule> modules;

         // Spring tự inject tất cả UIModule beans từ classpath
         public UIModuleRegistry(List<UIModule> modules) {
             this.modules = modules.stream()
                 .sorted(Comparator.comparingInt(UIModule::order))
                 .toList();
         }

         public UIManifest buildManifest() { ... }
     }
     ```
  2. Tạo record `UIManifest` chứa tất cả modules, navItems, routes
  3. Tạo `UIManifestController`:
     ```java
     @RestController
     public class UIManifestController {
         @GetMapping("/api/ui/manifest")
         public UIManifest getManifest() { ... }
     }
     ```

### 1.2 Serve static assets từ module JARs
- **Actions**:
  1. Cấu hình Spring Boot `ResourceHandlerRegistry` để serve:
     - `/ui/modules/**` → scan từ `classpath:/static/modules/`
     - `/ui/**` → shell SPA assets
  2. Tất cả module JARs đặt assets tại `static/modules/<moduleId>/`
  3. SPA fallback: mọi route không phải `/api/**` đều trả về `index.html`

---

## Phase 2: Shell SPA (pega-app/frontend)

Shell là SPA duy nhất, build vào `pega-app/src/main/resources/static/`.

### 2.1 Cấu trúc shell
```
pega-app/frontend/
  src/
    shell/
      AppShell.jsx          ← Layout: sidebar + topbar + content area
      NavMenu.jsx           ← Sidebar tự populate từ manifest
      Toolbar.jsx           ← Top toolbar với module actions
      ContentArea.jsx       ← Vùng render module content
      DialogSystem.jsx      ← Global modal/dialog manager
      NotificationCenter.jsx
      BreadcrumbBar.jsx
    core/
      ModuleLoader.jsx      ← Dynamic import modules từ /ui/modules/<id>/
      ManifestProvider.jsx  ← Fetch /api/ui/manifest, cung cấp context
      PluginContext.js      ← React context cho shell APIs
    pages/
      LoginPage.jsx
      DashboardPage.jsx     ← Shell-owned, không phải module
    stores/
      authStore.js
      themeStore.js
      notificationStore.js
    App.jsx                 ← Root: fetch manifest → build routes động
    main.jsx
```

### 2.2 ManifestProvider — fetch và cung cấp manifest
```jsx
// src/core/ManifestProvider.jsx
export function ManifestProvider({ children }) {
  const [manifest, setManifest] = useState(null)

  useEffect(() => {
    fetch('/api/ui/manifest')
      .then(r => r.json())
      .then(setManifest)
  }, [])

  return (
    <ManifestContext.Provider value={manifest}>
      {children}
    </ManifestContext.Provider>
  )
}
```

### 2.3 ModuleLoader — dynamic import từ classpath assets
```jsx
// src/core/ModuleLoader.jsx
export async function loadModule(moduleId) {
  // Import JS chunk từ Spring Boot static resources
  // File này nằm trong JAR của module, được serve bởi pega-app
  const mod = await import(
    /* @vite-ignore */
    `/ui/modules/${moduleId}/${moduleId}-module.js`
  )
  return mod
}
```

### 2.4 App.jsx — build routes động từ manifest
```jsx
export default function App() {
  const manifest = useManifest()

  if (!manifest) return <LoadingScreen />

  return (
    <AppShell navItems={manifest.navItems}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        {manifest.modules.map(mod => (
          <Route
            key={mod.moduleId}
            path={`/${mod.moduleId}/*`}
            element={
              <ModuleRoute moduleId={mod.moduleId} />
            }
          />
        ))}
      </Routes>
    </AppShell>
  )
}
```

### 2.5 Vite config cho shell
```js
// pega-app/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../src/main/resources/static/ui',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
      '/ui/modules': 'http://localhost:8080',
    }
  }
})
```

---

## Phase 3: Module Frontend (mỗi pega-* module)

Mỗi module build thành **Vite library mode** — output là ES module chunk, không phải standalone app.

### Pattern chuẩn cho mỗi module

**Vite config (library mode)**:
```js
// pega-case/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: 'case-module',
    },
    rollupOptions: {
      // Không bundle các thư viện đã có trong shell
      external: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        }
      }
    },
    outDir: 'dist',
  }
})
```

**src/index.js (module entry point)**:
```js
export { default } from './CaseApp.jsx'   // root component
export { routes }    from './routes.js'
export { navItems }  from './routes.js'
```

**Gradle: copy dist vào JAR resources**:
```groovy
// gradle/frontend.gradle
task copyFrontendToResources(type: Copy, dependsOn: buildFrontend) {
    from "${frontendDir}/dist"
    into "${projectDir}/src/main/resources/static/modules/${project.name.replace('pega-', '')}"
}
processResources.dependsOn copyFrontendToResources
```

Kết quả: mỗi module JAR chứa:
```
static/modules/case/
  case-module.js      ← ES module chunk
  case-module.css     ← styles (nếu có)
```

---

## Phase 4: UIModule Spring Bean (mỗi module)

Mỗi module tạo một Spring `@Component` implement `UIModule`:

```java
// pega-case: vn.com.fecredit.bpm.case.ui.CaseUIModule
@Component
@BpmUIModule
public class CaseUIModule implements UIModule {

    @Override public String moduleId()      { return "case"; }
    @Override public String displayName()   { return "Case Management"; }
    @Override public String icon()          { return "💼"; }
    @Override public int order()            { return 1; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
            new NavItem("Cases", "/cases", "💼")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
            new RouteDefinition("/cases/*", "CaseApp")
        );
    }
}
```

Spring tự inject tất cả `UIModule` beans vào `UIModuleRegistry` — không cần config thêm.

---

## Phase 5: Gradle Build Integration

### 5.1 gradle/frontend.gradle (cập nhật)
```groovy
if (frontendDir.exists()) {
    apply plugin: 'com.github.node-gradle.node'

    node {
        download = false
        nodeProjectDir = frontendDir
    }

    tasks.register('installFrontend', NpmTask) { ... }

    tasks.register('buildFrontend', NpmTask) {
        dependsOn 'installFrontend'
        args = ['run', 'build']
        inputs.dir("${frontendDir}/src")
        outputs.dir("${frontendDir}/dist")
    }

    // Copy built assets vào Spring Boot static resources
    def moduleId = project.name.replace('pega-', '')
    tasks.register('copyFrontendToResources', Copy) {
        dependsOn 'buildFrontend'
        from "${frontendDir}/dist"
        into "${projectDir}/src/main/resources/static/modules/${moduleId}"
    }

    processResources.dependsOn 'copyFrontendToResources'
}
```

### 5.2 Root build.gradle tasks
```groovy
// Build tất cả module frontends → copy vào JARs
./gradlew buildAllFrontends

// Build shell SPA → copy vào pega-app JAR
./gradlew :pega-app:buildFrontend

// Build toàn bộ (modules + shell + Java)
./gradlew build

// Dev mode: chỉ cần 1 server
./gradlew :pega-app:bootRun
# Sau đó: cd pega-app/frontend && npm run dev (proxy đến :8080)
```

---

## Phase 6: Development Mode

Trong dev, chỉ cần **2 process**:

1. `./gradlew :pega-app:bootRun` — Spring Boot server (port 8080)
2. `cd pega-app/frontend && npm run dev` — Vite dev server (port 5173) với proxy đến 8080

Vite proxy config:
```js
server: {
  port: 5173,
  proxy: {
    '/api': { target: 'http://localhost:8080', changeOrigin: true },
    '/ui/modules': { target: 'http://localhost:8080', changeOrigin: true },
  }
}
```

Khi dev một module cụ thể (ví dụ pega-case):
```bash
# Build module frontend và copy vào resources
./gradlew :pega-case:copyFrontendToResources

# Restart Spring Boot để pick up file mới
./gradlew :pega-app:bootRun
```

Hoặc dùng Spring Boot DevTools để auto-reload khi resources thay đổi.

---

## Execution Order

```
Phase 0 (UIModule Interface — pega-core)
    │
    ▼
Phase 1 (UIModuleRegistry — pega-app)
    │
    ▼
Phase 2 (Shell SPA — pega-app/frontend)
    │
    ▼
Phase 3 (Module Frontends — mỗi pega-* module, library mode)
    │
    ▼
Phase 4 (UIModule Spring Beans — mỗi pega-* module)
    │
    ▼
Phase 5 (Gradle Integration)
    │
    ▼
Phase 6 (Dev Mode)
```

---

## So sánh với kiến trúc cũ

| | Kiến trúc cũ (Multi-server) | Kiến trúc mới (Plugin-based) |
|---|---|---|
| Số server | 9 Vite servers + 1 Spring Boot | 1 Spring Boot duy nhất |
| Module packaging | Standalone Vite app | Vite library → JAR resource |
| Module discovery | Hard-coded trong vite.config.js | Spring classpath scan tự động |
| Thêm module mới | Sửa shell config + thêm server | Chỉ thêm JAR vào classpath |
| Production deploy | 9 containers | 1 fat JAR |
| Dev experience | 9 npm processes | 1 Spring Boot + 1 Vite |

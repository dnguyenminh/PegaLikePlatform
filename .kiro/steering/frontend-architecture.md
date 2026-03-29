# Frontend Architecture — Plugin-based UI

## Nguyên tắc cốt lõi

Toàn bộ UI chạy trên **một server duy nhất** (`pega-app`, port 8080).

- **KHÔNG dùng** Module Federation (`@originjs/vite-plugin-federation`)
- **KHÔNG dùng** multi-server (nhiều Vite dev servers chạy song song)
- **KHÔNG dùng** `remoteEntry.js` hay `exposes/remotes` config
- **KHÔNG có** `frontend/` ở root project — shell nằm tại `pega-app/frontend/`

## Kiến trúc

```
pega-app (Spring Boot — port 8080)
  ├── GET /ui/*              → Shell SPA (pega-app/frontend build output)
  ├── GET /ui/modules/<id>/* → Module JS chunks (từ module JARs)
  └── GET /api/ui/manifest   → Danh sách modules đã đăng ký

Mỗi pega-* module JAR:
  static/modules/<moduleId>/
    <moduleId>-module.js     ← Vite library build (ES module chunk)
```

## Shell SPA — pega-app/frontend

- Build vào `pega-app/src/main/resources/static/ui/`
- Fetch `/api/ui/manifest` khi khởi động
- Lazy-load module chunks theo route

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

## Module Frontend — Vite library mode

Mỗi `pega-*/frontend/` build thành ES module chunk, **không phải standalone app**.

```js
// pega-<module>/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: '<module>-module',   // → dist/<module>-module.js
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios'],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
```

## Module entry point contract

Mỗi `pega-*/frontend/src/index.js` phải export:

```js
export { default } from './<Module>App.jsx'
export { routes, navItems } from './routes.jsx'
```

## UIModule Spring Bean

Mỗi module tạo Spring `@Component` implement `UIModule` từ `pega-core`:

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

`UIModuleRegistry` trong `pega-app` inject tất cả `UIModule` beans tự động qua Spring DI.

## Gradle — gradle/frontend.gradle

Apply vào mỗi module có `frontend/`:
```groovy
apply from: rootProject.file('gradle/frontend.gradle')
```

Tasks được tạo tự động:
- `installFrontend` — npm install
- `buildFrontend` — npm run build → `dist/`
- `copyFrontendToResources` — copy `dist/` → `src/main/resources/static/modules/<id>/`
- `processResources.dependsOn 'copyFrontendToResources'`

Root tasks:
- `buildAllFrontends` — build tất cả modules
- `buildShellFrontend` — build pega-app/frontend
- `buildFullFrontend` — cả hai

## Dev mode

Chỉ cần 2 process:
```bash
./gradlew :pega-app:bootRun          # Spring Boot (port 8080)
cd pega-app/frontend && npm run dev  # Vite shell (port 5173)
```

Khi sửa module frontend:
```bash
./gradlew :pega-case:copyFrontendToResources
# Spring Boot DevTools tự reload
```

## Thêm module UI mới

1. Implement `UIModule`, đánh dấu `@Component @BpmUIModule`
2. Tạo `frontend/` với Vite library mode, entry `src/index.js`
3. `apply from: rootProject.file('gradle/frontend.gradle')` trong `build.gradle`
4. Thêm JAR vào `pega-app` dependencies — shell tự phát hiện

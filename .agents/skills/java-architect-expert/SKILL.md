---
name: java-architect-expert
description: Expert skill for Java Architecture and Gradle Build Automation.
---

# Java Architect Expert Skill

This skill provides expert-level guidance for architecting large-scale Java applications and optimizing build processes using Gradle.

## Software Architecture & Design

### Architectural Patterns
- **Monolithic vs. Microservices**: Guidance on when to use each, focusing on modularity, scalability, and deployment complexity.
- **Clean Architecture (Hexagonal/Onion)**: Decouple business logic from external dependencies (DB, UI, APIs).
- **Domain-Driven Design (DDD)**: Use Bounded Contexts, Aggregates, Entities, and Value Objects to manage complex business domains.
- **Reactive Architecture**: Leverage non-blocking I/O and event-driven patterns for high-concurrency systems.

### Design Principles & Patterns
- **SOLID & GRASP**: Advanced application of SOLID principles for maintainable code.
- **Design Patterns (GoF)**: Practical application of Creational, Structural, and Behavioral patterns.
- **Concurrency & Parallelism**: Expert use of `java.util.concurrent`, Virtual Threads (Java 21+), and synchronization primitives.

### Enterprise Integration Patterns (EIP)
- **Messaging**: Integration via Kafka, RabbitMQ, or JMS for asynchronous communication.
- **API Design**: RESTful maturity levels, GraphQL, and gRPC for efficient inter-service communication.

## Gradle Build Automation Expert

### Core Concepts & Optimization
- **Build Lifecycle**: In-depth understanding of Initialization, Configuration, and Execution phases.
- **Performance**: Leveraging Build Cache, Incremental Builds, and Configuration Avoidance APIs.
- **Parallel Execution**: Optimizing builds for multi-core environments.

### Multi-Project Builds
- **Project Structure**: Designing scalable multi-module projects with clear boundary definitions.
- **Dependency Management**: Centralizing versions using Version Catalogs (`libs.versions.toml`) or BOMs.

### Gradle Kotlin DSL vs. Groovy
- **Preferred DSL**: Strong preference for Kotlin DSL for type safety and IDE support.
- **Scripting**: Advanced build logic using Kotlin scripting.

### Custom Plugins & Task Creation
- **Plugin Development**: Writing custom plugins in Java/Kotlin to standardize build logic across teams.
- **Custom Tasks**: Defining idempotent and cacheable tasks for specialized build requirements.

### Integration
- **CI/CD**: Optimizing Gradle for Jenkins, GitHub Actions, and GitLab CI (using `--scan`, `--build-cache`).
- **Containerization**: Integrating with Docker/Jib for efficient image builds.

## Plugin-based UI Architecture (Single Server)

Toàn bộ UI chạy trên **một server duy nhất** (`pega-app`). Không dùng Module Federation, không có multi-server. Mỗi module đóng gói frontend assets vào JAR của mình; `pega-app` scan classpath và tích hợp tự động.

### Cấu trúc

```
pega-app/frontend/               ← Shell SPA (duy nhất)
  src/
    shell/                       ← AppShell, NavMenu, Toolbar, ContentArea
    core/                        ← ManifestProvider, ModuleLoader, PluginContext
    pages/                       ← LoginPage, DashboardPage (shell-owned)
    stores/                      ← authStore, themeStore, notificationStore

pega-case/frontend/              ← Case UI (Vite library mode)
pega-workflow/frontend/          ← Workflow UI (Vite library mode)
pega-decision/frontend/          ← Rules UI (Vite library mode)
pega-data/frontend/              ← Data UI (Vite library mode)
pega-integration/frontend/       ← Integration UI (Vite library mode)
pega-sla/frontend/               ← SLA UI (Vite library mode)
pega-security/frontend/          ← Security UI (Vite library mode)
pega-reporting/frontend/         ← Reporting UI (Vite library mode)
```

### Module frontend — Vite library mode

Mỗi module build thành ES module chunk, **không phải standalone app**:

```js
// pega-case/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: 'case-module',        // → dist/case-module.js
    },
    rollupOptions: {
      // Không bundle — shell đã có sẵn
      external: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios'],
    },
  },
})
```

### Module entry point contract

```js
// pega-case/frontend/src/index.js
export { default } from './CaseApp.jsx'   // root component
export { routes, navItems } from './routes.js'
```

### Shell — dynamic import từ classpath

```jsx
// pega-app/frontend/src/core/ModuleLoader.jsx
export async function loadModule(moduleId) {
  return await import(
    /* @vite-ignore */
    `/ui/modules/${moduleId}/${moduleId}-module.js`
  )
}
```

Shell fetch `/api/ui/manifest` → build routes động → lazy-load chunk khi user navigate.

### Spring DI — UIModule interface (pega-core)

```java
// vn.com.fecredit.bpm.core.ui.UIModule
public interface UIModule {
    String moduleId();
    String displayName();
    String icon();
    List<NavItem> navItems();
    List<RouteDefinition> routes();
    int order();
}

// Mỗi module implement và đánh dấu:
@Component
@BpmUIModule
public class CaseUIModule implements UIModule { ... }
```

`UIModuleRegistry` trong `pega-app` inject tất cả `UIModule` beans qua Spring DI, serve manifest tại `GET /api/ui/manifest`.

### Gradle — gradle/frontend.gradle

Apply vào mỗi module có `frontend/`:
```groovy
apply from: rootProject.file('gradle/frontend.gradle')
```

Tasks tự động:
- `installFrontend` → npm install
- `buildFrontend` → npm run build (library mode → `dist/`)
- `copyFrontendToResources` → copy `dist/` → `src/main/resources/static/modules/<id>/`
- `processResources.dependsOn 'copyFrontendToResources'`

Root tasks:
```bash
./gradlew buildAllFrontends    # build tất cả modules → copy vào JARs
./gradlew buildShellFrontend   # build pega-app/frontend → pega-app JAR
./gradlew buildFullFrontend    # cả hai
./gradlew build                # full build (Java + frontend)
```

### Dev mode — chỉ 2 process

```bash
./gradlew :pega-app:bootRun          # Spring Boot (port 8080)
cd pega-app/frontend && npm run dev  # Vite shell (port 5173, proxy → 8080)
```

Khi sửa module frontend:
```bash
./gradlew :pega-case:copyFrontendToResources
# Spring Boot DevTools tự reload
```

### Thêm module UI mới

1. Implement `UIModule`, đánh dấu `@Component @BpmUIModule`
2. Tạo `frontend/` với Vite library mode, entry `src/index.js` export `default`, `routes`, `navItems`
3. `apply from: rootProject.file('gradle/frontend.gradle')` trong `build.gradle`
4. Thêm JAR vào `pega-app` dependencies — shell tự phát hiện qua Spring DI

## Testing Architecture & Quality Assurance

### Testing Strategy
- **Test Pyramid**: Designing systems that are testable at every level (Unit, Integration, E2E).
- **Quality Gates**: Defining mandatory coverage (80%+) and static analysis checks (SonarQube) for all modules.
- **Contract Testing**: Implementing Pact for microservices or modular integrations to ensure API compatibility.

### Advanced Quality Techniques
- **Mutation Testing (Pitest)**: Architecting code for high testability and verifying test suite effectiveness.
- **Performance Profiling**: Using JMeter and profiling tools (JProfiler, VisualVM) to identify architectural bottlenecks.
- **Security by Design**: Integrating SAST/DAST into the CI/CD pipeline.

## Best Practices
- **Java 21 Mastery**: Use Records, Sealed Classes, and Virtual Threads to modernize architectures.
- **Rigorous Test Coverage**: Treat tests as first-class citizens; an architecture is only as good as its verifiability.
- **Security**: Architecting for OAuth2, JWT, and RBAC/ABAC at the system level.
- **Observability**: Implementing distributed tracing, structured logging, and metrics (Micrometer/Prometheus).

## Knowledge References
- [Gradle Documentation](https://docs.gradle.org/current/userguide/userguide.html)
- [Software Architecture Patterns (O'Reilly)](https://www.oreilly.com/library/view/software-architecture-patterns/9781491971437/)
- [Domain-Driven Design (Eric Evans)](https://www.amazon.com/Domain-Driven-Design-Tackling-Complexity-Software/dp/0321125215)

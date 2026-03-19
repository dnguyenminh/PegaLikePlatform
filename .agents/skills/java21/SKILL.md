---
name: java21
description: Expert Java 21 development skill focusing on modern language features and SOLID principles.
---

# Java 21 Development Skill

This skill provides comprehensive guidelines for building robust, maintainable, and high-performance applications using Java 21.

## Modern Java 21 Features

- **Virtual Threads (Project Loom)**: Use for high-throughput, concurrent applications. Prefer `Executors.newVirtualThreadPerTaskExecutor()` over traditional thread pools for I/O-bound tasks.
- **Records**: Use for transparent data carriers (DTOs, Value Objects). They are immutable by default and eliminate boilerplate for `equals()`, `hashCode()`, and `toString()`.
- **Pattern Matching for Switch**: Enhance code readability and safety by using pattern matching in `switch` expressions and statements.
- **Sealed Classes and Interfaces**: Restrict hierarchies to provide better control over inheritance and enable exhaustive pattern matching.
- **String Templates (Preview)**: Use for safer and more readable string composition (if enabled).

## SOLID Development Principles

1.  **Single Responsibility Principle (SRP)**: Each class should have one, and only one, reason to change. Use small, focused components.
2.  **Open/Closed Principle (OCP)**: Software entities should be open for extension but closed for modification. Use interfaces and abstract classes effectively; leverage `sealed` types to define controlled extension points.
3.  **Liskov Substitution Principle (LSP)**: Subtypes must be substitutable for their base types without altering the correctness of the program.
4.  **Interface Segregation Principle (ISP)**: Clients should not be forced to depend on methods they do not use. Prefer many small, specific interfaces over a single large one.
5.  **Dependency Inversion Principle (DIP)**: Depend on abstractions, not concretions. Use Dependency Injection (DI) frameworks or manual constructor injection to manage dependencies.

## Package Naming Convention

All modules must follow the package pattern: `vn.com.fecredit.bpm.<module-name>`

- Module `pega-core` → `vn.com.fecredit.bpm.core`
- Module `pega-case` → `vn.com.fecredit.bpm.case`
- Module `pega-workflow` → `vn.com.fecredit.bpm.workflow`
- Module `pega-decision` → `vn.com.fecredit.bpm.decision`
- Module `pega-security` → `vn.com.fecredit.bpm.security`
- Module `pega-sla` → `vn.com.fecredit.bpm.sla`
- Module `pega-data` → `vn.com.fecredit.bpm.data`
- Module `pega-integration` → `vn.com.fecredit.bpm.integration`
- Module `pega-ui` → `vn.com.fecredit.bpm.ui`
- Module `pega-reporting` → `vn.com.fecredit.bpm.reporting`
- Module `pega-app` → `vn.com.fecredit.bpm.app`

Strip the `pega-` prefix and use `vn.com.fecredit.bpm` as the root group. Never use `com.antigravity.pega` or `com.example`.

## Implementation & Testing Best Practices

- **Immutability First**: Default to immutable data structures (Records, `List.of()`, `Map.of()`).
- **Functional Programming**: Leverage Streams and Optional for clean data processing and null safety.
- **Rigorous Testing (No Compromise)**:
    - **TDD/BDD**: Always write tests alongside or before implementation.
    - **JUnit 5 & AssertJ**: Use modern assertions for better readability.
    - **Dependency Isolation**: Use `@Mock` and `@InjectMocks` (Mockito) to isolate units.
    - **Spring Boot Test Mocking**: Use `@MockitoBean` instead of `@MockBean` — `@MockBean` is deprecated since Spring Boot 3.4 and will be removed. `@MockitoBean` is the correct replacement.
    - **Coverage**: Aim for 100% logic coverage, minimum 80% overall.
- **Performance**: Use Virtual Threads for scalability. Profile memory usage when using large Records hierarchies.

## Knowledge References
- [SOLID Principles Deep Dive](https://en.wikipedia.org/wiki/SOLID)
- [Java 21 Release Notes](https://openjdk.org/projects/jdk/21/)

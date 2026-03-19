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

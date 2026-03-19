# BPM Platform Knowledge Base - Technical Architecture

Deep-dive technical guidelines for implementation using Java 21 and React.

## I. Backend Implementation (Java 21)
- **Concurrency**: Use **Virtual Threads** (Project Loom) for high-scale case processing.
- **Logic**: Use **Pattern Matching for Switch** and **Records** for clean, safe rule evaluation.
- **State**: Store Case data as JSON/BLOB to support dynamic schema changes.
- **Context**: Use **Scoped Values** to propagate tenant and operator context safely.

## II. Frontend Implementation
- **Architecture**: **Micro-frontends** for modular studio components.
- **Visuals**: **React Flow** for the process designer.
- **Forms**: Dynamic JSON-schema based form rendering.
- **Real-time**: **WebSockets** for collaborative design sessions.

## III. Integration & Security
- **Connectors**: Use Java 21's native `HttpClient`.
- **Resilience**: Implement Circuit Breakers via Resilience4j.
- **Auth**: RBAC (Roles) + ABAC (Attributes/Data-based) for fine-grained security.
- **Versioning**: Rule-based versioning with context-aware resolution.

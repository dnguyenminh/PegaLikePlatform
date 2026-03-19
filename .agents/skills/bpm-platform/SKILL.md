---
name: bpm-platform
description: Core architectural knowledge and implementation guidelines for a Pega-like BPM Platform.
---

# BPM Platform Development Skill

This skill provides the architectural foundation and implementation rules for building the Pega-like BPM Platform.

## Core Architecture
- **Case Management**: Central entity for all business processes.
- **Rules Engine**: Decoupled business logic handled via Java 21 Pattern Matching and Records.
- **Situational Layer Cake**: Organized layers for reusability (Global -> App -> Case).

## Implementation Rules
1. **Java 21 Standards**:
   - Use `Virtual Threads` for high-throughput case processing.
   - Use `Records` for data transfer objects.
   - Use `Pattern Matching` for rule evaluation logic.
2. **Frontend Standards**:
   - Micro-frontend architecture for Studio tools.
   - Dynamic form rendering via JSON schemas.
3. **Data Standards**:
   - Case data persisted in flexible JSON/BLOB formats.
   - **Base Rule Pattern**: Every rule must implement the `BaseRule` interface in `pega-core` to enforce `Ruleset`, `Version`, and `Shadowing` (RuleKey) standards.
   - **Rule Resolution**: All modules must delegate rule lookup to `RuleResolutionService` in `pega-core` for Pega-compliant inheritance and versioning.

## Knowledge References
- [High-Level Modules](file:///c:/projects/kotlin/PegaLikePlatform/.agents/knowledge/modules.md)
- [Technical Architecture](file:///c:/projects/kotlin/PegaLikePlatform/.agents/knowledge/architecture.md)

# AntiGravity Project Knowledge: Pega Infinity 25 BPM Platform Clone

This file registers all architectural knowledge, skills, workflows, hooks, and orchestration patterns for the BPM Platform.

> **AI Agents**: Đọc [INSTRUCTIONS.md](./INSTRUCTIONS.md) trước khi làm bất kỳ thay đổi nào. File này chứa tất cả ràng buộc bắt buộc về package naming, testing, Gradle, và kiến trúc frontend.

## Core Documentation
- [High-Level Modules](./knowledge/modules.md)
- [Technical Architecture KB](./knowledge/architecture.md)

## Skills Registry (AI Agent Capabilities)

### Core Engines
- [Case Management Engine](./skills/case-management-engine/SKILL.md) - Case lifecycle, stages, steps, assignments, SLA
- [Workflow Engine](./skills/workflow-engine/SKILL.md) - Flow design, shapes, connectors, parallel processing
- [Business Rules Engine](./skills/business-rules-engine/SKILL.md) - Decision tables, trees, when rules, data transforms

### Design & Integration
- [Data Model & Integration](./skills/data-model-integration/SKILL.md) - Classes, properties, data pages, connectors
- [UI Constellation](./skills/ui-constellation/SKILL.md) - Sections, portals, harnesses, themes, dynamic forms
- [Security RBAC/ABAC](./skills/security-rbac-abac/SKILL.md) - Operators, access groups, roles, privileges

### AI & Operations
- [Agentic AI Engine](./skills/agentic-ai-engine/SKILL.md) - AI agents, tools, GenAI Blueprint, predictions
- [Reporting & DevOps](./skills/reporting-devops/SKILL.md) - Reports, dashboards, SLA, versioning, deployment

### Foundation
- [BPM Platform Skill](./skills/bpm-platform/SKILL.md) - Core architecture and standards
- [Java 21 Skill](./skills/java21/SKILL.md) - Modern Java features and SOLID principles
- [Next.js Expert](./skills/nextjs-expert/SKILL.md) - Frontend architecture and best practices
- [Pega LSA](./skills/pega-lsa/SKILL.md) - Pega Lead System Architect expertise
- [Stitch MCP](./skills/stitch-mcp/SKILL.md) - UI generation skill

## Workflows
- [Case Lifecycle Workflow](./workflows/case-lifecycle-workflow.md) - Full case lifecycle from design to AI
- [Full-Stack Build Workflow](./workflows/full-stack-build-workflow.md) - End-to-end platform build guide
- [Stitch App Flow](./workflows/stitch-app-flow.md) - UI-to-backend integration workflow

## Hooks (Event System)
- [Event Hooks Registry](./hooks/event-hooks-registry.md) - All 70+ event hooks with triggers and handlers

## AI Agent Orchestration
- [Agent Definitions](./orchestration/agent-definitions.md) - 8 specialized agents with tools and prompts

## Implementation Principles
- **Backend**: Java 21 (Virtual Threads, Pattern Matching, Records, Sealed Classes)
- **Frontend**: Next.js 15 / React 19 (Server Components, App Router)
- **Architecture**: Situational Layer Cake for rule reusability
- **Engine**: Case-centric workflow orchestration with decoupled BRE
- **AI**: Agentic Process Fabric with transparent, auditable AI decisions
- **Security**: Zero Trust with RBAC + ABAC
- **Events**: Spring ApplicationEvents with async virtual thread handlers

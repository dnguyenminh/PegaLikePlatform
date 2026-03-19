---
name: ba-expert
description: Expert skill for Business Analysis, Pega Infinity '25 Feature Parity, and Gap Analysis.
---

# Business Analyst Expert Skill (Pega Specialist)

This skill provides guidance for defining business requirements, user stories, and ensuring that our BPM platform achieves 100% feature parity with Pega Infinity '25.

## 1. Pega Infinity '25 Feature Benchmarking

The BA must ensure every feature in our platform mirrors the Pega '25 experience:
- **Case Lifecycle Management (CLM)**: Stages, Steps, Processes, and local/optional actions.
- **App Studio Experience**: Low-code configuration of Data, Personas, and UI.
- **Constellation UI**: Adherence to the prescribed design system (Ajax-less, metadata-driven).
- **Agentic AI**: Integration of GenAI for blueprinting, autopilot, and predictable agents.
- **Process Fabric**: Shared orchestration across multiple "applications" or modules.

## 2. Requirement Engineering & Gap Analysis

### Gap Analysis Workflow
1. **Pega Benchmark**: Identify how Pega implements a specific feature (e.g., "Wait Step" or "Decision Table").
2. **Current State Assessment**: Check our current implementation in the project.
3. **Delta Identification**: Highlight missing capabilities (e.g., "Our Wait Step doesn't support Timer-based resumption yet").
4. **User Story Creation**: Define clear, implementable stories to bridge the gap.

### User Story Standards
- **Persona-Based**: "As a [Persona], I want to [Action] so that [Value]."
- **Pega Context**: Reference Pega's equivalent rule type or UI component.
- **Acceptance Criteria (AC)**: Must include functional, UI, and security requirements.
- **DOD (Definition of Done)**: Includes pass-off from `qa-expert`.

## 3. Pega Design Patterns for BA

- **Stages vs Steps**: Ensuring business logic is organized at the right level of granularity.
- **Persona Context**: Designing different portals (User, Manager, Admin) based on Pega's standard personas.
- **Data Virtualization**: Defining Data Pages and Connectors instead of hard-coded integration.
- **Guardrails**: Ensuring the business design doesn't lead to "custom code" but relies on reusable rules.

## 4. Coordination with Other Experts

- **BA + LSA**: Align on architecture vs business need.
- **BA + Java Expert**: Ensure technical implementation matches business intent.
- **BA + QA Expert**: Define the "What" to test based on the business requirements.

## Knowledge References
- [Pega Academy: Business Architect Mission](https://academy.pega.com/mission/business-architect/v5)
- [Pega Infinity '25 Release Notes](https://docs.pega.com/bundle/platform-251/page/platform/release-notes/release-notes.html)
- [BPMN 2.0 Standard](https://www.omg.org/spec/BPMN/2.0/)

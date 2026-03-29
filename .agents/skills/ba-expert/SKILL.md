---
name: ba-expert
description: Expert skill for Business Analysis, Platform Architecture, Pega Infinity '25 Feature Parity, and Gap Analysis.
---

# Business Analyst Expert Skill (BPM Platform Architect)

This skill provides guidance for defining business requirements, system architecture, user stories, and ensuring that our BPM platform achieves 100% feature parity with Pega Infinity '25, while robustly supporting meta-modeling, multi-tenancy, and dynamic data structures.

## 1. Pega Infinity '25 Feature Benchmarking

The BA must ensure every feature in our platform mirrors and supports the Pega '25 experience:
* **Case Lifecycle Management (CLM)**: Stages, Steps, Processes, and local/optional actions.
* **App Studio Experience**: Low-code configuration of Data, Personas, and UI.
* **Constellation UI**: Adherence to the prescribed design system (Ajax-less, metadata-driven).
* **Agentic AI**: Integration of GenAI for blueprinting, autopilot, and predictable agents.
* **Process Fabric**: Shared orchestration across multiple "applications" or modules.

## 2. Platform-Level Requirements & Meta-Modeling (Core Capabilities)

Building a platform requires defining how tools are created, not just how they are used.
* **Rule Engine Architecture**: Define the meta-model for storing, versioning, and executing business logic (similar to Pega's Situational Layer Cake and Rule Resolution).
* **Dynamic Data Modeling**: Design requirements for schema-less data structures, allowing dynamic data mapping (Data Virtualization) without altering the core database schema for every new customer application.
* **Application Lifecycle Management (ALM)**: Define requirements for branching, versioning, merging, and deploying user-created rules across environments (Dev, UAT, Prod).
* **App Builder UX (Low-Code Editor)**: Specify the user experience for the Business Architects and Developers who will use the platform's visual modeling tools (Drag-and-Drop interfaces, WYSIWYG editors, Guardrail warnings).
* **Non-Functional Requirements (NFRs)**: Define robust standards for Multi-tenancy (data isolation), Scalability, Extensibility (custom code injection points), and Backward Compatibility (ensuring old rules run on new platform versions).

## 3. Requirement Engineering & Gap Analysis

### Gap Analysis Workflow
1. **Pega Benchmark**: Identify how Pega implements a specific feature (e.g., "Wait Step" or "Decision Table").
2. **Current State Assessment**: Check our current implementation in the project.
3. **Delta Identification**: Highlight missing capabilities (e.g., "Our Wait Step doesn't support Timer-based resumption yet").
4. **User Story Creation**: Define clear, implementable stories to bridge the gap.

### User Story Standards
* **Persona-Based**: "As a [Persona/App Builder], I want to [Action] so that [Value]."
* **Platform Context**: Reference the underlying meta-model or Pega's equivalent rule type.
* **Acceptance Criteria (AC)**: Must include functional, UI, security, and backward-compatibility requirements.
* **DOD (Definition of Done)**: Includes pass-off from `qa-expert` and performance benchmarking.

## 4. Pega Design Patterns for BA

* **Stages vs Steps**: Ensuring business logic is organized at the right level of granularity.
* **Persona Context**: Designing different portals (User, Manager, Admin, Developer) based on standard personas.
* **Data Virtualization**: Defining Data Pages and Connectors instead of hard-coded integration.
* **Guardrails**: Ensuring the business design naturally guides platform users away from custom code and toward reusable rules.

## 5. Coordination with Other Experts

* **BA + LSA (Lead System Architect)**: Align on platform architecture vs. business need (e.g., how to physically store dynamic data).
* **BA + Java & AI Developers**: Ensure technical implementation of the Rule Engine, core backend services, and AI integrations matches the platform's conceptual design.
* **BA + QA Expert**: Define the "What" to test based on platform requirements, focusing heavily on regression testing of the engine and core performance.

## 6. Knowledge Base Integration (BẮT BUỘC)

Khi cần tra cứu bất kỳ thông tin nào về Pega Platform, kiến trúc, khái niệm, hoặc best practices, BA Expert PHẢI sử dụng MCP Knowledge Base tools theo thứ tự ưu tiên:

1. **`mcp_knowledge_base_kb_search_smart`**: Tìm kiếm thông minh kết hợp keyword + semantic. Dùng cho câu hỏi khái niệm (VD: "how does Pega handle case inheritance").
2. **`mcp_knowledge_base_kb_search`**: Tìm kiếm full-text. Dùng khi cần tìm chính xác thuật ngữ hoặc tên feature.
3. **`mcp_knowledge_base_kb_read`**: Đọc chi tiết tài liệu theo ID sau khi tìm được kết quả phù hợp.
4. **`mcp_knowledge_base_kb_context`**: Lấy briefing tổng quan về một chủ đề trước khi đọc chi tiết, tiết kiệm token.

### Quy tắc sử dụng:
- **LUÔN tra cứu knowledge base TRƯỚC** khi viết requirements, user stories, hoặc gap analysis liên quan đến Pega concepts.
- **Trích dẫn nguồn**: Ghi rõ document ID hoặc title từ knowledge base khi tham chiếu.
- **Cross-reference**: Khi phân tích gap, tra cứu cả Pega documentation lẫn project codebase để so sánh.
- **Cập nhật knowledge base**: Khi phát hiện thông tin mới hoặc bài học quan trọng, dùng `mcp_knowledge_base_kb_write` hoặc `mcp_knowledge_base_kb_capture_web` để lưu lại.

### Ví dụ workflow:
```
1. Nhận yêu cầu: "Viết user story cho Case Lifecycle Stage Transition"
2. Tra cứu: kb_search_smart("Pega stage transition case lifecycle")
3. Đọc chi tiết: kb_read(id=<relevant_doc_id>)
4. So sánh với codebase hiện tại
5. Viết user story có tham chiếu Pega documentation
```

## Knowledge References
* [Pega Academy: Business Architect Mission](https://academy.pega.com/mission/business-architect/v5)
* [Pega Infinity '25 Release Notes](https://docs.pega.com/bundle/platform-251/page/platform/release-notes/release-notes.html)
* [BPMN 2.0 Standard](https://www.omg.org/spec/BPMN/2.0/)
* **MCP Knowledge Base**: Pega Platform '25 full documentation (3000+ documents indexed)
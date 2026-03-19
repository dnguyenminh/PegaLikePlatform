---
description: Workflow for building features using StitchMCP (UI), Next.js (Frontend), and Java 21 (Backend)
---

# Stitch-to-Java Full-Stack Workflow

This workflow guides you through creating a new feature from UI design to full integration. It specifically targets Stitch Project ID: `9758383594129635468`.

## 1. UI Design with StitchMCP

Use the `stitch-mcp` and `ba-expert` skills to generate or refine the UI.

- Call `stitch-mcp:generate_screen_from_text` using project ID `9758383594129635468`.
- Provide a detailed prompt including:
    - Feature purpose and user goals.
    - Layout requirements (e.g., dashboard, form, data table).
    - Design style (premium, dark mode, glassmorphism).
- Use `stitch-mcp:get_screen` to review the generated structure and visual metadata.

## 2. Frontend Implementation (Next.js 15)

Translate the Stitch design into working code in the `frontend/` directory using the `nextjs-expert` skill.

- Create components in `frontend/src/components` following SOLID principles.
- Use App Router conventions (`frontend/src/app/...`).
- Ensure "WOW" factor styling using Vanilla CSS as per `nextjs-expert` and `stitch-mcp` guidelines.
- Connect to the backend using type-safe API calls.

## 3. Backend Implementation (Java 21)

Create the supporting REST APIs in the `backend/` directory using the `java21` and `java-architect-expert` skills.

- Define Records for DTOs and Value Objects.
- Use Virtual Threads for I/O-bound tasks.
- Implement SOLID service layers and controllers.
- Ensure proper OpenAPI/Swagger documentation for frontend integration.

## 4. Full-Stack Integration & Verification

Use the `qa-expert` and `serenity-bdd` skills to ensure high quality and comprehensive coverage.

- Run the Java backend and Next.js frontend concurrently.
- Verify end-to-end data flow (e.g., Form submission -> Backend storage -> List UI update).
- Run automated tests for both layers following `qa-expert` guidelines.
- Create a `walkthrough.md` artifact showing the final result with screenshots.

---
name: stitch-mcp
description: Advanced UI/Frontend generation and editing skill using StitchMCP.
---

# StitchMCP UI Generation Skill

This skill empowers the agent to build, edit, and refine high-quality web interfaces using the StitchMCP server. It focuses on modern design principles, premium aesthetics, and responsive layouts.

## Available Tools

- **`create_project`**: Initialize a new container for UI designs and frontend code.
- **`generate_screen_from_text`**: Generate a new, high-fidelity UI screen from a descriptive prompt.
- **`edit_screens`**: Refine existing screens based on feedback or new requirements.
- **`get_screen` / `list_screens`**: Retrieve and manage UI assets within a project.
- **`generate_variants`**: Explore multiple design directions for a specific screen.

## Design Philosophy & "WOW" Factor

When using this skill to generate UI, always prioritize:

1. **Premium Aesthetics**:
   - Use curated, harmonious color palettes (avoid default basic colors).
   - Implement modern typography (Google Fonts like Inter, Outfit, or Roboto).
   - Use smooth, multi-stop gradients for depth.
   - Apply subtle glassmorphism (`backdrop-filter`) for a premium feel.

2. **Dynamic UI**:
   - Add micro-animations for hover states and transitions.
   - Ensure the layout is responsive and feels "alive" through interactive elements.

3. **Zero Placeholders**:
   - Never use placeholder texts or empty boxes.
   - Use `generate_image` or DALL-E prompts within StitchMCP to create realistic assets.

## Workflow Patterns

### 1. New Feature Discovery
- Start by calling `create_project` if a project doesn't exist.
- Use `generate_screen_from_text` with a detailed prompt that includes layout, color scheme, and interaction goals.

### 2. Iterative Refinement
- Use `edit_screens` to adjust specific parts of a page (e.g., "Change the hero section to use a dark theme with neon accents").
- Use `generate_variants` when the user wants to see different UX directions.

### 3. Verification
- Use `get_screen` to see the results and ensure they align with the design specifications.

---
inclusion: always
---

# Design System Rules for Figma MCP Integration

## Overview

This document provides guidelines for integrating Figma designs into the codebase using the Figma MCP server. Since this is a new/empty workspace, update the sections below as the project evolves.

---

## Design System Structure

### Token Definitions
- Define design tokens (colors, typography, spacing, border-radius, shadows) in a central location (e.g., `src/tokens/`, `src/styles/tokens.css`, or `tailwind.config.js`).
- Prefer CSS custom properties or a token file over hardcoded values.
- Example:
  ```css
  :root {
    --color-primary: #0066FF;
    --spacing-md: 16px;
    --font-size-base: 16px;
  }
  ```

### Component Library
- UI components live in `src/components/` (or equivalent).
- Follow atomic design principles: atoms → molecules → organisms.
- Each component should have a single responsibility.

### Frameworks & Libraries
- Update this section with the actual framework (React, Vue, Svelte, etc.) and styling approach (Tailwind, CSS Modules, Styled Components, etc.) once established.

### Asset Management
- Store static assets in `public/` or `src/assets/`.
- Reference assets via relative imports or a configured alias (e.g., `@/assets/`).

### Icon System
- Store icons in `src/components/icons/` or use an icon library (e.g., `lucide-react`, `heroicons`).
- Use a consistent naming convention: `IconName` (PascalCase).

### Styling Approach
- Use the project's chosen CSS methodology consistently — do not mix approaches.
- Global styles go in `src/styles/global.css` (or equivalent).
- Responsive design uses the project's defined breakpoints.

---

## Figma MCP Integration Guidelines

- Treat Figma MCP output (React + Tailwind) as a design reference, not final production code.
- Replace Tailwind utility classes with the project's preferred styling tokens/utilities when applicable.
- Reuse existing components (buttons, inputs, typography, icon wrappers) instead of duplicating functionality.
- Use the project's color system, typography scale, and spacing tokens consistently.
- Respect existing routing, state management, and data-fetch patterns already in the repo.
- Strive for 1:1 visual parity with the Figma design. When conflicts arise, prefer design-system tokens and adjust spacing/sizes minimally to match visuals.
- Validate the final UI against the Figma screenshot for both look and behavior.

---

## Code Connect

- When a new UI component is created, check if it maps to a Figma component via Code Connect.
- Use `get_code_connect_map` to check existing mappings before adding new ones.
- Use `add_code_connect_map` to register new component-to-Figma mappings.
- Keep Code Connect mappings up to date when components are renamed or moved.

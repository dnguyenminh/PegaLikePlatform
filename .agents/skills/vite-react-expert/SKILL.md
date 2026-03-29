---
name: vite-react-expert
description: Expert Vite + React 19 skill focused on library mode builds, plugin-based UI architecture, and SOLID principles.
---

# Vite + React 19 Expert & Plugin-based UI Skill

This skill enables the agent to architect and develop high-performance, maintainable web applications using Vite library mode, React 19, and the plugin-based UI architecture of the BPM platform.

## Vite Library Mode Standards

- **ES Module Output**: All module frontends build as ES modules via `build.lib` config with `formats: ['es']`.
- **External Dependencies**: React, ReactDOM, react-router-dom, zustand, axios are externalized — provided by the Shell SPA at runtime.
- **Entry Point Contract**: Every module exports `default` (root component), `routes`, and `navItems` from `src/index.js`.
- **No Standalone Apps**: Module frontends are NOT standalone apps — they are library chunks loaded by the Shell.

## React 19 Core Standards

- **Concurrent Features**: Use `useTransition`, `useDeferredValue` for non-blocking UI updates.
- **Server Components Awareness**: While this platform uses client-side rendering, design components to be compatible with future RSC adoption.
- **Automatic Batching**: React 19 batches all state updates by default — no need for `unstable_batchedUpdates`.
- **use() Hook**: Use the new `use()` hook for reading promises and context in render.

## Plugin-based UI Architecture

- **Shell SPA** (`pega-app/frontend`): Fetches `/api/ui/manifest`, lazy-loads module chunks by route.
- **Module Chunks** (`pega-*/frontend`): Built with Vite library mode, served from `/ui/modules/<id>/`.
- **Single Server**: Everything served from Spring Boot port 8080. Vite dev server (5173) only for shell HMR during development.
- **No Module Federation**: No `@originjs/vite-plugin-federation`, no `remoteEntry.js`.

## SOLID Principles in React

### 1. Single Responsibility Principle (SRP)
- A component should do one thing. Separate data fetching (API calls) from presentation.
- Move complex business logic into dedicated hooks or service files.

### 2. Open/Closed Principle (OCP)
- Use Composition over Inheritance. Design components to receive `children` or specialized sub-components via props.

### 3. Liskov Substitution Principle (LSP)
- Custom UI components (like `PrimaryButton`) must be interchangeable with base counterparts by forwarding refs and props correctly.

### 4. Interface Segregation Principle (ISP)
- Don't pass large "God objects" to components. Pass only specific props needed.

### 5. Dependency Inversion Principle (DIP)
- Use Dependency Injection through props or React Context for services (API clients, state stores).

## State Management

- **Zustand** for global/shared state (cross-module communication).
- **React state** (`useState`, `useReducer`) for local component state.
- **No Redux** — Zustand is simpler and sufficient for this architecture.

## Vite Config Pattern

```js
// Module frontend — pega-<module>/frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: '<module>-module',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios'],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
```

## Workflow
1. **Analyze**: Break down requirement into component tree.
2. **Route**: Define routes in `routes.jsx` with lazy imports.
3. **Build**: Create page components in `pages/`, API calls in `api/`.
4. **Style**: Use Tailwind CSS for styling, follow Constellation design patterns.
5. **Export**: Ensure `index.js` exports default, routes, navItems.

---
name: nextjs-expert
description: Expert JavaScript/Next.js skill focused on version 15+ and strict adherence to SOLID principles.
---

# Next.js 15 Expert & SOLID Development Skill

This skill enables the agent to architect and develop high-performance, maintainable web applications using the latest Next.js 15 features, React 19, and robust software engineering principles.

## Next.js 15 Core Standards

- **Server-First Mindset**: Components are Server Components by default. Use `"use client"` only when necessary for hooks (`useState`, `useEffect`) or browser APIs.
- **Async Request APIs**: Access headers, cookies, and params asynchronously (e.g., `const { id } = await params`).
- **Caching Defaults**: Be aware that `fetch` requests and GET Route Handlers are now **uncached by default**. Explicitly opt-in for caching using `force-cache` or `revalidate`.
- **Partial Prerendering (PPR)**: Utilize Suspense boundaries to enable concurrent rendering of static and dynamic content.
- **Server Actions**: Use Server Actions for data mutations, ensuring proper error handling and validation (e.g., via Zod).

## SOLID Principles in Next.js

### 1. Single Responsibility Principle (SRP)
- **Component Level**: A component should do one thing. Separate data fetching (Server Components) from presentation and interactivity (Client Components).
- **Logic Separation**: Move complex business logic into dedicated service files or custom hooks, not inside the component's body.

### 2. Open/Closed Principle (OCP)
- Use **Composition over Inheritance**. Design components to receive `children` or specialized sub-components via props, allowing extension without modifying the base component code.
- Example: A `Layout` component that accepts a `Sidebar` and `Content` slot.

### 3. Liskov Substitution Principle (LSP)
- Ensure that custom UI components (like a `PrimaryButton`) can be used interchangeably with their base counterparts (like a generic `Button` or HTML `<button>`) by forwarding refs and props correctly.

### 4. Interface Segregation Principle (ISP)
- **Props Design**: Don't pass large "God objects" to components. Pass only the specific props a component needs.
- Use TypeScript interfaces to define narrow, focused contracts for component metadata.

### 5. Dependency Inversion Principle (DIP)
- Use **Dependency Injection** through props or React Context for services (APIs, Logging, Analytics).
- High-level components should depend on abstractions (interfaces/hooks), not concrete implementation details of data fetching.

## Performance & UX Guidelines

- **Image Optimization**: Always use `next/image` with proper `priority` for LCP elements.
- **Font Optimization**: Use `next/font` to eliminate layout shift.
- **Streaming**: Implement `loading.tsx` or manual `<Suspense>` boundaries to improve perceived performance.
- **SEO**: Utilize the `Metadata` API in `layout.tsx` and `page.tsx`.

## Workflow
1. **Analyze**: Break down the requirement into a component tree.
2. **Abstract**: Define TypeScript interfaces for data and props.
3. **Draft**: Create the directory structure using App Router conventions (`app/[route]/page.tsx`).
4. **Refine**: Apply SOLID principles to decouple logic and UI.
5. **Optimize**: Ensure efficient data fetching and caching strategies.

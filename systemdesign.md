# Real Estate Website System Design

This document outlines the system design and architecture for the Real Estate website, focusing on clean code practices, performance optimization, and modularity.

## 1. Architectural Overview
- **Framework:** Next.js (App Router)
- **Styling:** CSS Modules / Tailwind CSS / Vanilla CSS
- **Language:** TypeScript for type safety and better developer experience.

## 2. Clean Code & DRY Principle
- **Component-Driven Development:** UI is broken down into small, reusable components (e.g., `Button`, `PropertyCard`, `HeroSection`).
- **DRY (Don't Repeat Yourself):** Extract common logic into custom React hooks and utility functions.
- **Separation of Concerns:** Keep business logic out of UI components. Use hooks and services to handle data fetching and state management.

## 3. Performance Optimization

### Optimized Images
- Use Next.js `next/image` (`<Image />` component) for all images.
- Benefits include automatic WebP conversion, responsive sizing, and preventing Cumulative Layout Shift (CLS).
- Define width, height, and priority for above-the-fold images to improve LCP (Largest Contentful Paint).

### Lazy Loading & Code Splitting
- **Dynamic Imports:** Use `next/dynamic` to lazy load components that are not immediately visible (e.g., heavy maps, modals, or below-the-fold sections).
- **React Suspense:** Utilize `<Suspense>` boundaries to stream UI gracefully and show fallback loading states.

## 4. Directory Structure
```text
├── app/                  # Next.js App Router (pages, layouts, API routes)
├── components/           # Reusable UI components
│   ├── ui/               # Generic UI elements (buttons, inputs)
│   └── feature/          # Domain-specific components (PropertyCard)
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions, API clients, helpers
└── types/                # TypeScript interfaces and types
```

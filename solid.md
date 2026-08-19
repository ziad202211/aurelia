# SOLID Principles in React / Next.js

This document explains how we apply SOLID principles to ensure clean, maintainable, and scalable code in our Real Estate project.

## 1. Single Responsibility Principle (SRP)
*A component or function should have one, and only one, reason to change.*
- **Practice:** Avoid "god components" that handle fetching data, managing complex state, and rendering UI simultaneously.
- **Example:** A `PropertyCard` component should only be responsible for displaying property data. The data fetching should happen in a parent component or a custom hook (e.g., `useProperties()`).

## 2. Open/Closed Principle (OCP)
*Software entities should be open for extension, but closed for modification.*
- **Practice:** Use composition and props to extend component functionality without altering the original code.
- **Example:** A generic `Button` component can accept `children`, `className`, and an `icon` prop, allowing developers to create various button styles (Primary, Secondary, Icon-only) without modifying the base `Button` logic.

## 3. Liskov Substitution Principle (LSP)
*Subtypes must be substitutable for their base types.*
- **Practice:** When creating variants of a component, they should behave predictably like the base component.
- **Example:** If you create a `SubmitButton` that wraps `Button`, it should still accept standard HTML button attributes (`disabled`, `onClick`) and pass them down correctly.

## 4. Interface Segregation Principle (ISP)
*Clients should not be forced to depend on interfaces they do not use.*
- **Practice:** Define specific, narrow TypeScript interfaces for components rather than passing large, bloated objects.
- **Example:** Instead of passing an entire `User` object to an `Avatar` component when it only needs the `avatarUrl` and `name`, pass those specific props.

## 5. Dependency Inversion Principle (DIP)
*High-level modules should not depend on low-level modules. Both should depend on abstractions.*
- **Practice:** Decouple components from concrete implementations like specific API endpoints or third-party libraries.
- **Example:** Pass a generic fetching function or use a context provider to inject data into components, making them easier to test and swap out data sources later.

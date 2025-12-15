# AI Rules - Web Component Boilerplate

This document outlines the architectural rules and best practices for this web component project. All AI assistants must follow these guidelines when adding new features or modifying existing code.

## 1. Web Component Architecture

This project builds a **self-contained web component** that can be embedded in WordPress or any HTML page.

### Key Characteristics:
- **Main Component**: `src/App.tsx` is the root component
- **Custom Element**: Registered as `<my-web-component>`
- **Build Output**: Single IIFE bundle (`dist/static/js/main.js` + `dist/static/css/main.css`)
- **Self-Contained**: No external runtime dependencies, no props from parent

### No Routing
- ❌ Do NOT use `react-router-dom` or any routing library
- ✅ Use conditional rendering for navigation (tabs, modals, sections)
- ✅ Use state to manage which view/section is active

## 2. Feature-Based Architecture

Features are internal modules within the web component, organized in `src/features/<feature-name>`:

```text
src/features/<feature-name>/
├── components/      # Feature-specific UI components
├── hooks/           # Feature-specific API hooks
├── types/           # Feature-specific type definitions
└── index.ts         # Public API (exports components, hooks, etc.)
```

**Important Restrictions:**
- **No Stores in Features**: Do NOT place stores in feature folders.
- **No Utils in Features**: Do NOT place utils in feature folders.
- **Internal Features Only**: Features are modules within the web component, not standalone pages.

## 3. State Management

This project uses **Zustand** for state management.

- **Global Stores Only**: All Zustand stores must be placed in `src/stores`.
- **No Feature Stores**: Do not create stores inside `src/features/<feature-name>/stores`.
- **Centralized State**: Even if a store is used by only one feature, place it in `src/stores` for easier debugging.
- **State Isolation**: Remember that state is isolated within the web component instance.

## 4. Types

- **Feature Types**: Define types specific to a feature in `src/features/<feature-name>/types`.
- **Global Types**: Define shared/global types in `src/types`.

## 5. Hooks

- **Global Hooks**: Place general-purpose hooks in `src/hooks`.
- **Feature Hooks**: Place API hooks or feature-specific logic in `src/features/<feature-name>/hooks`.

## 6. Reusable Components

When creating reusable components (in `src/components`), place them inside the `ui` folder and follow this structure:

```text
src/components/ui/<ComponentName>/
├── index.tsx        # Component logic and UI
└── types.ts         # Component prop types
```

## 7. Syntax & Styling

- **ES6 Syntax**: Always use ES6 syntax for functions (arrow functions).
  ```typescript
  // Correct
  const MyComponent = () => { ... }
  
  // Incorrect
  function MyComponent() { ... }
  ```
- **Styling**: Use **Tailwind CSS** and the `cn()` utility from `src/utils/cn` for conditional classes.
- **CSS Bundle**: All Tailwind styles are compiled into `dist/static/css/main.css`.

## 8. Utilities

- **Global Utils**: Place reusable utility functions in `src/utils`.
- **No Lib Folder**: Do not create a `src/lib` folder. Use `src/utils` instead.

## 9. Environment Variables

- Ensure a `.env` file exists in the root directory for environment-specific configurations.
- Access via `import.meta.env.VITE_*` (Vite convention).

## 10. WordPress Integration Considerations

- **No Props**: The web component does not accept props from the parent page.
- **Self-Contained Data**: All data should come from internal API calls or configuration.
- **Scoped Styles**: Tailwind styles are included in the bundle and scoped to the web component.
- **Single Bundle**: Build outputs a single JS and CSS file for easy WordPress integration.

## 11. Build Output

- **Development**: `npm run dev` - Runs local dev server with HMR
- **Production**: `npm run build` - Creates optimized IIFE bundle
- **Output Files**:
  - `dist/static/js/main.js` - Complete web component bundle
  - `dist/static/css/main.css` - All Tailwind styles

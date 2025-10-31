# Agent Instructions for i-web-tools

## Build Commands
- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build

## Code Style Guidelines
- **Formatting**: 2-space indentation, UTF-8, LF line endings, trim trailing whitespace
- **TypeScript**: Strict mode enabled, extends astro/tsconfigs/strict
- **Imports**: Use relative imports for local files, group by type (Astro components first)
- **Naming**: PascalCase for components, camelCase for variables/functions
- **Styling**: Use Tailwind CSS classes and DaisyUI components, inline styles in Astro components
- **JavaScript**: Vanilla JS in client scripts, use TypeScript with non-null assertions for DOM queries
- **Error Handling**: Use try/catch for async operations, validate user input
- **Components**: Frontmatter imports at top, keep components focused and reusable
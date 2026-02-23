# Angular Project Structure

## Folder Organization

```
app/
├── core/               # Core services, guards, interceptors (shared singletons)
├── shared/             # Shared components, directives, pipes (reusable across features)
├── layout/             # Layout components
│   ├── navbar/         # Navigation component
│   └── footer/         # Footer component
│
├── pages/              # Feature pages/modules
│   └── home/           # Home page
│       ├── home.component.ts
│       ├── home.component.html
│       ├── home.component.css
│       │
│       └── sections/   # Page sections
│           ├── hero/                    # Hero banner section
│           ├── client-logos/            # Client logos marquee
│           ├── solutions-grid/          # Solutions feature grid
│           ├── platform-ai/             # AI platform showcase
│           └── call-to-action/          # CTA section
│
├── app.component.ts    # Root component
├── app.routes.ts       # Application routing
└── app.config.ts       # Application configuration
```

## Component Structure

Each component follows the standard Angular pattern:
- `*.component.ts` - Component logic
- `*.component.html` - Template
- `*.component.css` - Styles

## Features Implemented

### Layout
- **Navbar**: Responsive navigation with mobile menu
- **Footer**: Multi-column footer with links

### Home Page Sections
1. **Hero**: Landing section with CTA buttons
2. **Client Logos**: Animated marquee with play/pause control
3. **Solutions Grid**: Feature cards grid (6 solutions)
4. **Platform AI**: Dashboard preview with animated chart
5. **Call to Action**: Final conversion section

## Running the Application

```bash
# Development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Tech Stack
- Angular 21.1
- Standalone components
- TypeScript
- CSS (component-scoped)

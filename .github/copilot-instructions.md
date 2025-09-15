# Copilot Instructions - Micro-Frontend Architecture

## Architecture Overview

This is a **Module Federation-based micro-frontend system** with 4 independent applications and 1 shared design system:

- `host-app` (Port 5000): Shell application orchestrating all MFEs
- `mfe-products` (Port 5002): Product catalog with search/filtering
- `mfe-profile` (Port 5003): User profile management
- `shared-design-system` (Port 5004): shadcn/ui components library
- `remote-app` (Port 5001): Existing payment MFE

Each MFE runs independently with its own build pipeline, dependencies, and deployment cycle.

## Key Development Patterns

### Module Federation Configuration

All MFEs use `@originjs/vite-plugin-federation` with standardized patterns:

- **Exposing**: Use `./ComponentName` format (e.g., `"./ProductsApp": "./src/App.tsx"`)
- **Consuming**: Import via `import Component from "remoteName/ComponentName"`
- **Shared deps**: Always include `["react", "react-dom", "react-router"]`
- **Build config**: Use `modulePreload: false, target: "esnext", minify: false, cssCodeSplit: false`

### TypeScript Integration

Remote components **must** be declared in `host-app/src/types/remotes.d.ts`:

```typescript
declare module "mfeProducts/ProductsApp" {
  const ProductsApp: React.ComponentType;
  export default ProductsApp;
}
```

### Shared Design System Usage

Import shadcn/ui components from the shared system:

```tsx
import { Button } from "sharedDesignSystem/Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "sharedDesignSystem/Card";
```

### Component Loading Pattern

Always wrap remote imports with `lazy()` and `Suspense`:

```tsx
const ProductsApp = lazy(() => import("mfeProducts/ProductsApp"));

<Suspense fallback={<LoadingSpinner />}>
  <ProductsApp />
</Suspense>;
```

## Development Workflow

### Starting Development Servers

**Critical**: All 5 servers must run simultaneously for full functionality:

```powershell
# Start each in separate terminals
cd host-app && npm run dev        # Port 5000
cd remote-app && npm run dev      # Port 5001
cd mfe-products && npm run dev    # Port 5002
cd mfe-profile && npm run dev     # Port 5003
cd shared-design-system && npm run dev # Port 5004
```

### Adding New MFE Components

1. **Expose in vite.config.ts**: Add to `exposes` object
2. **Update TypeScript**: Add declaration in host-app `remotes.d.ts`
3. **Import in host**: Use lazy loading pattern
4. **Add routing**: Include in host-app Routes

### Cross-MFE Communication

- **Shared state**: Avoid - each MFE should be autonomous
- **Navigation**: Use React Router in host-app
- **Design consistency**: Import from shared-design-system only

## Project Structure Rules

### Port Assignment Convention

- Host: 5000
- Payment: 5001
- Products: 5002
- Profile: 5003
- Design System: 5004

### Component Organization

```
mfe-{name}/
  src/
    App.tsx              # Main exposed component
    components/          # Feature components (also exposed)
    data/               # Mock data and types
    types/remotes.d.ts  # Remote module declarations
```

### Naming Conventions

- **MFE names**: `mfe_{name}` (federation config)
- **Remote names**: `mfeName` (camelCase for imports)
- **Exposed paths**: `"./ComponentName"` (PascalCase)

## Common Issues & Solutions

### Module Not Found Errors

1. Verify all dev servers are running on correct ports
2. Check `remotes.d.ts` has proper declarations
3. Ensure component is exposed in MFE's vite.config.ts

### CORS/Federation Issues

- All MFEs must run on localhost (same origin, different ports)
- Check network tab for failed `remoteEntry.js` requests
- Restart all servers if federation cache is stale

### TypeScript Errors

- Always update `remotes.d.ts` when adding new exposed components
- Match exact import paths between host and MFE configurations
- Use `React.ComponentType` for component type declarations

## Testing Strategy

### Local Development Testing

1. Navigate between routes to verify MFE loading
2. Test search/filtering in Products MFE
3. Verify design system components render consistently
4. Check error boundaries by stopping individual MFE servers

### Integration Validation

- Ensure shared React versions don't cause conflicts
- Verify lazy loading works with network throttling
- Test routing works correctly within each MFE

## Dependencies & Tooling

- **Bundler**: Vite with Module Federation plugin
- **Framework**: React 19+ with TypeScript
- **Routing**: React Router v7+
- **Styling**: Tailwind CSS + shadcn/ui
- **Federation**: `@originjs/vite-plugin-federation`

**Note**: Keep shared dependencies in sync across all MFEs to prevent runtime conflicts.

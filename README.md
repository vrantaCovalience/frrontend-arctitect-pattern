# Micro-Frontend Architecture POC

A comprehensive Proof of Concept demonstrating Micro-Frontend Architecture using **Module Federation** with React, TypeScript, Vite, and **shadcn/ui components**.

## 🏗️ Architecture Overview

This POC demonstrates a real-world micro-frontend system with the following components:

### Host Application (Port 5000)
- **Purpose**: Shell application that orchestrates all micro-frontends
- **Responsibilities**: Routing, navigation, loading remote modules
- **Technology**: React + TypeScript + Vite + shadcn/ui

### Micro-Frontends

1. **Products MFE** (Port 5002)
   - Product catalog with search and filtering using shadcn Cards
   - Detailed product views with modern UI components
   - Mock product data with categories and ratings
   - Responsive card-based layout with hover effects

2. **Profile MFE** (Port 5003)
   - User profile management with shadcn Card components
   - Clean information display using CardHeader, CardContent structure
   - Account statistics and settings with proper component composition
   - Editable user information and preferences

3. **Payment MFE** (Port 5001) - *Existing*
   - Payment processing functionality
   - Already integrated and working

4. **Shared Design System** (Port 5004)
   - **shadcn/ui components**: Card, Button, Modal, LoadingSpinner
   - Consistent design tokens and styling
   - Proper component composition patterns
   - Accessible and customizable UI components

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PowerShell (for Windows scripts)

### Quick Setup

1. **Install all dependencies:**
   ```powershell
   .\setup-dev.ps1
   ```

2. **Start all development servers:**
   ```powershell
   .\start-all-servers.ps1
   ```
   
   Or start each server manually in separate terminals:
   ```bash
   # Terminal 1 - Host App
   cd host-app && npm run dev
   
   # Terminal 2 - Remote App  
   cd remote-app && npm run dev
   
   # Terminal 3 - Products MFE
   cd mfe-products && npm run dev
   
   # Terminal 4 - Profile MFE
   cd mfe-profile && npm run dev
   
   # Terminal 5 - Shared Design System
   cd shared-design-system && npm run dev
   ```

3. **Open the application:**
   Navigate to [http://localhost:5000](http://localhost:5000)

## 📁 Project Structure

```
monolithic/
├── host-app/                    # Shell application (Port 5000)
│   ├── src/
│   │   ├── types/remotes.d.ts   # TypeScript declarations for remote modules
│   │   ├── App.tsx              # Main app with routing
│   │   └── pages/user/          # Local user page component
│   ├── vite.config.ts           # Module Federation configuration
│   └── package.json
│
├── mfe-products/                # Products micro-frontend (Port 5002)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductList.tsx  # Product catalog with filtering
│   │   │   └── ProductDetail.tsx# Product detail modal
│   │   ├── data/products.ts     # Mock product data
│   │   └── App.tsx              # Products app entry point
│   ├── vite.config.ts           # Exposes ProductsApp, ProductList, ProductDetail
│   └── package.json
│
├── mfe-profile/                 # Profile micro-frontend (Port 5003)
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserProfile.tsx  # Profile display component
│   │   │   └── EditProfile.tsx  # Profile editing form
│   │   ├── data/user.ts         # Mock user data
│   │   └── App.tsx              # Profile app entry point
│   ├── vite.config.ts           # Exposes ProfileApp, UserProfile, EditProfile
│   └── package.json
│
├── shared-design-system/        # Shared shadcn/ui components (Port 5004)
│   ├── src/
│   │   └── components/
│   │       ├── ui/
│   │       │   ├── button.tsx   # shadcn Button with variants
│   │       │   └── card.tsx     # Complete shadcn Card system
│   │       ├── Modal.tsx        # Custom modal component
│   │       └── LoadingSpinner.tsx # Loading indicator
│   ├── vite.config.ts           # Exposes shadcn components
│   └── package.json
│
├── remote-app/                  # Existing payment MFE (Port 5001)
└── README.md                    # This file
```

## 🔧 Module Federation Configuration

Each micro-frontend is configured to expose specific components:

### Host App Configuration
```typescript
federation({
  name: "host_app",
  remotes: {
    remoteApp: "http://localhost:5001/assets/remoteEntry.js",
    mfeProducts: "http://localhost:5002/assets/remoteEntry.js", 
    mfeProfile: "http://localhost:5003/assets/remoteEntry.js",
    sharedDesignSystem: "http://localhost:5004/assets/remoteEntry.js",
  },
  shared: ["react", "react-dom", "react-router"],
})
```

### Products MFE Exposes
- `./ProductsApp` - Main products application
- `./ProductList` - Product catalog component
- `./ProductDetail` - Product detail modal

### Profile MFE Exposes  
- `./ProfileApp` - Main profile application
- `./UserProfile` - Profile display component
- `./EditProfile` - Profile editing component

### Shared Design System Exposes
- `./Button` - shadcn Button component with multiple variants (default, secondary, outline, etc.)
- `./Card` - Complete shadcn Card system with CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- `./Modal` - Modal dialog component
- `./LoadingSpinner` - Loading indicator

## ✨ Key Features Demonstrated

### Modern UI Components
- **shadcn/ui Integration**: Professional, accessible UI components
- **Consistent Design Language**: All MFEs use the same design tokens
- **Component Composition**: Proper CardHeader/CardContent/CardFooter structure
- **Interactive Elements**: Hover effects, transitions, and proper styling
- **Type Safety**: Full TypeScript support for all components

### Products MFE Features
- **Modern Product Cards**: Using shadcn Card components with proper structure
- **Search & Filter**: Search by name/description, filter by category
- **Product Details**: Detailed modal with pricing, ratings, and actions
- **Responsive Design**: Card-based layout that adapts to screen size
- **Interactive UI**: Hover effects and smooth transitions

### Profile MFE Features  
- **Professional Profile Layout**: shadcn Cards for information display
- **Organized Information**: CardHeader for titles, CardContent for data
- **Statistics Dashboard**: Visual metrics with color-coded indicators
- **User Preferences**: Toggle settings with clear visual feedback
- **Clean Typography**: Consistent text styling throughout

### Architecture Benefits Demonstrated
- **Independent Deployment**: Each MFE can be deployed separately
- **Technology Flexibility**: Different teams can choose their tech stack
- **Code Isolation**: Failures in one MFE don't crash others
- **Shared Dependencies**: Optimized bundle sizes with shared React
- **Development Autonomy**: Teams can work independently

## 🎯 Development Workflow

1. **Local Development**: Each MFE runs on its own port
2. **Hot Reloading**: Changes reflect immediately in the host app
3. **Type Safety**: TypeScript declarations for remote modules
4. **Error Boundaries**: Graceful handling of MFE failures
5. **Loading States**: Proper loading indicators during module loading

## 🔍 Testing the POC

### Navigation Test
1. Navigate between different sections using the top navigation
2. Verify each MFE loads independently
3. Check that routing works correctly within each MFE

### Products MFE Test
1. Go to `/products`
2. Search for products using the search bar
3. Filter products by category
4. Click on a product card to view details
5. Notice the modern shadcn Card layout with hover effects
6. Observe the professional card structure (CardHeader, CardContent, CardFooter)

### Profile MFE Test  
1. Go to `/profile`  
2. View the user profile with shadcn Card components
3. Notice the organized layout with CardHeader titles and CardContent data
4. Observe the clean typography and consistent spacing
5. Check the statistics cards with color-coded information

### Error Handling Test
1. Stop one of the MFE servers
2. Navigate to that section
3. Verify graceful error handling and loading states

## 🚢 Production Considerations

For production deployment, consider:

1. **Build Optimization**: Use `npm run build` for optimized bundles
2. **CDN Deployment**: Deploy each MFE to separate CDN endpoints  
3. **Version Management**: Implement versioning strategy for MFEs
4. **Error Monitoring**: Add error tracking for MFE failures
5. **Performance**: Implement lazy loading and bundle optimization
6. **Security**: Ensure secure communication between MFEs
7. **CI/CD**: Set up independent deployment pipelines

## 📚 Learn More

- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Micro-Frontend Architecture Guide](../frontend-architecture-detailed.md)
- [Vite Module Federation Plugin](https://github.com/originjs/vite-plugin-federation)

## 🎨 Design System

This POC uses **shadcn/ui** as the foundation for the shared design system:

### shadcn/ui Benefits
- **Accessibility First**: Components follow WAI-ARIA guidelines
- **Customizable**: Built with CSS variables and Tailwind CSS
- **Type Safe**: Full TypeScript support
- **Composable**: Flexible component composition patterns
- **Modern**: Latest React patterns and best practices

### Card Component Structure
```jsx
<Card className="hover:shadow-lg transition-shadow">
  <CardHeader>
    <CardTitle>Title Here</CardTitle>
    <CardDescription>Description text</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    Actions or additional info
  </CardFooter>
</Card>
```

### Button Variants Used
- `variant="default"` - Primary blue button
- `variant="secondary"` - Gray secondary button  
- `variant="outline"` - Outlined button
- `asChild` prop - Renders button as different element (Link)

## 🐛 Troubleshooting

### Common Issues
1. **Port conflicts**: Ensure all specified ports are available
2. **CORS issues**: MFEs must be on different ports but same origin
3. **Module not found**: Verify all dev servers are running
4. **TypeScript errors**: Check remote module declarations

### Getting Help
If you encounter issues:
1. Check that all 5 servers are running
2. Verify console for any error messages
3. Ensure all dependencies are installed correctly
4. Try restarting all development servers
# Monolithic E-Commerce Application - Demo Guide

## Overview
This is a complete Monolithic E-Commerce application built with Next.js 15, demonstrating the Monolithic Architecture pattern with three main pages:
- **Homepage** (`/`) - Landing page with navigation
- **Products Page** (`/products`) - Browse all products with search/filters
- **Product Details** (`/products/[id]`) - Individual product pages
- **Profile Page** (`/profile`) - User profile and order history

## Running the Application

### Start Development Server
```bash
npm run dev
```
The application will be available at: http://localhost:3000

### Build for Production
```bash
npm run build
npm run start
```

## Architecture Demonstration

### Monolithic Structure
```
src/
├── app/                    # Next.js App Router (Pages)
│   ├── page.tsx           # Homepage
│   ├── products/          # Products listing & details
│   └── profile/           # User profile
├── components/            # Shared UI Components
│   ├── ui/               # Basic components (Button, Card, etc.)
│   ├── product/          # Product-specific components
│   └── profile/          # Profile-specific components
├── services/             # Business Logic Layer
│   ├── productService.ts # Product operations
│   └── userService.ts    # User operations
├── types/                # TypeScript definitions
└── utils/                # Utility functions
```

### Key Monolithic Characteristics Implemented:

1. **Single Codebase**: All features in one repository
2. **Shared Components**: Reusable UI components across features
3. **Centralized Services**: Business logic in service layer
4. **Single Deployment**: Everything builds and deploys together
5. **Tight Coupling**: Components directly import from shared modules

## Features Demonstrated

### 1. Product Catalog
- Product listing with grid layout
- Advanced filtering (category, price range, search, availability)
- Product detail pages with full information
- Mock data for 6 different products across categories

### 2. User Profile
- User information display
- Order history management
- Mock user data with order tracking

### 3. Navigation
- Consistent navigation across all pages
- Active page highlighting
- Responsive design

### 4. Shared Components
- Reusable Button, Card, Loading Spinner
- Consistent styling with Tailwind CSS
- TypeScript interfaces for type safety

## Testing the Application

### Navigation Flow:
1. Start at Homepage (`/`)
2. Click "Shop Now" → Products listing page
3. Click any product → Product details page
4. Use "Back to Products" → Return to listing
5. Click "Profile" in navigation → User profile page

### Filter Testing:
1. Go to Products page (`/products`)
2. Test search functionality
3. Filter by category
4. Set price ranges
5. Toggle "In Stock Only"

### Responsive Testing:
- Test on different screen sizes
- Mobile-friendly navigation and layouts

## Architecture Benefits Demonstrated:
- **Fast Development**: Easy to add new features
- **Code Reuse**: Shared components and services
- **Consistency**: Unified styling and behavior
- **Simple Deployment**: Single build process

## Potential Scaling Considerations:
- All features deploy together (demonstrated by single build)
- Shared dependencies (TypeScript types, components)
- Single point of failure (entire app affected by bugs)
- Bundle size grows with features (visible in build output)
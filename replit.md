# Supplier Management System

## Overview

This is an enterprise-grade supplier management system (供应商管理系统) built for B2B operations. The application enables businesses to manage supplier onboarding, track supplier information, and handle contract lifecycle management. It features a multi-step supplier registration process, comprehensive supplier profiles with qualification tracking, and contract management with status monitoring and expiry tracking.

The system is designed following Ant Design-inspired enterprise patterns, prioritizing data clarity, workflow efficiency, and professional presentation suitable for business operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component Library**: Shadcn/ui (Radix UI primitives) configured in "new-york" style with Tailwind CSS for styling

**Routing**: Wouter for client-side routing, providing lightweight SPA navigation

**State Management**: 
- TanStack Query (React Query) for server state management with infinite stale time and disabled auto-refetching
- React Hook Form with Zod validation for form state

**Styling Approach**:
- Tailwind CSS with custom design tokens defined in CSS variables
- Theme system supporting light and dark modes with localStorage persistence
- Inter font family as primary typeface
- Custom spacing units (2, 4, 6, 8, 12, 16) for consistent layout
- Enterprise-focused design with emphasis on data density and clarity

**Key Pages**:
- Dashboard: Statistics overview with supplier and contract counts
- Suppliers List: Filterable/searchable table of all suppliers
- Supplier Detail: Full supplier information with status management
- Supplier Onboarding: Multi-step form (basic info → contact details → qualifications)
- Contracts List: Filterable/searchable contract management
- Contract Detail: Full contract information
- Contract Creation: Form for new contract entry

**Design Patterns**:
- Sidebar navigation with collapsible menu
- Card-based layouts for content organization
- Table-based data display with inline actions
- Multi-step form with progress indicators
- Status badges with semantic color coding
- Empty states with call-to-action prompts

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**Language**: TypeScript in ESM mode

**API Design**: RESTful API with conventional CRUD endpoints:
- GET/POST `/api/suppliers`
- GET/PATCH/DELETE `/api/suppliers/:id`
- GET/POST `/api/contracts`
- GET/PATCH/DELETE `/api/contracts/:id`

**Data Validation**: Zod schemas shared between client and server via the `@shared` directory, ensuring type safety and validation consistency

**Storage Strategy**: 
- Currently using in-memory storage (`MemStorage` class) with seeded sample data
- Designed with storage abstraction (`IStorage` interface) to support future database integration
- Schema defined for PostgreSQL via Drizzle ORM in preparation for production database

**Development Server**: Vite dev middleware integrated with Express for hot module replacement during development

**Error Handling**: Centralized error responses with appropriate HTTP status codes and JSON error messages

### Data Model

**Suppliers Table**:
- Basic company information (name, credit code, address)
- Contact details (name, phone, email)
- Categorization (supplier type)
- Status workflow (pending → approved/rejected)
- Qualification document tracking (array of file references)
- Timestamp tracking (createdAt)

**Contracts Table**:
- Foreign key relationship to suppliers (supplierId)
- Contract metadata (title, number, dates, amount)
- Status tracking (active, expiring, expired)
- Description and attachment support
- Timestamp tracking (createdAt)

**Schema Management**: Drizzle ORM with schema-to-Zod conversion for runtime validation, configured for PostgreSQL with UUID primary keys

### Build and Deployment

**Development Mode**: 
- Vite dev server with HMR
- Express server with middleware integration
- Concurrent client and server TypeScript checking

**Production Build**:
- Client: Vite build outputting to `dist/public`
- Server: esbuild bundling to `dist/index.js` with ESM output
- Static file serving from build output

**Environment Configuration**: 
- `DATABASE_URL` expected for database connection (currently not provisioned)
- `NODE_ENV` for environment detection
- Replit-specific plugins conditionally loaded in development

## External Dependencies

### Core Framework Dependencies
- **React 18**: UI library with React DOM
- **Express.js**: Backend web framework
- **TypeScript**: Type system for both client and server
- **Vite**: Frontend build tool and dev server

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments
- **drizzle-zod**: Schema-to-Zod validator conversion
- **Zod**: Runtime type validation and schema definition

### UI Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **cmdk**: Command palette component

### Form Management
- **React Hook Form**: Performant form state management
- **@hookform/resolvers**: Validation resolver integration

### Data Fetching
- **TanStack Query (React Query)**: Async state management and caching

### Routing
- **Wouter**: Minimalist client-side router

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: JavaScript bundler for production server build
- **PostCSS**: CSS processing with Autoprefixer
- **@replit/vite-plugin-***: Replit-specific development tooling

### Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **clsx & tailwind-merge**: Conditional className utilities
- **lucide-react**: Icon library

### Session Management (Prepared)
- **connect-pg-simple**: PostgreSQL session store for Express (currently unused, prepared for authentication)

**Note**: The application schema is configured for PostgreSQL but currently uses in-memory storage. Database provisioning via `DATABASE_URL` environment variable is expected for production deployment.
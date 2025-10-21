# Digiten Roofing Agency Automated Onboarding

## Overview

This is an automated onboarding platform for roofing contractors to build professional websites. The application provides a multi-step funnel where roofing businesses can select templates, customize their information, choose add-on services, and submit their details. An admin dashboard allows monitoring and management of all submissions.

**Core Business Model:**
- FREE website design and build for roofing contractors
- Customers only pay for hosting (~$60/month base)
- Upsell services include SEO, lead generation, Google Business integration, social media, and review management
- Zero-risk guarantee to attract customers

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Shadcn UI component library with Radix UI primitives
- Tailwind CSS for styling with custom design system

**Design System:**
- Based on design_guidelines.md with inspiration from Stripe pricing and Vercel landing pages
- Custom color palette for dark/light modes (primary: professional blue, accent: success green)
- Typography using Inter font family
- Spacing primitives following Tailwind's 4-based system
- Component architecture using shadcn/ui "new-york" style

**Multi-Step Funnel Flow:**
1. Hero Section - Value proposition and trust indicators
2. Testimonials Section - Social proof with customer reviews
3. Template Selection - 6 specialized roofing templates (residential, commercial, storm damage, etc.)
4. Onboarding Form - Business details, logo upload, domain selection
5. Pricing Calculator - Base hosting + optional upsells
6. Order Summary - Final review and submission

**State Management:**
- Form state managed locally with React useState
- Server state cached with TanStack Query
- File uploads handled via FormData with multipart/form-data

### Backend Architecture

**Technology Stack:**
- Express.js server with TypeScript
- Drizzle ORM for database operations
- Neon serverless PostgreSQL database
- BCrypt for password hashing (admin authentication)
- Multer for file upload handling

**API Structure:**
- `POST /api/submissions` - Create new client submission with logo upload
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/submissions` - Retrieve all submissions (admin only)
- Static file serving for uploaded logos via `/uploads` endpoint

**File Upload Strategy:**
- Logos stored in server filesystem under `/uploads` directory
- 5MB file size limit
- Allowed formats: JPEG, PNG, SVG, WebP
- Files served with CORS headers for cross-origin access

**Session Management:**
- Simple in-memory session storage (Map-based)
- Sessions keyed by session ID, storing admin email
- Suitable for single-instance deployment; would need Redis/database for scaling

### Data Storage Solutions

**Database Schema (Drizzle ORM + PostgreSQL):**

**adminUsers table:**
- id (UUID, primary key)
- email (unique)
- password (bcrypt hashed)

**submissions table:**
- id (UUID, primary key)
- Template information (templateId, templateName)
- Business details (businessName, email, phone, address)
- Domain (domainName)
- Logo (logoUrl, needsLogoDesign boolean)
- Service selections (includeMaintenance, includeSeo, includeLeadGen, includeGoogleBusiness, includeSocialMedia, includeReviewManagement - all booleans)
- Pricing totals (monthlyTotal, oneTimeTotal)
- Status tracking (status field, defaults to "pending")
- Timestamps (createdAt)

**Data Access Layer:**
- DatabaseStorage class implementing IStorage interface
- Methods for CRUD operations on admin users and submissions
- Drizzle queries with type safety from schema definitions

### Authentication and Authorization

**Admin Authentication:**
- Email/password login for admin dashboard access
- Passwords hashed with bcryptjs before storage
- Session-based authentication using in-memory sessions
- Protected routes check session validity before allowing access

**Security Considerations:**
- Password hashing prevents credential exposure
- Session tokens prevent unauthorized access
- File upload validation prevents malicious file types
- Input validation using Zod schemas (insertSubmissionSchema)

### External Dependencies

**Third-Party Services:**
- Neon Database - Serverless PostgreSQL hosting
- Google Fonts - Inter font family for typography
- Digiten logo served from external CDN (digiten.nl)

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components
- Shadcn UI for pre-styled component implementations
- Lucide React for icon system

**Development Tools:**
- Replit-specific plugins for dev environment (vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner)
- ESBuild for production server bundling

**Key NPM Packages:**
- @tanstack/react-query - Server state management
- react-hook-form + @hookform/resolvers - Form validation
- zod - Runtime schema validation
- class-variance-authority + clsx - Conditional CSS classes
- date-fns - Date formatting utilities
- ws (WebSockets) - Required for Neon serverless connection

**Build and Deployment:**
- Development: `npm run dev` runs Vite dev server with Express backend
- Production: Vite builds static assets, esbuild bundles server, single Node.js process serves both
- Database migrations: `npm run db:push` syncs Drizzle schema to PostgreSQL
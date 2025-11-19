# Job Seeker Discovery & Guidance Portal

## Overview

This is a job discovery and career guidance platform designed specifically for Indian job seekers. The application helps users discover suitable job roles through an interactive profile-building process, provides personalized learning roadmaps to develop necessary skills, and connects them with relevant job opportunities. The platform emphasizes accessibility, visual-first communication, and progressive disclosure to make job searching approachable for users with varying education levels and technical expertise.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack React Query for server state management and API caching

**UI Component Strategy:**
- shadcn/ui components built on Radix UI primitives for accessible, customizable UI elements
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system inspired by Material Design with influences from WhatsApp (conversational), Duolingo (gamification), and LinkedIn (job discovery)
- Inter font family for excellent readability across sizes
- Design emphasizes large touch targets (48px minimum), visual-first communication, and progressive disclosure

**State Management:**
- React Query handles all server state, API requests, and data caching
- Local component state via React hooks for UI-specific state
- No global state management library needed due to query-based architecture

**Key Pages & User Flows:**
1. **Home** - Landing page with hero section and call-to-action
2. **Profile Builder** - Multi-step form collecting user skills, experience, preferences (7 steps total)
3. **Role Discovery** - Display matched job roles based on user profile
4. **Role Details** - Detailed information about specific job roles
5. **Learning Roadmap** - Step-by-step guidance to prepare for selected role
6. **Job Listings** - Actual job opportunities filtered by role

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API routes
- Custom middleware for request logging and JSON parsing
- Vite integration for development with HMR support

**API Design:**
- RESTful endpoints under `/api` prefix
- Profile management: POST/GET/PATCH `/api/profile`
- Role matching: POST `/api/roles/match`
- Roadmap generation: POST `/api/roadmap/generate`
- Job listings: GET `/api/jobs/:category`

**Data Layer:**
- In-memory storage implementation (`MemStorage` class) for development
- Interface-based design (`IStorage`) allows easy swap to database
- Drizzle ORM configured for PostgreSQL (via `@neondatabase/serverless`)
- Schema defined in `shared/schema.ts` for type sharing between client/server

**AI Integration:**
- OpenAI GPT-5 for intelligent role matching based on user profiles
- AI generates personalized learning roadmaps tailored to user background
- AI recommends jobs based on skills, location, and preferences
- Hybrid approach: Static role database + AI-powered matching and personalization

**Business Logic:**
- Role matching algorithm considers skills, education, location, salary expectations
- Roadmap generation creates step-by-step learning paths with resources
- Job recommendation engine filters opportunities by category and user preferences

### Data Storage

**Database Configuration:**
- PostgreSQL as target production database
- Drizzle ORM for type-safe database queries and migrations
- Schema uses UUID primary keys, JSONB for flexible data (roadmap progress)
- Arrays for multi-value fields (skills, interests, languages)

**Primary Tables:**
- `job_seekers`: User profiles with skills, preferences, and progress tracking
- Schema supports progressive profile completion (stored as percentage)
- Roadmap progress tracked as JSON object mapping step IDs to completion status

**Type Safety:**
- Zod schemas generated from Drizzle tables for runtime validation
- Shared types between client and server via `shared/schema.ts`
- Insert schemas omit auto-generated fields (id, defaults)

### External Dependencies

**AI & Machine Learning:**
- OpenAI API (GPT-5 model) for natural language understanding and content generation
- Used for: role matching, roadmap generation, job recommendations

**UI Component Libraries:**
- Radix UI primitives: Accordion, Dialog, Dropdown Menu, Select, Tabs, Toast, Tooltip, etc.
- Provides accessible, unstyled components as foundation
- All components customized with Tailwind classes

**Database & ORM:**
- Neon serverless PostgreSQL for production database hosting
- Drizzle ORM for schema definition, migrations, and queries
- Drizzle Kit for migration management

**Styling & Design:**
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer for browser compatibility
- Custom color system using HSL with CSS variables for theme flexibility
- Supports dark mode via class-based switching

**Utilities:**
- date-fns for date manipulation and formatting
- clsx and tailwind-merge (via cn utility) for conditional class merging
- class-variance-authority for variant-based component APIs
- React Hook Form with Zod resolvers for form validation

**Development Tools:**
- tsx for running TypeScript files directly in development
- esbuild for fast production builds of server code
- TypeScript for static type checking across entire codebase
- Replit-specific plugins for error overlay and development banner

**Session & Security:**
- connect-pg-simple for PostgreSQL-backed session storage
- Configured for production deployment with session persistence
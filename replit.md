# eFootball Competition Analyzer

## Overview

The eFootball Competition Analyzer is a web application designed to help eFootball mobile players track, analyze, and improve their gaming performance through data-driven insights. The application allows users to log match data, view performance statistics, analyze trends over time, and receive tactical recommendations based on their gameplay patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter for client-side routing with four main pages:
- Dashboard (home page with overview stats and insights)
- Matches (match history and filtering)
- Analytics (detailed charts and performance analysis)
- Profile (player profile with achievements)

**UI Framework**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling

**Design System**: Hybrid approach combining Material Design principles for data-dense components with gaming-inspired UI elements. Uses "Inter" for body text/data and "Rajdhana" for display headers. Features a clean, card-based layout with sidebar navigation.

**State Management**: TanStack Query (React Query) for server state management with client-side caching and automatic refetching

**Data Visualization**: Recharts library for rendering performance charts and trend graphs

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Design**: RESTful API with endpoints for match CRUD operations:
- `GET /api/matches` - Retrieve all matches
- `GET /api/matches/:id` - Retrieve single match
- `POST /api/matches` - Create new match
- `DELETE /api/matches/:id` - Delete match
- `GET /api/stats` - Calculate and return aggregate statistics

**Data Validation**: Zod schema validation for request payloads with custom error formatting

**Development Server**: Vite middleware integration for hot module replacement in development

**Storage Strategy**: Currently using in-memory storage (`MemStorage` class) that maintains match data in a Map. The architecture is designed with an `IStorage` interface to allow future migration to persistent database storage without changing the API layer.

### Data Storage Solutions

**Current Implementation**: In-memory storage using JavaScript Map for rapid prototyping and development

**Planned Database**: PostgreSQL configured through Drizzle ORM
- Schema defined in `shared/schema.ts` with `matches` table
- Drizzle Kit configured for migrations
- Neon serverless PostgreSQL client ready for integration
- Schema includes: match results (win/loss/draw), scores, goals, assists, possession, passing accuracy, shots statistics

**Schema Design**: Single `matches` table with fields for tracking comprehensive match statistics including opponent name, result, scores, goals, assists, possession percentage, passing accuracy, shots, and shots on target

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives for accessible components (dialog, dropdown, select, etc.)
- shadcn/ui component system with New York style variant
- Lucide React for icons

**Data & Forms**:
- React Hook Form with Zod resolvers for form validation
- TanStack Query for data fetching and caching
- date-fns for date manipulation

**Styling**:
- Tailwind CSS with custom design tokens
- CSS variables for theming (light/dark mode support)
- Custom utility classes for elevation effects

**Database & ORM**:
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection
- drizzle-zod for schema-to-Zod conversion

**Development Tools**:
- Vite plugins for Replit integration (cartographer, dev banner, runtime error overlay)
- TypeScript for type safety across client and server
- ESBuild for production server bundling

**Charts & Visualization**:
- Recharts for performance trend visualization
- Embla Carousel for carousel components

**Session Management**: Infrastructure prepared with connect-pg-simple for PostgreSQL session storage (not yet actively used)
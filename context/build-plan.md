# Build Plan

## Core Principle

Build every page with mock data first and verify the complete user
experience before connecting backend logic. Once the UI is complete,
incrementally wire APIs, database operations, AI services, background
jobs, and analytics. Every completed feature should be fully functional
and testable before moving to the next phase.

------------------------------------------------------------------------

# Phase 1 --- Foundation

## 01 Project Setup

Initialize the monorepo, development environment, and shared
architecture.

### Frontend

-   Next.js (App Router)
-   TypeScript
-   Tailwind CSS
-   shadcn/ui
-   React Query
-   React Hook Form
-   Zod

### Backend

-   NestJS
-   TypeScript
-   Modular architecture
-   Swagger
-   Drizzle ORM

### Infrastructure

-   PostgreSQL
-   Redis
-   Docker Compose

------------------------------------------------------------------------

## 02 Initial Database Schema & Migration Workflow

Create the initial schema and verify the migration workflow end-to-end.

### Extensions

-   pgvector
-   PostGIS

### Initial Tables

-   users
-   businesses
-   ownership_claims
-   reviews
-   review_replies
-   search_logs

### Notes

-   Start with a single embedding per business.
-   The schema is expected to evolve.
-   Verify `drizzle-kit generate` and `drizzle-kit migrate`.
-   Ensure rollback procedures are documented.

------------------------------------------------------------------------

## 03 Authentication & Authorization

-   JWT Authentication
-   Refresh Tokens
-   Role-Based Authorization

Roles:

-   User
-   Business Owner
-   Administrator

------------------------------------------------------------------------

## 04 Row-Level Security

Enable PostgreSQL RLS before building CRUD features.

Policies:

-   Users edit only their own reviews.
-   Owners edit only businesses they own.
-   Admin service role bypasses RLS where appropriate.

------------------------------------------------------------------------

## 05 Homepage

Build the landing page using mock data.

-   Hero
-   Search box
-   Featured businesses
-   AI examples
-   Feature section
-   Footer

------------------------------------------------------------------------

# Phase 2 --- Business Discovery

## 06 Search UI

Build the complete search interface with mock data.

-   Natural language search
-   Filters
-   Distance
-   Ratings
-   Amenities
-   Pagination
-   Map placeholder

------------------------------------------------------------------------

## 07 Business Details UI

Build the complete business page with mock data.

-   Overview
-   Gallery
-   Reviews
-   AI summary card
-   Amenities
-   Hours
-   Map

------------------------------------------------------------------------

## 08 Business Data Management

Create initial searchable businesses.

-   Admin CRUD
-   Optional CSV import
-   Validation

------------------------------------------------------------------------

## 09 Business Embedding Pipeline

Business Created/Updated

↓

BullMQ

↓

Generate OpenAI Embedding

↓

Store pgvector embedding

↓

Ready for Search

Only regenerate embeddings when searchable fields change.

------------------------------------------------------------------------

## 10 Hybrid Search API

Implement the complete search system.

-   Search endpoint
-   Query embedding
-   Vector similarity
-   PostgreSQL Full Text Search
-   PostGIS filtering
-   Hybrid ranking
-   Pagination
-   Search analytics
-   Metadata-based explanations

Ranking:

-   Semantic Similarity
-   Distance
-   Rating
-   Popularity

------------------------------------------------------------------------

# Phase 3 --- Reviews

## 11 Reviews

Users

-   Create
-   Edit
-   Delete

Owners

-   Reply

Admins

-   Moderate

------------------------------------------------------------------------

## 12 AI Review Summaries

BullMQ pipeline

-   Generate summary
-   Persist summary
-   Cache with Redis
-   Regenerate after review threshold

------------------------------------------------------------------------

# Phase 4 --- Business Ownership

## 13 Claim Business

-   Submit claim
-   Admin review
-   Assign ownership
-   Update permissions

------------------------------------------------------------------------

## 14 Owner Dashboard

-   Business overview
-   Business editing
-   Review management
-   Analytics

------------------------------------------------------------------------

# Phase 5 --- AI Enhancements

## 15 LLM-Enhanced Search Explanations

Upgrade metadata explanations to richer natural-language explanations.

Fallback to metadata explanations if skipped or unavailable.

------------------------------------------------------------------------

# Phase 6 --- Administration

## 16 Admin Dashboard

-   Ownership claims
-   Businesses
-   Reviews
-   Search analytics
-   AI usage

------------------------------------------------------------------------

## 17 Moderation

-   Approve claims
-   Reject claims
-   Hide businesses
-   Restore businesses
-   Remove inappropriate reviews

------------------------------------------------------------------------

# Phase 7 --- Analytics & Observability

## 18 Search Analytics

Track

-   Query
-   Filters
-   Returned results
-   Clicked business
-   Clicked position
-   Search latency
-   Zero-result searches
-   CTR

------------------------------------------------------------------------

## 19 OpenTelemetry

Trace

-   API requests
-   Database
-   Redis
-   AI
-   BullMQ

------------------------------------------------------------------------

## 20 Langfuse

Track

-   Prompt version
-   Model
-   Cost
-   Tokens
-   Latency
-   User feedback

------------------------------------------------------------------------

# Phase 8 --- Performance & Security

## 21 Redis Caching

Cache

-   Business details
-   Popular businesses
-   Optional search results

------------------------------------------------------------------------

## 22 Security Hardening

-   Input validation
-   Rate limiting
-   Secure headers
-   Dependency audit
-   CORS
-   CSP

RLS was already implemented in Phase 1.

------------------------------------------------------------------------

## 23 API Documentation

Swagger

-   Authentication
-   Schemas
-   Examples

------------------------------------------------------------------------

# Phase 9 --- Deployment

## 24 Dockerization

Services

-   Frontend
-   Backend
-   PostgreSQL
-   Redis

------------------------------------------------------------------------

## 25 Production Deployment

Verify

-   Health endpoints
-   Environment variables
-   Workers
-   PostgreSQL
-   Redis
-   AI integrations

------------------------------------------------------------------------

# Future Enhancements

## WebSockets

-   BullMQ job progress
-   AI summary progress
-   Ownership notifications
-   Live dashboard analytics

## AI

-   Conversational search
-   Personalized ranking
-   Image search
-   Automatic moderation
-   Local LLM support

------------------------------------------------------------------------

# Feature Count

  Phase                         Features
  --------------------------- ----------
  Foundation                           5
  Business Discovery                   5
  Reviews                              2
  Business Ownership                   2
  AI Enhancements                      1
  Administration                       2
  Analytics & Observability            3
  Performance & Security               3
  Deployment                           2
  **Total**                       **25**

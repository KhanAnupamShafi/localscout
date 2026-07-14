# LocalScout

## Overview

LocalScout is a full-stack AI-powered local business discovery platform inspired by Yelp and Google Maps.

Instead of relying solely on keyword matching, LocalScout understands **user intent** through semantic search, enabling natural-language queries such as:

- "quiet café with Wi-Fi for remote work"
- "romantic Italian restaurant for a date night"
- "late-night burger place with outdoor seating"

The platform combines semantic vector search, keyword search, geospatial filtering, and business quality signals to deliver relevant nearby businesses with explainable recommendations.

Business owners can claim and manage listings, respond to reviews, and monitor their business performance, while administrators moderate platform content and oversee search quality.

---

# The Problem

Traditional business directories primarily rely on keyword matching and category filters.

Users often know the experience they want rather than the exact business they're searching for.

Searching for:

> "quiet place to study with coffee"

typically requires browsing dozens of businesses and manually reading reviews to determine whether a place actually fits the user's needs.

LocalScout solves this by understanding search intent instead of literal keywords, combining semantic relevance with geographic proximity, and explaining why each recommendation matches the query.

---

# Technical Highlights

- AI-powered semantic search using OpenAI embeddings
- Hybrid search combining vector similarity, keyword search, and geospatial ranking
- PostgreSQL + PostGIS + pgvector
- NestJS modular backend architecture
- Drizzle ORM
- Redis caching
- BullMQ background processing
- PostgreSQL Row-Level Security (RLS)
- OpenTelemetry tracing
- Langfuse AI observability
- Docker-based deployment

---

# Core Features

## AI-Powered Business Discovery

Users can search using:

- Natural language
- Keywords
- Categories
- Ratings
- Distance
- Business amenities

Example queries:

- quiet café with Wi-Fi
- rooftop bars with live music
- restaurants suitable for families
- best brunch near me

---

## Hybrid Search

Instead of relying only on keywords, LocalScout combines multiple retrieval techniques.

### Semantic Search

Business listings are embedded using OpenAI embeddings.

This allows searches such as:

> "good place for remote work"

to match businesses described as:

- cowork-friendly
- peaceful atmosphere
- reliable Wi-Fi
- plenty of power outlets

without requiring exact wording.

---

### Keyword Search

Traditional PostgreSQL Full Text Search improves precision for:

- business names
- categories
- exact phrases

---

### Geospatial Search

PostGIS filters businesses within the requested search radius and calculates real geographic distance.

---

### Hybrid Ranking

Final search ranking combines multiple signals:

| Signal              | Weight |
| ------------------- | ------ |
| Semantic Similarity | 45%    |
| Distance            | 25%    |
| Rating              | 20%    |
| Popularity          | 10%    |

Ranking weights are configurable and can be tuned using search analytics.

---

## Explainable Recommendations

Every recommendation includes a structured explanation describing why it matched.

Example:

**Recommended because**

- Quiet atmosphere
- Reliable Wi-Fi
- 450 meters away
- Highly rated by remote workers

Initially these explanations are generated from structured metadata and can later be enhanced using an LLM.

---

## AI Review Summaries

Each business includes an AI-generated review summary.

Example:

> Customers consistently praise the calm atmosphere, reliable Wi-Fi, and friendly staff. Seating becomes limited during weekday afternoons.

Summaries are:

- generated asynchronously
- cached after generation
- regenerated only after sufficient new reviews are added

---

## Reviews

Users can:

- create reviews
- edit their own reviews
- delete their own reviews

Business owners can:

- publicly reply to reviews

Root administrators can:

- moderate inappropriate reviews

---

## Business Ownership

Business owners can claim existing listings.

Typical flow:

1. Submit ownership claim
2. Administrator reviews claim
3. Listing ownership is assigned
4. Owner manages business information

---

# Search Pipeline

```
User Query
        │
        ▼
Generate Query Embedding
        │
        ▼
Hybrid Retrieval
(pgvector + PostGIS + Keyword Search)
        │
        ▼
Hybrid Ranking
        │
        ▼
Generate Match Explanation
        │
        ▼
Return Search Results
```

---

# AI Pipelines

## Business Indexing

```
Business Created / Updated
            │
            ▼
BullMQ Queue
            │
            ▼
Generate Embedding
            │
            ▼
Store pgvector Embedding
            │
            ▼
Ready for Search
```

---

## Review Summarization

```
New Reviews
      │
      ▼
BullMQ Queue
      │
      ▼
GPT Summary
      │
      ▼
Cache Result
      │
      ▼
Serve Summary
```

All AI workloads execute asynchronously to keep HTTP request latency low.

---

# Pages

```
/
Homepage

/search
Search results

/business/:id
Business details

/business/:id/claim
Business claim flow

/profile
User profile

/owner/dashboard
Business owner dashboard

/admin
Platform administration
```

---

# Core User Flow

1. User enters a natural-language query.
2. Query embedding is generated.
3. Hybrid search retrieves nearby businesses.
4. Results are ranked.
5. Match explanations are generated.
6. User views business details.
7. User writes a review or saves the business for later (future enhancement).

---

# Backend Architecture

## Framework

- NestJS
- TypeScript
- Modular Architecture

Modules:

- Authentication
- Business
- Reviews
- Search
- AI
- Queue
- Owner Dashboard
- Administration
- Analytics

---

# Database

## PostgreSQL

Extensions:

- PostGIS
- pgvector

ORM:

- Drizzle ORM

Business embeddings are generated from:

- business name
- description
- categories
- amenities
- selected review snippets

creating a semantic representation used during vector search.

---

# Infrastructure

## Core Services

- PostgreSQL
- Redis
- Docker

## Background Processing

- BullMQ

## Observability

- OpenTelemetry
- Langfuse

---

# Security

- JWT Authentication
- Refresh Tokens
- Role-Based Authorization
- PostgreSQL Row-Level Security
- Input Validation
- Rate Limiting

---

# Analytics

Every search records:

- query text
- search filters
- clicked business
- search latency
- ranking position
- zero-result searches
- click-through rate (CTR)

These analytics help improve future ranking quality.

---

# AI Observability

Every AI request records:

- prompt version
- retrieved context
- model
- token usage
- latency
- cost
- user feedback

This enables prompt evaluation, cost monitoring, and quality improvements over time.

---

# API Documentation

- OpenAPI (Swagger)

---

# Future Improvements

- BullMQ job progress over WebSockets:
  Business embedding generation progress
  AI review summary generation status
  Admin notifications for ownership claims
  Optional live owner dashboard analytics

---

# Out of Scope

- Online ordering
- Food delivery
- Reservations
- Messaging
- Payment processing
- Native mobile applications
- White-label deployments
- Multi-tenancy
- Team management for businesses

---

# Target Users

### General Users

- Discover nearby businesses
- Search using natural language
- Read AI-generated summaries
- Leave reviews

### Business Owners

- Claim listings
- Manage business information
- Reply to reviews
- View business analytics

### Platform Administrators

- Approve ownership claims
- Moderate businesses and reviews
- Monitor AI usage
- Analyze search performance

---

# Success Criteria

- Hybrid search consistently returns relevant nearby businesses.
- Search latency remains under 500 ms (95th percentile).
- AI summaries reduce the need to manually read reviews.
- Ownership permissions are enforced using Row-Level Security.
- Background AI processing keeps user-facing requests responsive.
- Analytics provide actionable insights for improving search quality.

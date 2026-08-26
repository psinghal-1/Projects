# Architecture

## Decision summary

The application uses a modular monolith. This keeps transactions, authorization, and domain rules straightforward while preserving clean boundaries that can be extracted later if scale requires it.

```text
Next.js routes and React UI
            |
Application services and validated commands
            |
Deterministic domain engines
            |
Repositories / Prisma ORM
            |
PostgreSQL (authoritative structured data)

AI provider -> controlled application tools -> same domain engines
```

The AI layer never bypasses application services and never becomes a source of academic truth.

## Initial product boundary

The first supported data set is UC Santa Cruz, Computer Science B.S., catalog year 2026–2027. UCSC uses the quarter system, and the registrar states that a bachelor's degree requires at least 180 credits plus university, general education, college, and major requirements. Those rule families remain separate in the database so the UI can explain each one independently.

## Code organization

```text
prisma/
  schema.prisma        Database contract
  migrations/          Reviewed schema changes
  seed.ts              Verified/imported development data only
scripts/
  import-*.ts          Zod-validated import entry points
src/
  app/                 App Router pages, layouts, route handlers
  components/          Shared presentation components
  domain/
    prerequisites/     Eligibility evaluator and explanations
    requirements/      Degree audit and course allocation
    planning/          Term sequencing and graduation feasibility
    scheduling/        Time, load, duplicate, and dependency conflicts
    recommendations/   Deterministic scoring and reason codes
  application/         Use cases, authorization, DTO mapping
  data/                Prisma repositories and import adapters
  ai/                  Provider abstraction, tool registry, grounding
  lib/                 Cross-cutting server utilities
tests/e2e/              Playwright user journeys
```

Route groups will separate marketing, authenticated student, and protected admin experiences without coupling domain logic to React components.

## Layer rules

1. React components render data and collect intent; they do not calculate academic eligibility.
2. Route handlers and server actions authenticate, authorize, validate with Zod, and call application services.
3. Application services coordinate transactions and invoke domain engines.
4. Domain engines are pure TypeScript wherever practical and accept explicit structured inputs.
5. Repositories own database access. UI and AI modules do not import Prisma directly.
6. Every material academic result carries catalog and source metadata.

## Academic data pipeline

```text
Official UCSC page or structured catalog feed
                  |
             fetch snapshot
                  |
          parser / normalizer
                  |
          Zod import contract
                  |
        validation + review queue
                  |
       transactional upsert by catalog
                  |
     source citations + content hashes
```

Imports are idempotent. A source change creates a reviewable import result; it does not silently rewrite a published catalog. Records that cannot be represented confidently are marked `NEEDS_REVIEW` and withheld from recommendations.

Source priority for the MVP:

1. catalog-year-specific UCSC General Catalog program and course pages;
2. UCSC Registrar university-wide degree policies;
3. official class schedule data for term offerings;
4. official department advising pages for clarification;
5. planner tables as examples only.

## Deterministic engines

### Prerequisites

Prerequisites are expression trees containing `ALL_OF`, `ANY_OF`, and typed leaf nodes. The evaluator returns eligibility, satisfied branches, missing branches, and machine-readable reason codes. Completed courses count by default; in-progress or concurrent courses count only when the stored rule permits them.

### Degree requirements

The degree engine evaluates requirement trees and constraints, then allocates courses without double counting unless a requirement explicitly permits reuse. It returns completed, in-progress, planned, and remaining states with the exact records and citations used.

### Semester validation

The scheduling engine checks duplicate courses, credit load, prerequisite ordering, section status, and meeting overlap. It never silently accepts an invalid schedule.

### Graduation planning

The planner treats courses as a dependency graph, limits candidates to verified offerings, and searches term-by-term under credit and requirement constraints. “Unknown offering” is distinct from “not offered.”

## Authentication and authorization

The schema is compatible with a session-based Auth.js integration. Student records are always scoped by the authenticated user on the server. Admin access is enforced in application services and route handlers using `User.role`; hiding navigation is not authorization.

The initial production authentication method will be selected before Phase 4. Email magic links or a compatible OAuth provider can be added without changing the student-domain schema.

## Deployment shape

- Node.js-compatible Next.js runtime
- managed PostgreSQL with separate pooled runtime and direct migration URLs when required
- migrations executed before application rollout
- server-only secrets supplied by the deployment platform
- structured logs with redaction of student and credential data
- health and smoke checks after deployment

The hosting provider remains intentionally undecided until the database and authentication requirements are proven locally.

## Architectural risks

| Risk                                       | Mitigation                                              |
| ------------------------------------------ | ------------------------------------------------------- |
| Catalog prose cannot be represented safely | Import to review queue; do not infer missing rules      |
| Requirements change between years          | Catalog-scoped versions and immutable published imports |
| Course can satisfy several requirements    | Explicit allocation and double-count constraints        |
| Planner suggests an unavailable class      | Offerings are verified inputs; unknown stays unknown    |
| AI contradicts domain logic                | Tool output wins; provider cannot override it           |
| Cross-student data exposure                | Server-side ownership filters and authorization tests   |

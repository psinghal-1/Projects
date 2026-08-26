# UCSC Course Planner

A trustworthy, unofficial degree-planning application for University of California, Santa Cruz students. The planner will combine catalog-year-specific degree requirements, course prerequisites, completed coursework, and actual term offerings so students can see what remains and why a course is or is not available to them.

> This is an unofficial academic planning tool. Degree requirements, prerequisites, course offerings, and graduation policies may change. Always verify a final academic plan with UC Santa Cruz and an academic advisor.

## Current status

Phase 1 is an architecture approval checkpoint. The repository currently contains:

- a Next.js, React, TypeScript, and Tailwind foundation;
- the proposed PostgreSQL/Prisma schema;
- the deterministic planning and AI boundaries;
- testing, formatting, and browser-test configuration; and
- a source strategy for the UCSC 2026–2027 catalog.

No academic records have been seeded yet. Phase 2 will implement the validated import pipeline after the architecture is approved.

## MVP scope

- University: University of California, Santa Cruz
- Program: Computer Science B.S.
- Initial catalog: 2026–2027
- Academic truth: structured, versioned database records with citations
- AI role: conversational interface to deterministic application tools

## Authoritative sources

- [UCSC undergraduate degree requirements](https://registrar.ucsc.edu/requirements-planning/undergraduate-degree-requirements/)
- [UCSC academic units](https://catalog.ucsc.edu/en/current/general-catalog/academic-units)
- [UCSC bachelor's degrees](https://catalog.ucsc.edu/en/current/general-catalog/academic-programs/bachelors-degrees)
- [UCSC Computer Science B.S. requirements and planners](https://catalog.ucsc.edu/en/current/general-catalog/academic-units/baskin-engineering/computer-science-and-engineering/computer-science-bs)
- [UCSC program finder](https://admissions.ucsc.edu/find-your-program)

The catalog and registrar outrank sample planners when they conflict. Planner tables are treated as non-authoritative examples, never as a complete degree audit.

## Local setup

1. Install Node.js 20 or later and pnpm.
2. Copy `.env.example` to `.env.local` and replace placeholder values.
3. Start PostgreSQL and create the configured database.
4. Install dependencies with `pnpm install`.
5. Generate the database client with `pnpm db:generate`.
6. Run the app with `pnpm dev`.

## Quality commands

```text
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
pnpm db:validate
```

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [Data model](./DATA_MODEL.md)
- [AI design](./AI.md)
- [Development workflow](./DEVELOPMENT.md)

## Environment variables

| Variable              | Exposure    | Purpose                                                    |
| --------------------- | ----------- | ---------------------------------------------------------- |
| `DATABASE_URL`        | Server only | Runtime PostgreSQL connection                              |
| `DIRECT_URL`          | Server only | Direct migration connection when a pooled provider is used |
| `AUTH_SECRET`         | Server only | Authentication signing/encryption secret                   |
| `OPENAI_API_KEY`      | Server only | AI provider credential                                     |
| `OPENAI_MODEL`        | Server only | Explicit model configuration                               |
| `NEXT_PUBLIC_APP_URL` | Public      | Canonical application origin                               |

Secrets must never be committed or exposed through `NEXT_PUBLIC_` variables.


# Development workflow

## Phase discipline

Work follows the ordered phases in the product specification. A phase is complete only when its focused tests, type checking, linting, production build, documentation, and UI inspection pass. Each meaningful verified increment receives a descriptive commit.

## Branch and commit policy

- Use ordinary product branch names such as `feature/data-import` or `feature/prerequisite-engine` when isolation is useful.
- Keep commits focused on one coherent, tested result.
- Do not create activity-only commits.
- Do not commit generated Prisma Client output, secrets, local databases, test reports, or browser artifacts.
- Push only to private repositories unless the owner changes visibility personally.

## Required checks

Run the checks relevant to every change:

```text
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm db:validate
pnpm build
```

Run `pnpm test:e2e` for user-visible flows or routing changes. Database migrations require a disposable test database and a clean migration replay before review.

## Database changes

1. Update `prisma/schema.prisma`.
2. Update `DATA_MODEL.md` when semantics change.
3. Run `pnpm db:validate` and `pnpm db:generate`.
4. Create a named migration.
5. Inspect the generated SQL for destructive or lossy operations.
6. Test applying migrations from an empty database and from the previous release state.

Never edit a migration that has already been applied to a shared environment.

## Academic data imports

- Import only official or explicitly labeled demo data.
- Keep raw source metadata and a content hash.
- Validate every record with Zod before opening a transaction.
- Upsert by stable university/catalog keys.
- Report partial failures; never silently skip malformed rules.
- Mark ambiguous facts `NEEDS_REVIEW` and exclude them from recommendations.
- Record the source URL and verification date for every material rule.

## Testing pyramid

- Unit tests: prerequisite, requirement, scheduling, and recommendation engines.
- Repository tests: transactions, ownership filters, catalog isolation, and allocation persistence.
- Route tests: authentication, authorization, validation, and error mapping.
- Playwright: onboarding through planning, including blocked and unknown-data states.

Use purpose-built fixtures. Demo records must be visibly labeled and must not resemble verified UCSC data unless sourced.

## Security review points

- Validate input on the server even when the client also validates it.
- Scope every student query by authenticated user ownership.
- Enforce admin roles in the backend.
- Keep database and AI credentials server-only.
- Rate-limit authentication and AI endpoints.
- Treat imported text as data, never prompt instructions.
- Redact student data and tokens from logs.

## Definition of done

A change is done when behavior is implemented, failure states are handled, tests cover the important branches, documentation matches reality, accessibility is preserved, all checks pass, and the UI has been inspected at desktop and mobile sizes when applicable.

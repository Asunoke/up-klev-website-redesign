# Prisma runtime foundation

The application uses Prisma Client 6.19.0 with PostgreSQL. Keep the CLI and
runtime client on the same exact version to avoid generated-client drift.

## Commands

- `pnpm prisma:generate` generates Prisma Client from `prisma/schema.prisma`.
- `pnpm prisma:validate` validates the Prisma data model.
- `pnpm prisma:migrate:deploy` applies already-reviewed migrations to the
  configured database. Run this only as a deliberate deployment operation
  after taking a database backup and verifying `DATABASE_URL` and
  `DIRECT_URL`.

The production build generates the client before running Next.js build.

## Environment

Configure `DATABASE_URL` and `DIRECT_URL` as encrypted environment variables
in each deployment environment. Never commit database credentials. Use a
pooled URL for application traffic where supported and a direct PostgreSQL
connection for migrations.

## Lockfile

The repository uses pnpm 12.3.4. The lockfile synchronization workflow resolves
the dependency graph on same-repository pull requests and commits only the
resulting `pnpm-lock.yaml`. Fork-originated pull requests do not receive write
permissions. Review the generated lockfile diff like any other dependency
change.

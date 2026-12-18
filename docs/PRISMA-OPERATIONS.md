# Prisma schema operations

UP KLEV uses PostgreSQL through Prisma. The schema and SQL migrations live in
`prisma/schema.prisma` and `prisma/migrations/`.

## Automated validation

The `Prisma schema validation` GitHub Actions workflow runs whenever a pull
request or push changes `prisma/**`. It invokes the pinned Prisma 6.19.0 CLI
with placeholder connection strings and validates the Prisma data model.

This check does **not** connect to PostgreSQL, apply migrations, create tables,
or prove that the production database is up to date. A real migration rollout
must be performed separately against a backed-up target database.

## Local validation

With Node.js 22 installed, run:

```bash
DATABASE_URL="postgresql://schema_check:schema_check@localhost:5432/upklev?schema=public" \
DIRECT_URL="postgresql://schema_check:schema_check@localhost:5432/upklev?schema=public" \
npx --yes prisma@6.19.0 validate --schema prisma/schema.prisma
```

Do not put production credentials in source control or workflow files.

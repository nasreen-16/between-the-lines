# Supabase setup

The database schema and Row Level Security policies live in `migrations/`. Categories are seeded by the initial migration.

## Local configuration

Copy the root `../.env.example` to root `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Never put a service-role or secret key in a Vite environment variable.

## Apply migrations

Install Docker Desktop to run the local Supabase stack with `npm run db:start`. To deploy migrations to the hosted project, authenticate the Supabase CLI with `npx supabase login`, link the project with `npx supabase link --project-ref <project-ref>`, then review and run `npm run db:push`. The push command changes the linked hosted database.

## Grant the first administrator

Register and confirm the owner account first. Then replace the email placeholder in `bootstrap-admin.sql` and run the file's SQL once in the Supabase SQL Editor. Administrator privileges are never inferred from client metadata or an email address automatically.

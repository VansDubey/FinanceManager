# Production deployment

The recommended setup is Vercel plus a managed PostgreSQL provider such as Supabase.

## 1. Prepare the database

Create a production database and copy both connection strings. Use the pooled connection for `DATABASE_URL` and the direct connection for `DIRECT_URL`. Keep `sslmode=require` enabled. Apply committed migrations from a trusted machine or CI before the first deployment:

```bash
npm ci
npm run db:deploy
```

Never run `prisma migrate dev` against production.

## 2. Configure services

Copy every variable from `.env.example` into the Vercel project's Production environment. Use production credentials, not the local/test values.

- Clerk: create a production instance and add the deployed domain and redirect URLs.
- Gemini: choose a model available to your API key and set `GEMINI_MODEL`.
- Resend: verify your sending domain and use that domain in `EMAIL_FROM`.
- Inngest: add the production event and signing keys, then sync `https://YOUR_DOMAIN/api/inngest`.
- Arcjet: create a production site/key and review its live traffic after launch.

## 3. Deploy on Vercel

Import the repository, select the Next.js preset, and use a supported Node.js version (20.9 or newer). The build command is `npm run build`; Prisma Client is generated automatically. Choose a function region close to the PostgreSQL region to reduce query latency.

Deploy only after `npm run check` succeeds locally. After deployment, visit `/api/health`; it must return HTTP 200 with `database: "connected"`.

## 4. Production checks

- Sign up as a brand-new user and confirm onboarding creates their database record.
- Create, edit, and delete a transaction; scan one receipt.
- Confirm dashboard and insights totals match the database.
- Trigger the Inngest recurring-transaction and monthly-report functions.
- Confirm an email reaches a real inbox and that its From domain passes SPF/DKIM.
- Test signed-out access to `/dashboard`, `/insights`, `/account`, and `/transaction`.
- Add Vercel alerts and an external uptime monitor for `/api/health`.

Secrets must stay in the hosting provider's encrypted environment settings. Rotate any key that was committed or shared publicly.

# AI Finance Platform

A full-stack finance management application built with modern web technologies. This project includes authentication, account and transaction management, budgeting, recurring payments support, event-driven backend workflows, and a polished UI.

## Key Technologies

- Next.js 15 with App Router
- Tailwind CSS and `tailwindcss-animate`
- Prisma ORM with PostgreSQL
- Clerk authentication
- Inngest event functions
- ArcJet middleware
- Radix UI primitives and custom component library
- Resend email integration
- AI/receipt scanning capable frontend flow

## Features

- User authentication and protected routes
- Multi-account financial management
- Income and expense transaction tracking
- Budget monitoring and alerts
- Recurring transaction support
- Dashboard with account and transaction overview
- API routes for seed data and Inngest event handling

## Setup

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root with the required environment variables.
4. Run Prisma migrations and generate the client:

```bash
npx prisma migrate deploy
npx prisma generate
```

5. Start the development server:

```bash
npm run dev
```

## Environment Variables

Create a `.env` file with these values:

```env
DATABASE_URL=
DIRECT_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash
RESEND_API_KEY=
EMAIL_FROM="Welth <onboarding@resend.dev>"
EMAIL_REPLY_TO=

# Use INNGEST_DEV=1 with the local Inngest Dev Server.
INNGEST_DEV=1
# Required when the deployed app is connected to Inngest Cloud.
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=

NEXT_PUBLIC_CURRENCY=USD
ARCJET_KEY=
```

### Email delivery

Email is delivered by Resend from the address in `EMAIL_FROM`. The default
`onboarding@resend.dev` sender is suitable for development and can normally
send only to the email address associated with the Resend account. Verify a
domain in Resend and set `EMAIL_FROM` to an address on that domain before
sending to application users.

Monthly reports and budget alerts run as Inngest functions exposed at
`/api/inngest`. For local testing, start the application and then run:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Open `http://localhost:8288`, select a function, and use **Invoke** to test it.
For production, sync the deployed `/api/inngest` endpoint with Inngest Cloud
and configure `INNGEST_EVENT_KEY` and `INNGEST_SIGNING_KEY`.

## Project Structure

- `app/` - Next.js App Router pages and layouts
- `components/` - shared UI components and primitives
- `actions/` - server actions and backend workflows
- `lib/` - reusable utilities, Prisma client, and Inngest helpers
- `prisma/` - schema and database migration files
- `app/api/` - API routes for seed and event handling

## Running Locally

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Notes

- Use PostgreSQL as the datasource for Prisma.
- Clerk requires valid publishable and secret keys for authentication.
- Inngest functions are exposed via the `app/api/inngest/route.js` route.

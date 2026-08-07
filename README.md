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
RESEND_API_KEY=
ARCJET_KEY=
```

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


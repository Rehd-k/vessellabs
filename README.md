# Vessel

Vessel is a Next.js marketing and commerce site for Vessel Labs. It presents the product fleet, guides customers through configuration and checkout, captures enquiries, and provides an internal operations dashboard.

## Local development

Install dependencies, copy `.env.example` to `.env`, then run:

```bash
pnpm dev
# or: npm run dev
```

Core scripts (replace `pnpm` with `npm run` when using npm):

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm db:setup` — initialise the database
- `pnpm db:seed` — seed product pricing
- `pnpm lint` — run ESLint

## Environment

- `DATABASE_URL` — PostgreSQL connection string
- `PAYSTACK_SECRET_KEY` — server-side Paystack API key
- `ADMIN_PASSWORD` — admin console password
- `NEXT_PUBLIC_SITE_URL` — public site origin
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL` — optional enquiry and notification email delivery

See `.env.example` for the full configuration and [docs/PHASES.md](docs/PHASES.md) for implementation phases.

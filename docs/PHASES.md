# Vessel website — phase handoff

Brand: **Vessel**. Currency: **₦ primary**, multi-currency later.  
Deployment model: **auto account + human implementation** after verified payment.  
Pricing UX: **from ₦X** with Enterprise → consultation. Seeds live in `lib/commerce/pricing/`.

## Phase 1 (done when homepage ships)

- Cinematic homepage + ocean/ice design system
- Fleet catalogue including Helty family (Helty, Diagnostics, Pharmacy)
- Commerce scaffold under `lib/commerce/`
- Stub routes: `/configure`, `/checkout`, `/admin`

## Phase 2 — Product + industry deep pages

**Status:** done — `/products`, `/products/[slug]`, `/industries`, `/industries/[id]`.

Checklist:

1. [x] Add `/products/[slug]` using `lib/commerce/catalogue.ts` (+ `product-pages.ts`)
2. [x] Add `/industries` with Helty/enterprise chooser deep-links
3. [x] Screenshot galleries only render real assets (`media: []` until screenshots exist)
4. [x] Explore → product page; Get started → `/configure?product=<slug>`
5. [x] Keep marketing pages server-rendered where possible

## Phase 3 — Full configurator UX

**Status:** done — `/configure` stages 1–5 wired to `calculateQuote`, draft persistence, consultation path.

Checklist:

1. [x] Replace `/configure` shell with stages 1–5
2. [x] Call `calculateQuote` on every change; sticky summary desktop / sheet mobile
3. [x] Persist draft config in `localStorage` (abandoned-config capture later)
4. [x] Enterprise / custom paths → consultation CTA, not fake prices
5. [x] No payment yet — CTA goes to `/checkout` stub or contact

## Phase 4 — Pricing engine + persistence

**Status:** done — Prisma 8 + Postgres catalogue, seed from `lib/commerce/pricing/*`, admin APIs, immutable quotations.

Checklist:

1. [x] Add Prisma + PostgreSQL (`prisma/contract.prisma`, `@prisma/orm-postgres`)
2. [x] Migrate seed prices from `lib/commerce/pricing/*` into DB (`npm run db:seed`)
3. [x] Admin-readable APIs for products/tiers/modules (`/api/admin/*`)
4. [x] Version quotations so price edits never rewrite signed quotes (`/api/quotations`)
5. [x] Keep NGN as default currency field

Setup:

- One-shot: `npm run db:setup` (creates a Prisma Postgres DB, writes `.env`, inits, seeds)
- Or manual: copy `.env.example` → `.env`, set `DATABASE_URL`, then `npm run db:emit && npm run db:init && npm run db:seed`

## Phase 5 — Checkout + contracts + Paystack

**Status:** done — `/checkout` stages, clickwrap contracts, Paystack init + idempotent webhook.

Checklist:

1. [x] Fill `/checkout`: org details → review → contract → pay
2. [x] Contract generation + e-sign provider (Vessel clickwrap; `SignatureMethod.external` ready)
3. [x] Paystack (₦); Flutterwave optional later
4. [x] Webhook-verified payment only (idempotent); never trust browser redirect alone
5. [x] Wire `lib/commerce/orders` and `lib/commerce/contracts`

Setup:

1. `npm run db:emit && npm run db:update` (adds orders / contracts / payment_events)
2. Set `PAYSTACK_SECRET_KEY`, `NEXT_PUBLIC_SITE_URL`, and webhook URL → `/api/webhooks/paystack`

## Phase 6 — Provisioning

**Status:** done — paid orders enqueue org account + deployment job; admin advances status.

Checklist:

1. [x] On verified payment: org + admin + welcome email
2. [x] Create deployment job; notify ops
3. [x] Status tracker for human implementation
4. [x] Wire `lib/commerce/provisioning`

## Phase 7 — Admin dashboard

**Status:** done — auth-gated `/admin` with commercial operations console.

Checklist:

1. [x] Auth-gated `/admin`
2. [x] Products, pricing, customers, orders, contracts, deployments
3. [x] Enquiries + abandoned configurations
4. [x] Basic MRR / revenue by product

Setup:

1. `npm run db:emit && npm run db:update` (enquiries / abandoned / org accounts / deployments)
2. Set `ADMIN_PASSWORD` (and optionally `ADMIN_SESSION_SECRET`)
3. Sign in at `/admin/login`

## Phase 8 — Polish + launch

**Status:** in progress — brand lock-in, homepage IA, configure→checkout handoff, 3D gating, SEO/admin polish landed; legal + webhook e2e still open.

Checklist:

1. [x] 3D performance + mid-tier Android (capability gate, poster defer, lower mesh, ref scroll progress)
2. [x] Accessibility + `prefers-reduced-motion` (scene skips / demand frameloop; more a11y polish welcome)
3. [ ] Payment failure / duplicate webhook tests (pricing smoke: `npm run test:pricing`)
4. [ ] Legal approval of auto-contracts and proposed prices
5. [ ] Multi-currency only after NGN path is stable

Also shipped in this pass: theme toggle removed, ocean-first hero, shorter homepage, quote handoff, ContactFab hid on transactional routes, sitemap/robots/OG, admin search + amount editing.

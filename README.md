# SVRA Properties

Marketing and landing site for **SVRA Properties** — property management software that helps owners and managers simplify rent collection, maintenance, tenants and reporting in one place.

**Live site:** https://svraproperties.com

## Pages

| Route | Description |
|---|---|
| `/` | Landing page: Hero, Challenges, Powerful Features, Roles, Onboarding, FAQ, Call to Action and Footer |
| `/signin` | One-time-code sign-in for new and returning users (a 6-digit code is emailed through Brevo; JWT session cookie; role-checked dashboard) |
| `/dashboard` | Overview with sample data, the person's SVRA profile number and completion |
| `/dashboard/listings`, `/dashboard/tenants`, `/dashboard/payments` | Sample listings, tenants (search, filter, sort, pages, add) and invoices (filter, mark as paid, record a payment) |
| `/contact` | Contact form; creates a support ticket in SVRA TMS (`/signup` redirects to `/signin`) |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Headless UI](https://headlessui.com) and [Lucide](https://lucide.dev) icons

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # lint
npm run typecheck  # TypeScript
npm test           # unit tests (node:test)
npm run test:e2e   # Playwright journeys; needs the dev server and SVRA Profile running
```

## Settings

| Variable | Needed for | Notes |
|---|---|---|
| `AUTH_SECRET` | sign-in | 32+ random characters; signs the code challenge and the session cookie |
| `MAIL_API_KEY`, `MAIL_FROM` | sign-in | Brevo transactional key and sender |
| `MAIL_MODE=outbox` | local and tests | keeps emails in memory at `/api/dev/outbox` instead of sending; refused in production builds |
| `PROFILE_API_URL` | SVRA Profile | Profile API base, for example `http://127.0.0.1:8081` |
| `PROFILE_WEB_URL` | SVRA Profile | Profile web app, where people create or manage their profile |
| `PROFILE_SIGNING_JWK` | SVRA Profile | private P-256 JWK with a `kid`; its public half is served at `/.well-known/jwks.json` |

Without the Profile settings the site still signs people in; the dashboard says SVRA Profile is not answering.

## SVRA Profile

- Sign-in stays an emailed 6-digit code. The email is checked before a code is sent: syntax and length limits, a mail server (MX, or A/AAAA) for the domain, and no throwaway inbox domains. Company domains such as Microsoft 365 or Google Workspace pass.
- After sign-in the server asks SVRA Profile for the person's identity with a 60-second ES256 service token (`iss` `svra-properties`, `aud` `svra-profile`). The profile id is kept in the session.
- The profile circle in the header and the overview card show the profile number and how many profile sections are complete, or "Not created yet" with a link that opens Profile sign-up in a new tab. Coming back to the tab refreshes it.
- SVRA Profile calls `/internal/v1/access` with its own signed token, checked against Profile's `/.well-known/jwks.json`.
- Register the product with SVRA Profile as `svra-properties`: base URL is this site and the JWKS URL is `<site>/.well-known/jwks.json`.

Local end-to-end run: start SVRA Profile with `svra-properties` registered (OUTBOX mail), put the settings above in `.env.local` with `MAIL_MODE=outbox`, run `npm run dev`, then `npx playwright install chromium` once and `npm run test:e2e`.

## Project structure

```
src/
  app/            # routes (/, /signin, /contact, /dashboard/*, /api/*), global styles, layout and metadata
  lib/server/     # sign-in codes, session, email checks, Brevo mail, SVRA Profile client and service tokens
  components/     # page sections: Hero, Challenges, PowerfulFeatures, Onboarding,
                  # Pricing, Testimonials, CTA, Footer, Navbar, ContactForm
public/           # static assets
test/             # unit tests
e2e/              # Playwright journeys
```

## Deployment

The site is hosted on [Vercel](https://vercel.com) (project `svra-properties`) and served at **https://svraproperties.com** and **https://www.svraproperties.com**.

- Framework preset: Next.js; set the variables under Settings (`ENQUIRY_API_URL` optionally overrides the ticket API)
- DNS is managed at GoDaddy: an `A` record for `@` pointing to Vercel (`76.76.21.21`) and a `CNAME` for `www` pointing to `cname.vercel-dns.com`
- Email records (Microsoft 365) on the domain are separate and must be left unchanged

To deploy manually with the Vercel CLI:

```bash
vercel deploy --prod
```

To get automatic deployments on every push, connect this repository to the Vercel project (Project Settings → Git).

## Origin

Initial version was built by [@satyam1407](https://github.com/satyam1407) in [satyam1407/svra_propertie](https://github.com/satyam1407/svra_propertie); this repository continues that work with its history preserved.

## License

All rights reserved © SVRA Technologies Private Limited.

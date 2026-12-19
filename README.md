# SVRA Properties

Marketing and landing site for **SVRA Properties** — property management software that helps owners and managers simplify rent collection, maintenance, tenants and reporting in one place.

**Live site:** https://svraproperties.com

## Pages

| Route | Description |
|---|---|
| `/` | Landing page: Hero, Challenges, Powerful Features, Roles, Onboarding, FAQ, Call to Action and Footer |
| `/signin` | One-time-code sign-in for new and returning users (a 6-digit code is emailed through Brevo; JWT session cookie; role-checked dashboard) |
| `/dashboard` | Demo dashboard with sample data; only Log out is enabled |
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
npm run build    # production build
npm start        # serve the production build
npm run lint     # lint
```

## Project structure

```
src/
  app/            # routes (/, /signin, /contact, /api/enquiry), global styles, layout and metadata
  components/     # page sections: Hero, Challenges, PowerfulFeatures, Onboarding,
                  # Pricing, Testimonials, CTA, Footer, Navbar, ContactForm
public/           # static assets
```

## Deployment

The site is hosted on [Vercel](https://vercel.com) (project `svra-properties`) and served at **https://svraproperties.com** and **https://www.svraproperties.com**.

- Framework preset: Next.js (no environment variables required; `ENQUIRY_API_URL` optionally overrides the ticket API)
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

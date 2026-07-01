# Nykia B Luxury Hair

Premium handcrafted human hair wigs — production storefront built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**.

Live consultation-first commerce: browse collections, explore products, build a bag, and convert via **WhatsApp** (no payment gateway yet).

---

## Features

### Storefront
- **Home** — Hero, featured collections, brand story, values, newsletter
- **Shop** — Filterable catalog by collection (`?collection=raw|lace|bespoke|care`)
- **Product pages** — Image gallery, specs, cross-sell, WhatsApp CTA
- **Collections** — Editorial overview of all product lines
- **Consultation** — Personal guidance flow + custom wig request form → WhatsApp
- **Medical Collection** — Coming-soon landing page
- **Content** — About, Contact, FAQ, Care Guide, legal policies

### Commerce (client-side)
- Shopping bag with `localStorage` persistence
- Bag drawer with quantity controls
- WhatsApp checkout message builder (cart summary)

### Admin (`/admin`)
- Password-protected console (cookie session)
- Inventory, orders, QR generator, settings (scaffolded)
- Set `ADMIN_PASSWORD` in environment variables

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + design tokens |
| Fonts | EB Garamond + Manrope (`@fontsource`, self-hosted) |
| Icons | lucide-react |
| State | React Context (cart, toast) |

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Install & run

```bash
git clone https://github.com/gopalsognigbe/nykia-b-luxury-hair.git
cd nykia-b-luxury-hair
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy `.env.example` → `.env.local` and configure:

| Variable | Required | Description |
|----------|----------|-------------|
| `ADMIN_PASSWORD` | Yes (admin) | Password for `/admin/login` |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical URL (metadata, Open Graph) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Launch | Digits only, e.g. `15551234567` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Launch | Support & consultation email |

Until WhatsApp/email are set, links fall back to `PLACEHOLDER_NUMBER` / `PLACEHOLDER_EMAIL`.

---

## Project Structure

```
app/                    # Routes (assembly-only page.tsx files)
components/
  consultation/         # Consultation page sections
  collections/          # Collections page sections
  contact/              # Contact page sections
  home/                 # Homepage sections
  layout/               # Header, Footer, SiteChrome
  legal/                # Policy content blocks
  product/              # Shop & PDP components
  ui/                   # Design system primitives
lib/
  products.ts           # Product catalog (single source of truth)
  collections.ts        # Collection nav + editorial data
  site-config.ts        # Env-based site URLs & contact helpers
public/images/          # Static photography assets
```

**Convention:** one section = one file; `page.tsx` files only assemble sections.

---

## Scripts

```bash
npm run dev      # Development server (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

---

## Deployment (Vercel — recommended)

1. Push this repo to GitHub
2. Import project in [Vercel](https://vercel.com/new)
3. Add environment variables from `.env.example`
4. Deploy — Next.js is detected automatically

`design-reference/` is excluded via `.vercelignore` (local design docs only).

### Pre-launch checklist

- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_CONTACT_EMAIL`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to production domain
- [ ] Change `ADMIN_PASSWORD` from default
- [ ] Replace placeholder social links in `Footer.tsx`
- [ ] Add real product photography where placeholders remain
- [ ] Test mobile: nav, bag drawer, consultation form, collection filters

---

## Responsive Design

Mobile-first layout using Tailwind breakpoints (`sm`, `md`, `lg`):

- Sticky header with hamburger nav + collections accordion
- 2-column product/collection grids on mobile → 4 columns desktop
- Full-width CTAs on small screens
- Horizontal scroll filter chips on shop page
- `overflow-x: hidden` on body to prevent dropdown scroll bleed

---

## Brand

**Nykia B Luxury Hair** — the only brand name used in this codebase.

Design tokens live in `tailwind.config.ts` (warm surface palette, deep gold accents, EB Garamond headlines).

---

## License

Private — © 2026 Nykia B Luxury Hair. All rights reserved.

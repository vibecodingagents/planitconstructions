# Planit Constructions — planitconstructions.in

Website for **Planit Constructions**, a home construction, architecture and interiors company. Every section of the site can be edited from an admin panel at `/admin`. No code changes are needed to update content.

Reference for structure and section flow: harishmane.com. **Do not copy its text or images.** All copy and photos must be Planit's own.

---

## Tech stack

| Layer | Tool |
|---|---|
| Framework | Next.js 16.4 (App Router, TypeScript) — see DECISIONS.md |
| CMS / Admin | Payload CMS 3 (runs inside the Next.js app) |
| Styling | Tailwind CSS |
| Database | Cloudflare D1 via `@payloadcms/db-d1-sqlite` |
| Media storage | Cloudflare R2 via `@payloadcms/storage-r2` |
| Rich text | Lexical (`@payloadcms/richtext-lexical`) |
| Email | Resend (`@payloadcms/email-resend`) |
| SEO | `@payloadcms/plugin-seo` |
| Hosting | Cloudflare Workers via OpenNext (`@opennextjs/cloudflare`) |

---

## Getting started

```bash
cp .env.example .env   # set PAYLOAD_SECRET at least
pnpm install
pnpm migrate           # create the local D1 database (stored in .wrangler/state)
pnpm seed              # optional: fill it with placeholder content
pnpm dev               # site: http://localhost:3000  admin: http://localhost:3000/admin
```

On first run, open `/admin` and create the first user (it becomes an Admin).

Locally, D1 and R2 are emulated by wrangler, so no Cloudflare account is needed to develop.

### Environment variables

Every variable the code reads is listed, with comments, in `.env.example`:
`PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `PREVIEW_SECRET`, `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`,
`EMAIL_FROM`, `REVALIDATE_SECRET`, `PAYLOAD_LOG_LEVEL`, and for scripts `CLOUDFLARE_API_TOKEN`,
`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_REMOTE`, `CLOUDFLARE_ENV`.
The database and media bucket are bindings in `wrangler.jsonc`, not variables.

### Useful scripts

| Script | What it does |
|---|---|
| `pnpm dev` / `pnpm build` / `pnpm lint` / `pnpm typecheck` | Usual Next.js tasks |
| `pnpm seed` | Replace content in the local database with placeholder content |
| `pnpm migrate:create <name>` | After changing a collection, global or block: write a new migration |
| `pnpm cf:migrate` | Apply migrations to the real D1 database |
| `pnpm cf:seed` | Seed the real D1/R2 (first launch only: it replaces content) |
| `pnpm cf:deploy` | Migrate, build and deploy the Worker |
| `pnpm cf:preview` | Build the Worker and run it locally |

---

## Site map

| Route | Page |
|---|---|
| `/` | Home (built from blocks) |
| `/about` | About Us |
| `/work-cycle` | How we work (step-by-step process) |
| `/services` | All services |
| `/services/[slug]` | Architecture, Construction, Interiors, Landscaping, Renovation |
| `/projects` | All projects, filterable by status and category |
| `/projects/ongoing` | Ongoing projects |
| `/projects/[slug]` | Project detail page with gallery |
| `/careers` | Open jobs |
| `/faqs` | FAQs |
| `/contact` | Contact form, map, phone numbers |
| `/terms`, `/privacy` | Legal pages |
| `/admin` | Payload admin |

---

## Folder structure

```
src/
  app/
    (frontend)/
      page.tsx                     # Home → renders HomePage global blocks
      [slug]/page.tsx              # Generic Pages (about, work-cycle, terms…)
      services/page.tsx
      services/[slug]/page.tsx
      projects/page.tsx
      projects/[slug]/page.tsx
      careers/page.tsx
      faqs/page.tsx
      contact/page.tsx
      sitemap.ts
      robots.ts
      layout.tsx                   # Header + Footer from globals
    (payload)/admin/...            # Payload admin (generated)
    api/leads/route.ts             # optional REST fallback for the form
  collections/
    Pages.ts  Services.ts  Projects.ts  Testimonials.ts
    FAQs.ts   Jobs.ts      Leads.ts     Media.ts   Users.ts
  globals/
    SiteSettings.ts  Header.ts  Footer.ts  HomePage.ts
  blocks/                          # each block = config.ts + Component.tsx
    Hero/  AboutTeaser/  ServicesGrid/  ProjectSlider/  Gallery/
    Mission/  Testimonials/  CTA/  RichText/  WorkSteps/  Stats/
  components/
    LeadForm.tsx  WhatsAppButton.tsx  Lightbox.tsx  Carousel.tsx
  hooks/
    revalidate.ts                  # afterChange → revalidatePath / revalidateTag
  lib/
    actions/submitLead.ts          # server action
    email/leadNotification.tsx
  payload.config.ts
```

---

## Content model (admin)

### Globals (one instance each)

**SiteSettings**
- `logo` (upload), `logoDark` (upload), `favicon` (upload)
- `phones` (array: label, number)
- `whatsappNumber` (text)
- `email` (email)
- `address` (textarea), `mapEmbedUrl` (text), `mapLink` (text)
- `socials` (array: platform select, url)
- `brochure` (upload, PDF)
- `defaultSeo` (group: title, description, ogImage)

**Header**
- `navItems` (array: label, link, children[] for dropdowns)
- `ctaLabel`, `ctaLink`

**Footer**
- `columns` (array: heading, links[])
- `bottomText` (text), `legalLinks` (array)

**HomePage**
- `layout` (blocks field, so the admin can add, remove and reorder sections):
  Hero, AboutTeaser, ProjectSlider, ServicesGrid, Gallery, Mission, Stats, Testimonials, CTA, RichText

### Collections

**Services**
| Field | Type |
|---|---|
| title, slug | text (slug unique, auto from title) |
| icon, heroImage | upload |
| shortDescription | textarea (used on cards) |
| content | richText |
| gallery | array of upload |
| faqs | relationship → FAQs (hasMany) |
| order | number (for sorting) |
| seo | SEO plugin fields |

**Projects**
| Field | Type |
|---|---|
| title, slug | text |
| status | select: `completed`, `ongoing` |
| category | select: residential, commercial, interiors, renovation, landscaping |
| location | text |
| areaSqft | number |
| year | number |
| coverImage | upload |
| gallery | array of upload (with alt text) |
| description | richText |
| services | relationship → Services (hasMany) |
| featured | checkbox (shows in home slider) |
| seo | SEO plugin fields |

**Testimonials**: `name`, `role/location`, `quote` (textarea), `photo` (upload), `youtubeUrl` (text), `rating` (1–5), `featured` (checkbox)

**FAQs**: `question`, `answer` (richText), `category` (select), `order`

**Jobs**: `title`, `location`, `type` (full-time/contract), `description` (richText), `isOpen` (checkbox)

**Pages**: `title`, `slug`, `layout` (same blocks as HomePage plus WorkSteps), `seo`

**Leads** (create access is public through the server action only. Read access is Admin only.)
| Field | Type |
|---|---|
| name | text, required |
| phone | text, required, Indian mobile validation |
| email | email |
| message | textarea |
| service | relationship → Services |
| sourcePage | text (auto-filled) |
| consent | checkbox, required |
| status | select: `new`, `contacted`, `site-visit`, `converted`, `lost` (default `new`) |
| notes | textarea (internal) |

**Media**: upload collection, image sizes `thumbnail 400`, `card 800`, `hero 1920`, `alt` required

**Users**: auth collection, `role` select: `admin`, `editor`
- Editors can edit content. Only Admins can manage Users, Leads and SiteSettings.

---

## Blocks

| Block | Fields |
|---|---|
| Hero | heading, subheading, backgroundImage or backgroundVideo, primaryCTA, secondaryCTA |
| AboutTeaser | heading, text, image, link |
| ProjectSlider | heading, source (`featured` / `manual`), projects (relationship) |
| ServicesGrid | heading, services (relationship, hasMany) |
| Gallery | heading, images (array), layout (grid / masonry) |
| Mission | heading, text, image |
| Stats | items (array: number, label), e.g. "150+ Homes Built" |
| Testimonials | heading, source (`featured` / `manual`), items, youtubePlaylistUrl |
| WorkSteps | steps (array: number, title, description, icon) |
| CTA | heading, text, showLeadForm (checkbox), button |
| RichText | content |

Every block has a `config.ts` (Payload fields) and a `Component.tsx` (frontend). `RenderBlocks.tsx` maps `blockType` to the matching component.

---

## Key flows

### Publishing and revalidation
- Pages are statically generated.
- An `afterChange` hook on every collection and global calls `revalidatePath()` or `revalidateTag()`, so changes go live within seconds without a redeploy.
- Turn on drafts and live preview for Pages, Projects and Services.

### Lead form ("Request a call")
1. `LeadForm` (client) submits to the `submitLead` server action.
2. The server action validates with zod, checks a honeypot field and rate-limits by IP.
3. `payload.create({ collection: 'leads', ... })`
4. Resend emails `LEAD_NOTIFY_EMAIL`.
5. The user sees a success message, plus an optional WhatsApp link.

### SEO
- `generateMetadata()` on every route, read from the doc's `seo` fields with SiteSettings as the fallback
- `sitemap.ts` covers all published Pages, Services and Projects
- JSON-LD: `LocalBusiness`/`GeneralContractor` on the home page, `BreadcrumbList` on inner pages, `FAQPage` on `/faqs`
- Every image needs alt text (enforced in Media)

### Performance
- `next/image` with the Media sizes, lazy-loaded galleries, lightbox loaded only on click
- Videos: YouTube facade (lite embed) instead of an iframe on page load
- Target Lighthouse score of 90+ on mobile

---

## Design guidelines

- Mobile first. Most traffic will be from phones.
- Sticky header with a phone call button and WhatsApp on mobile
- Floating WhatsApp button on every page (number from SiteSettings)
- Fonts: one serif for headings, one sans for body. Load with `next/font`.
- Brand colours and logo go into Tailwind theme tokens (`tailwind.config.ts`)

---

## Deployment (Cloudflare)

One-time setup, with `CLOUDFLARE_API_TOKEN` set (token with Workers Scripts, D1, R2 and Workers Routes edit rights):

1. Create the resources and paste the two D1 ids into `wrangler.jsonc`:
   ```bash
   npx wrangler d1 create planit-db
   npx wrangler d1 create planit-next-tags
   npx wrangler r2 bucket create planit-media
   npx wrangler r2 bucket create planit-next-cache
   ```
2. Add secrets to the Worker (`npx wrangler secret put NAME`): `PAYLOAD_SECRET`, `PREVIEW_SECRET`,
   `REVALIDATE_SECRET`, `RESEND_API_KEY`. Plain values (`NEXT_PUBLIC_SERVER_URL`, `LEAD_NOTIFY_EMAIL`,
   `EMAIL_FROM`) are under `vars` in `wrangler.jsonc`.
3. Deploy: `pnpm cf:deploy` (applies migrations, builds against the real D1, deploys).
4. First launch only: `pnpm cf:seed` for placeholder content, or skip it and add real content in `/admin`.
5. Domain: add `planitconstructions.in` to Cloudflare, then add it and `www` as Custom Domains on the
   Worker (Workers → planit-constructions → Settings → Domains), redirecting `www` to the apex.
6. Verify `planitconstructions.in` in Resend (SPF and DKIM records in Cloudflare DNS).
7. Open `/admin`, create the first Admin user, fill in Site Settings, then add content.

Every later release is just `pnpm cf:deploy`. Content edits in `/admin` go live without a deploy.

---

## Build checklist

- [x] Scaffold from the Payload website template, connect the database (Cloudflare D1) and storage (R2)
- [x] Globals: SiteSettings, Header, Footer, HomePage
- [x] Collections: Services, Projects, Testimonials, FAQs, Jobs, Pages, Leads, Media, Users with roles
- [x] Blocks plus `RenderBlocks`
- [x] Layout: Header, Footer, WhatsApp button
- [x] Home page
- [x] Services list and detail pages
- [x] Projects list (with filters) and detail page (with lightbox)
- [x] About, Work Cycle, Careers, FAQs, Contact, Terms, Privacy
- [x] Lead form, server action, Resend email
- [x] Revalidation hooks, drafts and preview
- [x] SEO: metadata, sitemap, robots, JSON-LD
- [x] Seed script with sample content (`pnpm seed`)
- [x] Lighthouse and mobile QA (mobile: performance 92–95, accessibility 94–97, best practices 100, SEO 100)
- [ ] Deploy and connect the domain

---

## Content needed from the client

- [x] Logo (received as a 150 px JPEG; an SVG or large PNG would be sharper), brand colours (black and white, from the logo)
- [ ] Phone numbers, email, office address, Google Maps link, city
- [ ] Final list of services, with a short description of each
- [ ] Project photos, grouped by project, with location, sq ft, year and status
- [ ] Testimonials (text and/or YouTube links)
- [ ] Work process steps
- [ ] Brochure PDF
- [ ] Social media links

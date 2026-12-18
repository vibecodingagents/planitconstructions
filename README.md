# Planit Constructions — planitconstructions.in

Website for **Planit Constructions**, a home construction, architecture and interiors company. Every section of the site can be edited from an admin panel at `/admin`. No code changes are needed to update content.

Reference for structure and section flow: harishmane.com. **Do not copy its text or images.** All copy and photos must be Planit's own.

---

## Tech stack

| Layer | Tool |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| CMS / Admin | Payload CMS 3 (runs inside the Next.js app) |
| Styling | Tailwind CSS |
| Database | Postgres (Neon or Supabase) via `@payloadcms/db-postgres` |
| Media storage | Cloudflare R2 (`@payloadcms/storage-s3`) or Vercel Blob (`@payloadcms/storage-vercel-blob`) |
| Rich text | Lexical (`@payloadcms/richtext-lexical`) |
| Email | Resend (`@payloadcms/email-resend`) |
| SEO | `@payloadcms/plugin-seo` |
| Hosting | Vercel |

---

## Getting started

```bash
# 1. Create the project from the Payload website template
npx create-payload-app@latest planit-constructions -t website --db postgres

cd planit-constructions

# 2. Configure env
cp .env.example .env   # fill in values below

# 3. Run
pnpm install
pnpm dev               # site: http://localhost:3000  admin: http://localhost:3000/admin
```

On first run, open `/admin` and create the first Admin user.

### Environment variables (`.env.example`)

```env
DATABASE_URI=postgres://user:pass@host/db
PAYLOAD_SECRET=change-me-long-random-string
NEXT_PUBLIC_SERVER_URL=http://localhost:3000

# Media storage (pick one)
S3_BUCKET=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
S3_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
S3_REGION=auto
# BLOB_READ_WRITE_TOKEN=

# Email
RESEND_API_KEY=
LEAD_NOTIFY_EMAIL=enquiry@planitconstructions.in
EMAIL_FROM=Planit Constructions <noreply@planitconstructions.in>

# Revalidation
REVALIDATE_SECRET=change-me
```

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

## Deployment

1. Push to GitHub and import the repo into Vercel.
2. Add all env variables in Vercel → Settings → Environment Variables.
3. Add domains `planitconstructions.in` and `www.planitconstructions.in`, redirecting `www` to the apex.
4. DNS at the registrar: `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`
5. Verify `planitconstructions.in` in Resend (SPF and DKIM records).
6. After the first deploy, create the Admin user at `/admin`, fill in SiteSettings, then add content.

---

## Build checklist

- [ ] Scaffold from the Payload website template, connect Postgres and storage
- [ ] Globals: SiteSettings, Header, Footer, HomePage
- [ ] Collections: Services, Projects, Testimonials, FAQs, Jobs, Pages, Leads, Media, Users with roles
- [ ] Blocks plus `RenderBlocks`
- [ ] Layout: Header, Footer, WhatsApp button
- [ ] Home page
- [ ] Services list and detail pages
- [ ] Projects list (with filters) and detail page (with lightbox)
- [ ] About, Work Cycle, Careers, FAQs, Contact, Terms, Privacy
- [ ] Lead form, server action, Resend email
- [ ] Revalidation hooks, drafts and preview
- [ ] SEO: metadata, sitemap, robots, JSON-LD
- [ ] Seed script with sample content (`pnpm seed`)
- [ ] Lighthouse and mobile QA
- [ ] Deploy and connect the domain

---

## Content needed from the client

- [ ] Logo (SVG/PNG), brand colours
- [ ] Phone numbers, email, office address, Google Maps link, city
- [ ] Final list of services, with a short description of each
- [ ] Project photos, grouped by project, with location, sq ft, year and status
- [ ] Testimonials (text and/or YouTube links)
- [ ] Work process steps
- [ ] Brochure PDF
- [ ] Social media links

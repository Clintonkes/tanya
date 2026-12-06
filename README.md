# Tanya M LLC

Marketing site for **Tanya M LLC**, a lawn care company at 6521 Sierra Madre Dr, Fort Worth, Texas 76179. Phone (682) 202-3577, email tanyamllc@proton.me.

Live at **https://tanyallc.org** · Repository: https://github.com/Clintonkes/tanya

Stack: React 18, Vite, React Router, Tailwind CSS, react-helmet-async, lucide-react. Optional FastAPI backend in `backend/` that stores form submissions and sends email.

## Design system

| | |
| --- | --- |
| Identity | North Texas lawn care: mesquite ink, limestone and caliche, with a hot ember accent. Premium and calm. |
| Palette | Ink `#13201A` · Bone `#F4EFE6` · Caliche `#E3D6BD` · Sage `#56635A` · **Ember `#F26A2E`** (the bold accent; always ink text on it) |
| Fonts | Bricolage Grotesque (display) + Instrument Sans (body), Google Fonts |
| Layout / nav / hero / shapes | Editorial split · floating ticket-cut bar with slide-in drawer · diagonal-cut hero · ticket-cut (concave notched corners) |
| Motif | The swath: diagonal mow stripes on the logo, eyebrow labels, dividers, the progress bar, loaders, CTA panels and the page-transition sweep |
| Logo | Notched ember square with a “T” whose crossbar is cut from mow stripes: `src/components/Logo.jsx`, `public/favicon.svg` |

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, service areas, socials, trust signals, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services (cards and `/services/:slug` pages) | `src/data/services.js` |
| Photos, gallery, process, reviews, FAQ, values, pricing, lawn calendar, field notes | `src/data/content.js` |
| Design tokens and component classes (`.ticket`, `.btn`, `.swath`, `.choice`, `.prose-tm`) | `tailwind.config.js`, `src/index.css` |
| Form submission (the single submit function) | `src/lib/submitForm.js` |

## Before launch: placeholders to replace

Everything below is marked with a dashed **Placeholder** chip on the site. The brief left hours, service area and services blank, so sensible defaults were used:

- **Hours** (`site.hours`): Mon–Fri 7–6, Sat 8–1, Sun closed
- **Service area** (`site.serviceArea`): northwest Fort Worth, Eagle Mountain, Saginaw, Lake Worth, Blue Mound, Haslet, Azle, Watauga, Keller, Alliance
- **Trust signals**: insurance, guarantee terms, years in business, star rating (`site.trust`)
- **Reviews**: every testimonial is a placeholder (`testimonials` in `content.js`); replace with verified client reviews only
- **Team names/photos and credentials** on `/about`, including the TDA applicator license for any herbicide work
- **Social links** (`site.socials`) and the map on `/service-areas` and `/contact`
- **Legal pages**: have them reviewed before launch

Photos are verified Pexels images used as representative photography until photos of Tanya M jobs are available. Plan prices are deliberately not published; the pricing page explains how quotes are built.

## Routes

`/`, `/about`, `/services`, `/services/:slug` (6 services), `/pricing`, `/gallery`, `/service-areas`, `/testimonials`, `/faq`, `/blog`, `/blog/:slug` (2 posts), `/quote`, `/contact`, `/privacy`, `/terms`, and a custom 404. `sitemap.xml` and `robots.txt` are generated at build time from `routes` in `src/config/site.js`.

## Forms

Both forms validate in the browser, show a loading state and finish on a success screen. They go through `submitForm()` in `src/lib/submitForm.js`:

- **Quote** (`/quote`): five-step wizard (services → lawn → service specifics → timing → contact) with a progress bar, live summary, per-step validation and a draft saved in localStorage. Posts to `/api/bookings`; answers without a dedicated column go into `notes`.
- **Contact** (`/contact`): short four-field message form plus tap-to-call/text/email. Posts to `/api/contacts`.
- **`VITE_API_URL` not set**: placeholder mode. The function waits about a second and resolves successfully. Nothing is stored or sent.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build && npm run preview   # http://localhost:4173
```

Backend (needed when `.env` sets `VITE_API_URL=http://localhost:8000`):

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
ADMIN_PASSWORD=devpass123 uvicorn main:app --reload   # http://localhost:8000/docs
```

## Deploying

### Frontend (GitHub Pages + tanyallc.org)

1. Repo → Settings → Pages → Source: **GitHub Actions**.
2. Repo → Settings → Secrets and variables → Actions → **Variables**:
   - `VITE_API_URL` = the Render backend URL, e.g. `https://tanya-backend.onrender.com`
   - `CUSTOM_DOMAIN` (optional): overrides the default `tanyallc.org`
3. Push to `main`.

The workflow writes `CNAME` = `tanyallc.org`. Add DNS records at the registrar:
- `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www`: `clintonkes.github.io`

Then Settings → Pages → **Custom domain** → `tanyallc.org`, and tick **Enforce HTTPS** once the certificate is issued. One build also works at `https://clintonkes.github.io/tanya/`: the router base is detected at runtime (`src/lib/paths.js`), assets use relative URLs, and `public/404.html` + the script in `index.html` restore deep links.

### Backend (Render)

Render → New → Blueprint → pick this repo; it creates `tanya-backend` from `render.yaml`. Set `DATABASE_URL` (a database of its own, not shared with any other site), `ADMIN_PASSWORD`, `ADMIN_EMAIL` (defaults to tanyamllc@proton.me), and optionally `RESEND_API_KEY`/`EMAIL_FROM`. `https://clintonkes.github.io`, `https://tanyallc.org` and `https://www.tanyallc.org` are allowed for CORS; add others via `CORS_ORIGINS`.

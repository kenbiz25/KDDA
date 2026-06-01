# KDDA — Kenya Defeat Diabetes Association

A modern, responsive public-facing website for the **Kenya Defeat Diabetes Association (KDDA)**, a patient-led, charitable, not-for-profit NGO registered on 21 June 2012. KDDA's mandate is to make diabetes, hypertension, and obesity a community agenda in Kenya through awareness, support groups, peer education, and advocacy.

---

## Overview

Founded by **Reuben Magoko Carlo** following his Type 2 diabetes diagnosis, KDDA has grown from a small patient voice into a national network of 400+ support groups across 25+ Kenyan counties — collaborating with the Ministry of Health, county governments, the World Diabetes Foundation, and the NCD Alliance Kenya.

**Contact:** +254 743 786 560 | <kenyaddassociation@gmail.com>  
**Facebook:** [Kenya Defeat Diabetes Association KDDA](https://www.facebook.com/groups/KenyaDefeatDiabetesAssociationKDDA)  
**Location:** Nairobi, Kenya  
**Hours:** Monday – Friday, 8 AM – 5 PM

---

## Brand Colors

| Token | Hex | Usage |
| --- | --- | --- |
| Primary Blue | `#2514BC` | Brand primary, nav, headings |
| Accent Green | `#7ce856` | Highlights, icons, accents |
| Action Red | `#b91317` | CTAs, buttons |
| Body Gray | `#606060` | Secondary text |

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + React Router 6 |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS 3.4 |
| UI Components | shadcn/ui (Radix UI primitives) |
| Server State | TanStack React Query |
| Forms | React Hook Form + Zod |
| Animations | Framer Motion |
| Icons | Lucide React |
| Charts | Recharts |
| Maps | React Leaflet |

---

## Project Structure

```text
KDDA/
├── public/               # Static assets (kdda_logo.png, images, sitemap.xml)
├── src/
│   ├── components/
│   │   ├── about/        # Achievements, Directors, StaffTeam, Volunteers
│   │   ├── layout/       # Navbar, Footer, Layout wrapper
│   │   ├── shared/       # PageHero, CTABanner, StatsRow
│   │   └── ui/           # shadcn/ui component library
│   ├── hooks/            # Custom hooks (use-mobile)
│   ├── lib/              # AuthContext, React Query client, app params
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AboutUs.jsx
│   │   ├── Activities.jsx
│   │   ├── ActivityDetail.jsx
│   │   ├── AboutDiabetes.jsx
│   │   ├── Projects.jsx
│   │   ├── Tender.jsx
│   │   ├── Opportunities.jsx
│   │   └── Contact.jsx
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── components.json       # shadcn/ui config
├── tailwind.config.js
├── vite.config.js
└── index.html            # SEO meta, schema.org, preloader
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone <repository-url>
cd KDDA
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

Output in `dist/` — ready for static hosting.

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run typecheck` | Run type validation |

---

## Environment Variables

Create a `.env` file in the root (never commit it):

```env
VITE_API_BASE_URL=https://your-backend-api.example.com
```

All client-side variables must be prefixed with `VITE_`.

---

## Pages

| Route | Description |
| --- | --- |
| `/` | Redirect to Home |
| `/Home` | Hero, services, NEST approach, stats |
| `/AboutUs` | KDDA story, mission, values, team |
| `/Activities` | Programmes and events listing |
| `/Activities/:slug` | Activity detail |
| `/AboutDiabetes` | Diabetes education — types, risks, prevention |
| `/Projects` | WDF14-0863 flagship project and current initiatives |
| `/Tenders` | Procurement notices |
| `/Opportunities` | Jobs, volunteer, and internship openings |
| `/Contact` | Contact form, support group locator |

---

## Key Features

- **KDDA brand palette** — `#2514BC` blue, `#7ce856` green, `#b91317` red, `#606060` gray
- **Responsive, mobile-first** — critical for Kenya's mobile-heavy audience
- **Real-time office hours indicator** on the home page
- **WhatsApp / Facebook integration** — primary community channels
- **Contact form** with React Hook Form + Zod validation
- **Support group locator** — links visitors to the nearest of 400+ groups
- **SEO optimised** — schema.org NGO markup, geo tags, Open Graph, sitemap
- **Accessible** — Radix UI primitives (WCAG-compliant interactions)
- **Smooth animations** — Framer Motion throughout

---

## Deployment

Build the `dist/` folder and deploy to any static host. Configure the host to redirect all 404s to `index.html` for client-side routing.

- **Vercel / Netlify** — connect the repo, set build command `npm run build`, output dir `dist`
- **GitHub Pages** — use a GitHub Actions workflow
- **AWS S3 + CloudFront** — upload `dist/`, set index document to `index.html`

---

## Contributing

1. Fork and create a feature branch: `git checkout -b feat/your-feature`
2. Make changes, ensure lint passes: `npm run lint`
3. Commit: `git commit -m "feat: add ..."`
4. Open a pull request against `main`

---

## License

© 2025 Kenya Defeat Diabetes Association (KDDA). Registered NGO – 21 June 2012. All rights reserved.

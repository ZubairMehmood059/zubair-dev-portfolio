# Zubair.dev — Portfolio & Admin CMS

A modern, dark-mode developer portfolio for **Zubair Mehmood** (Full Stack & AI Engineer), built with **React 19, TypeScript, Vite, and Tailwind CSS 4**. It includes a polished public portfolio, animated UI, and a password-protected local Admin CMS for managing content, theme, SEO, and messages.

**Repository:** https://github.com/ZubairMehmood059/zubair-dev-portfolio.git

## Features

### Public Portfolio
- **Hero section** with animated particle/ambient background, profile card, CTAs, social links, and copyable code snippet.
- **Tech Stack Marquee** after hero with authentic brand icons, logical grouping, seamless infinite scroll, pause-on-hover, and reduced-motion support.
- **About** section with biography, engineering philosophy, core values, and personal details.
- **Skills** with search/category filtering and publish-aware display.
- **Projects** with search, category/tech filters, featured-only toggle, sorting, case-study modal, and live/GitHub links.
- **Education & Certifications** sections with publish-aware content.
- **FAQ** accordion with customized plus/X toggle icons and category filtering.
- **Contact** section with profile card/image, validated form, honeypot, timing guard, math challenge, rate limiting, and direct contact links.
- **Resume modal** with print/download flow.
- **Legal modal**, 404 modal, toast notifications, and responsive tubelight navbar.

### Admin CMS
- **Protected admin access** (password modal, shortcut `Alt+A` / `Ctrl+Shift+A`).
- **Dashboard** overview for visits, CV downloads, project views, and messages.
- **Content editors** for Hero/About, Projects, Skills, Timeline (experience editing + education/cert views), and Media URLs.
- **Messages inbox** with read/unread, search/filter, delete, and mailto reply.
- **Theme controls** with presets and custom primary/accent/radius tokens.
- **SEO settings** including title/description, keywords, OG title/description/image, author, canonical URL, and robots indexing.
- **Security** password change and session controls.
- **Settings** for JSON export/import, preview mode, and reset-to-defaults.
- **Local persistence** via browser `localStorage` / `sessionStorage` (no backend required).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **motion** (animations)
- **lucide-react** (icons)
- **canvas-confetti** (celebration effects)

## Project Structure

```text
.
├── public/
│   └── images/                  # Profile and project images
├── src/
│   ├── components/
│   │   ├── admin/               # Admin CMS screens/layout/login
│   │   ├── ui/                  # Reusable UI (shiny button, particle field)
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── FAQ.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── LegalModal.tsx
│   │   ├── Navbar.tsx
│   │   ├── NotFoundModal.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Projects.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── Skills.tsx
│   │   ├── TechMarquee.tsx
│   │   └── Toast.tsx
│   ├── context/
│   │   └── PortfolioContext.tsx # Central state, persistence, CMS actions
│   ├── data/
│   │   └── initialData.ts       # Default portfolio content
│   ├── hooks/
│   │   └── useModalBehavior.ts  # Escape close + body scroll lock
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites
- **Node.js** 18+ (20+ recommended)
- **npm**

### Install
```bash
npm install
```

### Run development server
```bash
npm run dev
```
App runs at `http://localhost:3000`.

### Build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Type check
```bash
npm run lint
```

## Admin Access

- Open admin via the **Shield/Admin** control in the UI, footer Admin link, or shortcut `Alt+A` / `Ctrl+Shift+A`.
- Default demo passwords supported by the current local auth implementation: `zubair2026` (also accepts legacy/demo values present in code).
- **Important:** Current admin auth is client-side/localStorage-based for demo/CMS convenience. Do not treat it as production-grade security.

## Data & Persistence

- Portfolio content, theme, SEO, messages, and analytics are stored in browser storage.
- Use **Admin > Settings** to export/import JSON backups.
- Reset-to-defaults restores default content; backup before resetting if needed.

## Deployment

This is a static Vite SPA. After `npm run build`, deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages with SPA config, etc.).

## Notes

- `.env*` files are ignored by git (except `.env.example` if present).
- If you add real secrets or backend integrations, use environment variables and server-side protections.

## License

© 2026 Zubair Mehmood. All rights reserved.

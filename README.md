# KAYORA

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-0055FF?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

**Live Deployment:** [https://kayora-alpha.vercel.app](https://kayora-alpha.vercel.app)

KAYORA is a static marketing and interactive project-brief intake website built with React 18, TypeScript, Vite 6, Tailwind CSS 3, and Framer Motion 12. It presents a boutique web-design studio landing experience anchored by an interactive client-side brief configurator (`PersonalizerStudio`) that composes structured inquiry messages for WhatsApp or email handoff.

---

## Key Features

- **Multi-Section Editorial Landing Page:** Preloader, scroll-spy navigation with progress bar, animated canvas ambient background (`AmbientBackground`), hero, experience showcase, service breakdown, founding cohort, process timeline, philosophy banner, social proof, pricing philosophy, FAQ accordion, contact section, and CTA footer.
- **Interactive Brief Configurator (`PersonalizerStudio.tsx`):** Multi-option client-side builder that captures project preferences and generates formatted brief summaries with confetti feedback on submission.
- **Client-Side Inquiry Handoff (`src/utils/whatsapp.ts`):** Builds `wa.me`, `mailto:`, and `tel:` links directly in the browser without requiring a backend server.
- **SPA Deployment Ready:** Configured with `vercel.json` catch-all rewrite rules to `/index.html`.

---

## Technology Stack

| Layer | Technologies (from `package.json`) |
|---|---|
| Core | React 18.3, TypeScript 5.6, Vite 6.0 |
| Styling & Animation | Tailwind CSS 3.4, PostCSS, Autoprefixer, Framer Motion 12.4, `canvas-confetti` |
| Icons | Lucide React 1.16 |
| Hosting Config | Vercel (`vercel.json`) |

*Note: `clsx` and `tailwind-merge` are listed in `package.json` but are not imported anywhere in `src/`.*

---

## System Architecture

```mermaid
flowchart LR
    HTML["index.html"] --> Main["src/main.tsx"]
    Main --> App["src/App.tsx"]
    App --> Sections["15+ Landing Sections + PersonalizerStudio"]
    App --> Data["src/data/ (faqs, process, services)"]
    Sections --> Handoff["src/utils/whatsapp.ts"]
    Handoff --> External["External Links: WhatsApp / mailto / tel"]
```

This is a purely client-side SPA with zero backend services, databases, or API calls (`fetch`/`axios` are not used).

---

## Project Structure

```text
KAYORA/
├── public/assets/
│   ├── kayora-logo.jpg
│   └── kayora-poster.jpg
├── src/
│   ├── components/            # Landing sections, Navbar, Footer, PersonalizerStudio, AmbientBackground
│   ├── data/                  # faqs.ts, process.ts, services.ts, projects.ts (unused)
│   ├── types/index.ts
│   ├── utils/whatsapp.ts      # Inquiry URL builder
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Prerequisites

- **Node.js 18+** and `npm`

---

## Installation and Setup

```bash
git clone https://github.com/tarunkartikeya/KAYORA.git
cd KAYORA
npm install
npm run dev
```

*(Updated clone URL from the outdated `klu-2500030890` handle to `tarunkartikeya`.)*

### Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b && vite build`.

---

## Environment Variables

No environment variables are required. Contact destination constants are currently defined directly in `src/utils/whatsapp.ts` (and duplicated in `src/components/ContactSection.tsx`).

---

## Testing and Validation

- No automated unit, integration, or end-to-end test framework is configured in `package.json`.
- Source-code audit verified clean repository hygiene (0 tracked `node_modules` or `dist/` artifacts).
- Local `npm install` / `npm run build` were **not executed** during this audit to avoid installing dependencies into the working tree.

---

## Limitations and Code Notes

- **No backend form processing:** Inquiry submissions rely on opening the user's WhatsApp client or email handler rather than persisting leads to a database or email API.
- **Unused code and dependencies:** `CustomCursor.tsx`, `ProjectShowcase.tsx`, `ProjectModal.tsx`, and `src/data/projects.ts` are not mounted in `App.tsx`. `clsx` and `tailwind-merge` are unused dependencies.
- **Hardcoded contact details:** `src/components/ContactSection.tsx` duplicates the contact number defined in `src/utils/whatsapp.ts`. Studio contact info is stored in public client source rather than environment variables.
- **No automated tests or CI pipeline.**

---

## Future Improvements

- Remove unused components (`CustomCursor`, `ProjectShowcase`, `ProjectModal`, `projects.ts`) and unused packages (`clsx`, `tailwind-merge`).
- Centralize contact details in `VITE_*` environment variables and remove duplication in `ContactSection.tsx`.
- Add a lightweight serverless endpoint (e.g., Vercel Function + email provider) to persist inquiry submissions.
- Add Vitest or Playwright smoke tests for the brief configurator flow.

---

## Contributors

- **Bhavana Tarun Bala Anjani Kartikeya** (`tarunkartikeya` / `klu-2500030890`) — sole contributor in git history (2 commits).

---

## License

No `LICENSE` file is currently present in this repository. All rights reserved by the author until a license is added.

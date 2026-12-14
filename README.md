# InteractUp — National Digital Youth Ecosystem

> **"Connect. Innovate. Lead. Create Impact."**  
> **"Beyond Connections. Into Possibilities."**

Official redesigned web platform for **InteractUp**, a registered national-level youth NGO empowering students, colleges, founders, and corporate partners across India through 100% free speaking stages, leadership governance, entrepreneurial launchpads, and experiential campus programs.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion / Framer Motion + GSAP**.

---

## Live Features & 7-Route Architecture

| Route | Module | Key Interactive Capabilities |
| :--- | :--- | :--- |
| `/` | **Home & Ecosystem Hub** | Interactive *Live Ecosystem Desk*, WebGL *Particles* & *Aurora* (Light/Dark tuned), `LogoLoop` speaker lineage ticker, `01–08` editorial ecosystem directory, *Ecosystem Atlas* SVG topology graph, *India Network Map*, Opportunity filter/search grid, interactive `AUDIENCE_PATHWAYS` switcher, and `InteractUpLogo` |
| `/opportunities` | **Opportunities Hub & Circle Finder** | Filterable directory across 14+ verified programs (`Fluency`, `Connect Circle`, `Mind Nutrients`, `Startup Launchpad`, `Theatre`, `MBA & Pro`, `Immersion`), program brief modals, saved bookmark state, and 3-step *Circle Finder* matchmaker |
| `/passport` | **Growth Passport & 30s Speaker Lab** | Real-time Web Audio microphone waveform & pace estimator (with timed rehearsal fallback), Bronze 2 → Gold 1 *Certificate Streak Ladder*, and auto-formatted LinkedIn Proof-of-Work generator |
| `/events` | **Events & Live Showcases** | Category explorer (`Leader Talks`, `Debates & JAM 2.0`, `Mock Press`, `Workshops & Meetups`), Bengaluru City Chapter spotlight, and modal detail views |
| `/campus` | **Campus Connect & Delhi Immersion** | Interactive *10 Mind Games* arena filter, modular 2–7+ day New Delhi immersion itinerary, transparent cohort budget calculator (15–120 students), and copyable proposal brief builder |
| `/partners` | **Brand Partnerships & Launchpad** | Partner tracks (`Bain & Company VP`, `Paytm VP`, `Volvo India HR Lead` speaker lineage), *Blueprint Syndicate* check-in guide, and instant pre-filled WhatsApp partnership brief composer |
| `/impact` | **National Impact & Governance** | Verified reach metrics (`5,000+` builders, `45+` chapters, `120+` showcases), Tenure `2026–2027` National Core Committee directory, NGO privileges, and volunteer application flow |

---

## Design System & Global UX

- **Dual Theme (Dark-First + High-Contrast Light Companion):** Midnight Navy (`#080B16` / `#0D1222`), Electric Blue (`#456BFF`), Violet (`#8055FF`), and Cyan (`#32D6E9`) with matching high-contrast Light tokens (`#F4F6FC` / `#FFFFFF`) persisted via `useTheme`.
- **Theme-Adaptive Brand Mark:** Custom vector [InteractUpLogo](src/components/ui/InteractUpLogo.tsx) plus standalone transparent [logo-light.svg](public/logo-light.svg), [logo-dark.svg](public/logo-dark.svg), and adaptive [favicon.svg](public/favicon.svg).
- **Command Palette (`Ctrl+K` / `⌘K`):** Global instant jump navigation across all routes, labs, and verified community portals.
- **Zero Fake Endpoints:** Verified external WhatsApp, Google Forms, and LinkedIn workflows alongside client-side interactive labs and transparent local persistence (`localStorage`).

---

## Quick Start

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run build       # Production typecheck + Vite bundle
npm run preview     # Preview dist/ build locally
```

### Deployment (Vercel SPA)

Includes [vercel.json](vercel.json) with SPA fallback rewrites (`/(.*) -> /index.html`) so direct navigation and browser refreshes across all React Router routes resolve cleanly without 404 errors.

---

## Team Ownership & Branch Model

| Role & Member | Ownership | Branch |
| :--- | :--- | :--- |
| **Kavya** — Product & Frontend Lead | Core architecture, design system, shared UI, theme & logo system, navigation, homepage & Ecosystem Atlas, integration | `kavya` |
| **Neel** — Features & Functionality Lead | Opportunities Hub, Circle Finder matchmaker, Growth Passport & 30s Speaker Booth | `neel` |
| **Yash** — UX, Content & Supporting Pages Lead | Events Explorer, Campus Connect & Immersion, Partnerships, Impact & Committee Directory | `yash` |

All feature development integrates into `main` via Pull Requests (see [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md)).

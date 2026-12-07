# InteractUp — Kinetic Ecosystem Atlas

Redesigned official platform for **InteractUp**, built with **React 19 + TypeScript + Vite + Tailwind CSS v4**.

## Quick Start

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run build       # Production typecheck + Vite bundle
npm run preview     # Preview production build locally
```

---

## Four-Branch GitHub Collaboration Model

This repository uses **exactly four branches**:

| Branch | Purpose | Owner |
| :--- | :--- | :--- |
| `main` | Shared stable production branch (PRs only; no direct commits) | All (reviewed by Kavya) |
| `kavya` | Architecture, design system, shared UI, navigation, homepage & Ecosystem Atlas | Kavya |
| `neel` | Opportunity Hub, Circle Finder, Growth Passport & 30s Speaker Booth | Neel |
| `yash` | Events Explorer, Campus Connect & Immersion, Partnerships & Impact Dashboard | Yash |

**Phase 1 → Phase 2 Sequencing:**
1. Phase 1 foundation is prepared on `kavya` and merged into `main` via Pull Request.
2. Once `main` contains all shared components, TypeScript interfaces, data contracts, and route stubs, Neel and Yash clone/pull `main` and develop exclusively on `neel` and `yash`.

See [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md) for full Git commands, safe `main` synchronization without overwriting local work, file ownership boundaries, and the Pull Request review checklist.

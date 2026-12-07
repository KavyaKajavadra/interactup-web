# InteractUp — Independent GitHub Collaboration & PR Workflow

## 1. Branch Policy (Exactly Four Branches)

This repository operates with **exactly four branches**—do **not** create extra `feat/*` or `dev` branches:

| Branch | Role | Direct Commits Allowed? |
| :--- | :--- | :--- |
| `main` | Shared stable production branch | **No** — Pull Requests only |
| `kavya` | Kavya's personal development branch | Yes (Kavya only) |
| `neel` | Neel's personal development branch | Yes (Neel only) |
| `yash` | Yash's personal development branch | Yes (Yash only) |

> [!IMPORTANT]
> **Prerequisite before Phase 2:** Kavya's Phase 1 Pull Request (`kavya` → `main`) must be reviewed and merged into `main` first so that all shared UI components, TypeScript interfaces, data contracts, and route definitions are present on `main` before Neel and Yash begin work.

---

## 2. File Ownership Boundaries (Conflict Prevention)

### Kavya (`kavya` branch — Shared Core & Homepage)
- `src/styles/tokens.css`, `src/index.css`
- `src/types/index.ts`
- `src/components/ui/*` (`Badge`, `Button`, `Card`, `Input`, `Select`, `Modal`, `SectionHeader`, `StatTile`, `Tabs`)
- `src/components/layout/*` (`AppShell`, `Navbar`, `Footer`, `CommandPalette`, `RouteStub`)
- `src/components/home/*` (`EcosystemAtlas`)
- `src/data/routes.ts`, `src/data/ecosystem.ts`
- `src/hooks/useTheme.ts`, `src/hooks/useCommandPalette.ts`
- `src/pages/HomePage.tsx`, `src/pages/NotFoundPage.tsx`, `src/App.tsx`

### Neel (`neel` branch — `/opportunities` & `/passport`)
- `src/data/initiatives.ts`
- `src/pages/OpportunitiesPage.tsx`
- `src/pages/PassportPage.tsx`
- New components/hooks only inside:
  - `src/components/opportunities/*`
  - `src/components/passport/*`
  - `src/hooks/usePassport.ts`, `src/hooks/useSpeakerBooth.ts`

### Yash (`yash` branch — `/events`, `/campus`, `/partners`, `/impact`)
- `src/data/supporting.ts`
- `src/pages/EventsPage.tsx`
- `src/pages/CampusPage.tsx`
- `src/pages/PartnersPage.tsx`
- `src/pages/ImpactPage.tsx`
- New components only inside:
  - `src/components/events/*`
  - `src/components/campus/*`
  - `src/components/partners/*`
  - `src/components/impact/*`

*(If Neel or Yash needs a change in `src/types/index.ts`, `src/components/ui/*`, or `src/App.tsx`, request it from Kavya so shared contracts stay conflict-free.)*

---

## 3. Exact Git Commands for Each Member

### A. Phase 1 Setup & PR (Kavya — First)

```bash
# Push base main and Phase 1 kavya branch to GitHub (first-time setup)
git remote add origin <GITHUB_REPO_URL>
git push -u origin main
git push -u origin kavya
```

Then open a Pull Request on GitHub: **`kavya` → `main`**, verify checks, and merge into `main`.

---

### B. Cloning & Starting Work (Neel & Yash — After Phase 1 PR Merges to `main`)

Replace `<GITHUB_REPO_URL>` with your repository URL, and `<branch>` with `neel` or `yash`.

#### 1. Clone the repository & install dependencies
```bash
git clone <GITHUB_REPO_URL>
cd interactup-web
npm install
```

#### 2. Switch to your personal branch
- **If `neel` / `yash` does not exist on GitHub yet:**
```bash
git checkout main
git pull origin main
git checkout -b <branch>      # 'neel' or 'yash'
git push -u origin <branch>
```
- **If `neel` / `yash` already exists on GitHub:**
```bash
git fetch origin
git checkout -b <branch> origin/<branch>
```

#### 3. Verify locally before writing code
```bash
npm run typecheck
npm run dev
```

---

### C. Committing & Pushing Your Work (`neel` or `yash`)

Always commit only files inside your assigned ownership paths:

```bash
git status
git add <your-owned-files-or-folders>
npm run typecheck && npm run build
git commit -m "feat(<name>): clear summary of what was implemented"
git push origin <branch>
```

---

### D. Synchronizing `neel` or `yash` With Updated `main` (Without Overwriting Your Work)

Whenever a teammate's Pull Request is merged into `main`, sync your personal branch using **`git merge origin/main`** (never `git reset --hard` and never force-push over shared history):

1. **Ensure your current work is committed first** (or temporarily stashed if mid-edit):
   ```bash
   git status
   # If you have uncommitted edits you want to keep safe before syncing:
   git add <your-files>
   git commit -m "wip(<name>): save progress before syncing main"
   ```
   *(Alternatively, if you prefer not to commit yet: `git stash push -m "wip"`, then `git stash pop` after step 3.)*

2. **Fetch the latest `main` from GitHub:**
   ```bash
   git fetch origin main
   ```

3. **Merge `origin/main` into your personal branch:**
   ```bash
   git checkout <branch>         # 'neel' or 'yash'
   git merge origin/main
   ```
   - Because each member owns separate pages, data files, and component subfolders, `git merge origin/main` applies upstream changes cleanly **without touching your files**.
   - If a rare conflict occurs (e.g., `package-lock.json` or shared data), resolve it in the editor, run `npm run typecheck && npm run build`, then run `git add <resolved-file>` and `git commit`.

4. **Push the synced branch back to GitHub:**
   ```bash
   git push origin <branch>
   ```

---

## 4. Creating Pull Requests & Review/Merge Process

### Opening a Pull Request
1. Sync with `origin/main` (Section 3D) and verify:
   ```bash
   npm run typecheck
   npm run build
   ```
2. Push your branch: `git push origin <branch>`.
3. On GitHub, create a Pull Request:
   - **Base branch:** `main`
   - **Compare branch:** `kavya`, `neel`, or `yash`
4. Fill out `.github/pull_request_template.md`.

### Recommended GitHub Branch Protection & Merge Rules
1. **Protect `main` on GitHub (`Settings → Branches → Branch protection rules`):**
   - Require a Pull Request before merging.
   - Require at least **1 approval** (Kavya reviews integration/design consistency; teammates cross-review UX).
   - Restrict direct pushes to `main`.
2. **PR Review Checklist:**
   - Only files owned by the PR author (or explicitly coordinated changes) are modified.
   - `npm run typecheck` and `npm run build` pass with zero errors.
   - Responsive check completed at `390px` (mobile), `768px` (tablet), and `1440px` (desktop) in both Light and Dark mode.
   - Every form control uses `<Input>` / `<Select>` with explicit `label`, `id`, and `name`.
   - Zero exposed credentials, paid APIs, or non-functional buttons.
3. **Merge Strategy:**
   - Use **Merge Pull Request** (standard merge commit) or **Squash and Merge** into `main`—**do not delete** `kavya`, `neel`, or `yash` after merging.
   - After any PR merges into `main`, announce in team chat so the other two members run `git fetch origin main && git merge origin/main` on their personal branch.

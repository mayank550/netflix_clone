# Copilot instructions — netflix_gpt

Purpose: help AI coding agents get productive quickly in this repository (React + Vite + Tailwind).

- Project overview: single-page React app built with Vite. Entry: `src/main.jsx`. Root component: `src/App.jsx`.
- Build / dev: install deps then use `npm run dev` (Vite). Build with `npm run build`, preview with `npm run preview`.
- Linting: `npm run lint` runs `eslint .` using configuration at `eslint.config.js`.

Key files to read first
- `package.json` — scripts and deps.
- `vite.config.js` — plugins: `@tailwindcss/vite` and `@vitejs/plugin-react`.
- `src/main.jsx` — app bootstrap (uses `StrictMode`).
- `src/App.jsx` — example component and Tailwind usage.
- `src/index.css`, `src/App.css` — Tailwind is imported here via `@import "tailwindcss"`.
- `eslint.config.js` — project lint rules and exceptions.

Discoverable conventions and patterns (do not invent):
- Components are plain functional React components exported as `export default` (see `src/App.jsx`).
- CSS is imported at the top of components or in the global `src/index.css`/`src/App.css` files; Tailwind utility classes are used inline.
- ESLint rule: `no-unused-vars` has `varsIgnorePattern: '^[A-Z_]'`. This means variables starting with an uppercase letter or underscore are ignored by the rule — avoid adding lowercase unused variables.
- Files use the `.jsx` extension for React components even though `@types/*` are installed — continue using `.jsx` unless TypeScript is intentionally introduced.

Architecture notes (what is present / implied)
- No backend or API client is present yet — README lists features (auth, browse, Netflix GPT) but those are currently unimplemented.
- Recommended places to add code (follow existing flat structure):
  - `src/components/` for UI components
  - `src/pages/` for page-level components
  - `src/services/` for API clients and integrations (e.g., GPT/recommendation service)

Developer workflows and commands
- Install: `npm install` or `pnpm install` if you prefer pnpm.
- Dev server: `npm run dev` (hot reload via Vite).
- Production build: `npm run build` then `npm run preview` to serve the build locally.
- Lint: `npm run lint` (ESLint configured in repo root).

Integration points & external deps
- Tailwind integration via `@tailwindcss/vite` in `vite.config.js` and the `@import "tailwindcss"` directive in CSS files.
- React v19 and Vite v7 are used — prefer plugin-compatible patterns (hooks, functional components).

How to modify safely (examples)
- To add a new page: create `src/pages/MyPage.jsx`, import styles at top, and add a route or include in `src/App.jsx`.
- To add a GPT integration: create `src/services/gptClient.js` and wire calls from `src/pages` or `src/components`.

What is NOT in the repo
- No test framework or test scripts present — do not assume tests exist.

If you make changes
- Run `npm run dev` and `npm run lint` locally.
- Keep changes small and focused; prefer adding files under the `src/` folder and update `README.md` if you introduce new top-level features.

Questions for the maintainer
- Do you want a suggested directory scaffold (`components/`, `pages/`, `services/`) added to the repo now?
- Are there preferred APIs or a backend for the "Netflix GPT" features, or should the agent stub a local service under `src/services/`?

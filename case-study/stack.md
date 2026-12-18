# Stack

Versions: `frontend-new` shows the resolved version from `package-lock.json`. The landing page versions are manifest ranges (its lockfile is `pnpm-lock.yaml`, not resolved here). Python versions are what is installed in the local `ml/.venv`, because `ml/requirements.txt` has no pins.

Sub-projects: root (`package.json`), `frontend-new/` (the app), `emote-landing-page/` (marketing site, untracked), `ml/` (Python), `supabase/` (SQL and edge functions).

## Languages and runtimes

| Name | Version | Use |
|---|---|---|
| JavaScript (JSX) | ES2020+ via CRA | App source, `frontend-new/src` |
| TypeScript | 5.6.3 (landing page), Deno edge code | Landing page; `supabase/functions/llm-proxy/*.ts` |
| Python | 3.14.6 (local venv) | ML training and serving, `ml/` |
| SQL (Postgres) | version TODO(owner) | Migrations in `supabase/migrations/` |
| Node.js | 18 in `frontend-new/Dockerfile` and `netlify.toml`; 24.18.0 on the dev machine | Build and dev |
| Deno | Supabase Edge runtime, version not declared | Runs `llm-proxy` |

## Frameworks

| Name | Version | Use |
|---|---|---|
| React / react-dom | 19.1.0 | App UI |
| react-scripts (Create React App) | 5.0.1 | Dev server, build, Jest runner |
| cra-template-pwa | 2.0.0 | PWA template; declared, no import (template only) |
| FastAPI | 0.142.2 | Model inference API, `ml/server.py` |
| Uvicorn | 0.54.0 | ASGI server for FastAPI |
| Express | ^4.21.2 | Static server for the landing page, `emote-landing-page/server/index.ts` |
| Vite | ^7.1.7 | Landing page bundler |
| React (landing) | ^19.2.1 | Landing page UI |

## UI: components, styling, animation, icons

| Name | Version | Use |
|---|---|---|
| @radix-ui/react-alert-dialog | 1.1.23 | Confirm dialogs, `components/ui/alert-dialog.jsx` |
| @radix-ui/react-dialog | 1.1.23 | Modals and sheets |
| @radix-ui/react-label | 2.1.15 | Form labels |
| @radix-ui/react-scroll-area | 1.2.18 | Scroll areas |
| @radix-ui/react-select | 2.3.7 | Selects |
| @radix-ui/react-separator | 1.1.15 | Separators |
| @radix-ui/react-slot | 1.3.3 | `asChild` buttons |
| @radix-ui/react-switch | 1.3.7 | Settings toggles |
| @radix-ui/react-tabs | 1.1.21 | Tabs |
| tailwindcss | 3.4.17 | Styling, `tailwind.config.js` |
| postcss, autoprefixer | 8.5.6, 10.4.21 | CSS pipeline, `postcss.config.js` |
| class-variance-authority | 0.7.1 | Component variants |
| clsx | 2.1.1 | Class joining |
| tailwind-merge | 3.6.0 | Class merging, `lib/utils.js` |
| framer-motion | 13.1.1 | Animation |
| lucide-react | 1.38.0 | Icons |
| react-icons (root) | ^5.5.0 | Root dependency; no import found in `frontend-new/src`; also vendored in git, see redaction-check |

Landing page UI (manifest ranges): shadcn-style Radix set (`@radix-ui/react-accordion`, `alert-dialog`, `aspect-ratio`, `avatar`, `checkbox`, `collapsible`, `context-menu`, `dialog`, `dropdown-menu`, `hover-card`, `label`, `menubar`, `navigation-menu`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `separator`, `slider`, `slot`, `switch`, `tabs`, `toggle`, `toggle-group`, `tooltip`), `cmdk` ^1.1.1, `embla-carousel-react` ^8.6.0, `input-otp` ^1.4.2, `next-themes` ^0.4.6, `react-day-picker` ^9.11.1, `react-resizable-panels` ^3.0.6, `sonner` ^2.0.7, `vaul` ^1.1.2, `lucide-react` ^0.453.0, `class-variance-authority`, `clsx`, `tailwind-merge` ^3.3.1, `tailwindcss` ^4.1.14, `@tailwindcss/vite` ^4.1.3, `tw-animate-css` ^1.4.0. Most are scaffold components; only a few are imported by `client/src` (react, lucide-react, cva, slot, label, dialog, wouter, vaul, sonner, recharts, resizable-panels, react-hook-form, day-picker, next-themes, input-otp, embla, cmdk, tooltip, toggle, toggle-group, tabs).
Declared, no import found in landing source: `framer-motion`, `@hookform/resolvers`, `zod`, `axios`, `nanoid`, `streamdown`, `tailwindcss-animate`, `@tailwindcss/typography` (the last may be used from CSS, TODO(owner) confirm).

## State management and data fetching

| Name | Version | Use |
|---|---|---|
| React state and hooks | 19.1.0 | All state; no store library (`Dashboard.jsx`, `App.js`) |
| @supabase/supabase-js | 2.49.1 | Auth, queries, Realtime, edge function calls, `supabaseClient.js` |
| fetch | browser | Calls the model service, `lib/emotionApi.js` |
| wouter | ^3.3.5 (patched) | Landing page routing; `patches/wouter@3.7.1.patch` |
| react-hook-form | ^7.64.0 | Landing page forms scaffold |

## Backend libraries

| Name | Version | Use |
|---|---|---|
| Pydantic | 2.13.5 | Request validation in `ml/server.py` |
| NumPy | 2.5.3 | Model post-processing |
| SciPy | 1.18.1 | Evaluation metrics |
| scikit-learn | 1.9.1 | Metrics and thresholds |
| Postgres RLS, triggers, plpgsql | n/a | Authorisation and audit, migrations 06 and 07 |
| Edge function validation | custom | `supabase/functions/llm-proxy/core.ts` |
| Jobs, queues, email, payments, file handling | none | Not present (email is sent by Supabase Auth; TODO(owner) confirm SMTP setup) |

## Databases, caches, search, storage

| Name | Use |
|---|---|
| Supabase Postgres | Tables: `profiles`, `journal_entries`, `journal_entry_history`, `cycle_periods`, `goals`, `pattern_feedback`, `sarcasm_feedback` |
| `pgcrypto` extension | `gen_random_uuid()` |
| Supabase Realtime (`supabase_realtime` publication) | Live entry updates |
| Browser localStorage | Reminder settings, sarcasm share preference |
| Caches, search engine, vector store, object storage | None found |

## AI and ML

| Name | Version | Use |
|---|---|---|
| PyTorch | 2.14.1 | Model training and inference |
| Transformers | 5.19.0 | RoBERTa fine-tuning and serving |
| Datasets | 5.1.0 | Loads GoEmotions, iSarcasmEval, tweet_eval irony |
| Accelerate | 1.15.0 | Training |
| RoBERTa (`roberta-large` base, per `metrics.json`) | n/a | Two fine-tuned models: 28-label emotion, binary sarcasm |
| Groq API | model `llama-3.3-70b-versatile` default | Primary LLM in `llm-proxy`, also `ml/crosscheck.py` |
| Google Gemini API | model `gemini-3.6-flash` in code | Fallback LLM; themes, summaries, chat, resources |
| Embeddings, vector search, agents | None found |

## Third-party APIs and integrations

- Groq chat completions (`GROQ_API_KEY`, `GROQ_BASE_URL`, `GROQ_MODEL`).
- Gemini `generateContent` (`GEMINI_API_KEY`, `GEMINI_BASE_URL`, `GEMINI_MODEL`).
- Browser Notification API for reminders (`SettingsModal.jsx`).
- Landing page only: Google Maps type package `@types/google.maps` and `components/Map.tsx` using `VITE_FRONTEND_FORGE_API_KEY` and `VITE_FRONTEND_FORGE_API_URL`; an OAuth portal (`VITE_OAUTH_PORTAL_URL`, `VITE_APP_ID`) in `client/src/const.ts`; `vite-plugin-manus-runtime`. TODO(owner): are any of these live or only scaffold leftovers?

## Messaging and bot platforms

None.

## Auth providers

Supabase Auth, email and password only (`AuthPage.jsx`). No OAuth providers or SSO in the app.

## Infra and cloud

| Item | Evidence |
|---|---|
| Supabase (Postgres, Auth, Realtime, Edge Functions, secrets) | `supabase/`, `frontend-new/src/supabaseClient.js` |
| Static hosting config for Netlify and Vercel | `frontend-new/netlify.toml`, `frontend-new/vercel.json`, `public/_redirects` |
| Docker multi-stage build to `nginx:stable` | `frontend-new/Dockerfile`, `nginx.conf` |
| Model service host | not declared, TODO(owner) |
| Regions, CDN, DNS, Kubernetes | none declared |

`frontend-new/Dockerfile` still declares Firebase build args and `FIREBASE_SETUP.md` exists, but nothing in `src` imports Firebase: declared, unused.

## IaC and deployment tooling

Supabase CLI (`supabase db push`, `supabase functions deploy`, per `supabase/migrations/README.md`). No Terraform, Pulumi or Helm.

## CI/CD

None found (no `.github/`, GitLab or other pipeline files). TODO(owner): where do production deploys run from?

## Observability

`web-vitals` 3.5.2 with `reportWebVitals.js` (declared; TODO(owner) whether it reports anywhere). `console.error` logging only. No error tracking, monitoring or analytics SDK.

## Testing

| Name | Version | Use |
|---|---|---|
| Jest via react-scripts | 5.0.1 | 6 test files in `frontend-new/src` |
| Node test runner | Node 22.18+ | `supabase/functions/llm-proxy/core.test.ts`, `core.http.test.ts` (21 tests) |
| `@testing-library/jest-dom` | not declared | Imported by `src/setupTests.js` but missing from `package.json`, so Jest suites fail to start |
| `ml/evaluate.py`, `ml/crosscheck.py` | n/a | Model evaluation and LLM cross-check |
| Vitest (landing) | ^2.1.4 | Declared, no test files found |
| Playwright MCP | n/a | Used by the developer for browser checks, logs in `.playwright-mcp/` (ignored) |

## Dev tooling

| Name | Version | Use |
|---|---|---|
| npm | lockfiles at root and `frontend-new` | Package manager for app |
| pnpm | 10.4.1 (landing `packageManager`) | Landing page |
| dotenv | 16.6.1 | `frontend-new/scripts/load-env.cjs` env loading |
| d3, d3-scale, d3-shape | 7.9.0, 4.0.2, 3.2.0 | Declared, unused (no import in `src`) |
| jspdf | 4.2.1 | Declared; PDF export (confirm in `SettingsModal.jsx`, TODO(owner)) |
| recharts | 3.1.0 | Charts, Insights and Cycle |
| web-vitals | 3.5.2 | See Observability |
| ESLint config `react-app`, `react-app/jest` | via CRA | Linting |
| esbuild ^0.25.0, tsx ^4.19.1, prettier ^3.6.2, typescript 5.6.3 | landing | Build, format, type check |
| Git hooks, monorepo tooling | none | Not present |
| `scripts/start.cjs`, `build.cjs`, `load-env.cjs` | n/a | Env loading order: root `.env`, `frontend-new/.env`, `frontend-new/.env.local`; maps `SUPABASE_URL` style aliases |

Env var names used in code: `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY`, `REACT_APP_GEMINI_API_KEY` (no longer read by `src`, see `supabase/migrations/README.md`), `REACT_APP_EMOTE_API_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, `GROQ_API_KEY`, `GROQ_BASE_URL`, `GROQ_MODEL`, `GEMINI_BASE_URL`, `GEMINI_MODEL`, `LLM_PROVIDERS`, `LLM_TIMEOUT_MS`, `EMOTE_MODEL_DIR`, `EMOTE_SARCASM_DIR`, `EMOTE_MAX_CONCURRENT`, `EMOTE_ALLOWED_ORIGINS`, `PORT`, `NODE_ENV`, `PUBLIC_URL`, `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY`, `VITE_*` names above.

## Stack at a glance

- A React 19 progressive web app, built with Create React App, Tailwind and Radix components.
- Supabase provides login, a Postgres database with row-level security, and live updates.
- Every journal edit is logged by database triggers into a history table.
- Two fine-tuned RoBERTa models, served by FastAPI, read each entry line by line for emotion and sarcasm.
- Other AI features go through one edge function that tries Groq, then Gemini, with keys kept server-side.
- Pattern detection and the cycle forecast are plain statistics that run in the browser.
- Deploy configs exist for Netlify, Vercel and Docker with Nginx.

# Technical depth

No certifications are claimed. Where controls exist they are listed as "controls that support compliance work".

## Strongest technical talking points

- **Database-enforced privacy.** Row Level Security on every table, plus append-only history written by `SECURITY DEFINER` triggers that users can read but never write.
- **Provider-proof AI.** One edge function relays to Groq then Gemini with timeouts, JSON validation and fallback, keys held server-side, 21 passing tests.
- **Trained models with honest metrics.** Two fine-tuned RoBERTa models (emotion macro-F1 0.51 on GoEmotions test, sarcasm F1 0.64 on first-person iSarcasmEval), a documented limits section, and a confirm-before-correct design built around the measured false-positive rate.
- **Statistics that refuse to guess.** The cycle forecast only appears when nested leave-one-cycle-out cross-validation beats the user's own average; pattern detectors enforce minimum sample sizes.
- **Graceful degradation.** Model service down falls back to the LLM; `llm-proxy` missing falls back to the older proxy; missing `analysis` column does not block saving.

## Engineering and delivery

| Concept | Status | Evidence and how it works here |
|---|---|---|
| Technical ownership | Partial | Clear module layout (`features/*`, `lib/*`, `ml/`, `supabase/`); owner and responsibilities not stated in repo. |
| Key-person risk | Partial | Good docs: `README.md`, `ml/README.md`, `supabase/migrations/README.md`, long explanatory comments in migrations and `lib/cycleModel.js`. But root README is stale (says goals are not persisted, but migration 09 persists them; Firebase leftovers) and much work is uncommitted. |
| Codebase assessment | Partial | Feature-folder structure, shared `components/ui`, small pure `lib` modules. Debt: no TypeScript in app, `CycleView.jsx` 659 lines, `InsightsDashboard.jsx` 550 lines, a blocking `alert()` in `SettingsModal.jsx`, `node_modules` partly tracked by git, stale Firebase files. |
| Architecture review | Present | See `diagrams/architecture.mmd`: thin client, BaaS, edge function, separate model service. |
| Deployment pipeline | Partial | Config for Netlify, Vercel and Docker/Nginx; Supabase CLI deploy commands in docs. No automated pipeline. |
| CI/CD | Not present | See list below. |
| Automated testing | Partial | 6 Jest files (`App.test.js`, `SarcasmCheck.test.js`, `cycleModel.test.js`, `llmProxy.test.js`, `realResponse.test.js`, `sarcasmFlow.test.js`) and 2 Node test files for the edge function. |
| Test coverage (measured) | Partial | Jest cannot start: `src/setupTests.js` imports `@testing-library/jest-dom`, which is not in `package.json` or `node_modules`. Run with `--coverage` reported 0 percent on 6 failed suites (not a real figure). Edge function: `node --test` ran 21 tests, 21 passed (coverage not measured). TODO(owner): install the missing dev dependency and re-run for a real number. |
| DevOps practices | Partial | Idempotent migrations with progress notices; env loader script; Dockerfile with layer caching. No IaC, no pipeline. |

## Reliability and operations

| Concept | Status | Evidence and how it works here |
|---|---|---|
| Monitoring | Not present | |
| Logging | Partial | `console.error` in the client; edge function returns attempt statuses only, never upstream bodies. |
| Alerting | Not present | |
| Observability stack | Partial | `web-vitals` declared, no sink found. |
| Reliability | Present | Fallbacks listed in `overview.md`. |
| Uptime measures | Partial | `GET /health` in `ml/server.py`; provider timeouts and retries across providers in `core.ts`; 90 s model timeout. No uptime monitor. |
| Performance bottlenecks | Partial | Model inference is CPU-bound, so concurrency is capped by a semaphore (`ml/server.py`). Tabs are code-split. Realtime merges single rows instead of refetching (`Dashboard.jsx`). |
| Database bottlenecks | Partial | Composite indexes `(user_id, created_at desc)` on entries and goals, `(user_id, start_date desc)` on cycle periods, history indexes on entry and user. Entries are loaded per user without pagination (TODO(owner): confirm limit in `loadEntries`). |

## Infrastructure

| Concept | Status | Evidence |
|---|---|---|
| Cloud infrastructure | Partial | Supabase managed Postgres, Auth, Realtime, Edge Functions. |
| AWS, Azure, GCP services | Not present | Only the Gemini API from Google. |
| Kubernetes | Not present | |
| Docker orchestration | Partial | Single Dockerfile for the frontend; no compose. |
| Infrastructure-as-code | Partial | SQL migrations and Supabase CLI only. |
| Data residency | Partial | Supabase region not declared in repo. TODO(owner). Journal text is sent to Groq and Gemini for summaries, chat and themes (`README.md` privacy note); cycle data is not. |

## Security and access

| Concept | Status | Evidence and how it works here |
|---|---|---|
| Authentication | Present | Supabase Auth email and password, password reset flow (`App.js` handles `PASSWORD_RECOVERY`). |
| Permissions | Present | RLS owner-only policies on all tables (migrations 07, 09, pattern feedback, sarcasm check). |
| RBAC | Not present | Single role (the owning user). |
| SSO | Not present | |
| Multi-tenancy | Partial | Per-user row isolation, no organisation or team concept. |
| Audit logs | Partial | `journal_entry_history` for entries only. |
| Security and compliance controls | Partial | Controls that support compliance work: RLS, append-only history, edge function requires a signed-in JWT by default, API keys only in function secrets, Gemini key sent in a header not a URL, prompt size cap, field allow-list, opt-in flag `share_for_training` (default false) for any reuse of sarcasm answers, ON DELETE CASCADE from auth users. Gaps: CORS `*` on the edge function, no rate limiting on the app side, no documented retention policy. |
| Enterprise readiness | Not present | |

## Architecture

| Concept | Status | Evidence |
|---|---|---|
| Monolith vs microservices | Partial | Single-page frontend plus three small services (Supabase, edge function, model service). |
| API architecture | Partial | PostgREST via the Supabase client, one REST-style `POST /analyze`, one RPC-style edge function. No GraphQL, no webhooks. |
| Event-driven | Partial | Realtime `postgres_changes` subscription feeds the UI; DB triggers react to writes. |
| Message queues | Not present | The model service uses an in-process semaphore, not a queue. |
| CQRS | Not present | |
| Service mesh | Not present | |
| Distributed systems | Partial | Browser, Supabase, edge function and model service coordinate over HTTP with fallbacks. |
| Eventual consistency | Partial | Entry is inserted first and analysis arrives in a later UPDATE event (`flow-save-entry.mmd`). |
| Horizontal partitioning, sharding | Not present | |
| Migrations | Present | 12 ordered, idempotent SQL files in `supabase/migrations/`, one adds `REPLICA IDENTITY FULL` to fix a Realtime bug. |
| Strangler fig | Partial | `llm-proxy` replaces `gemini-proxy` while the client falls back to the old one on 404 (`lib/gemini.js`); the trained model replaces the LLM prompt for analysis with the LLM as fallback. |

## Forward look (recommendations, not commitments)

Technical roadmap, based on the code:
- Fix the test setup (add `@testing-library/jest-dom`), add a coverage threshold, and add component tests for `JournalView` and `Dashboard`.
- Add a CI pipeline that runs Jest, the edge function tests and a build, and runs `supabase db push` on a staging project.
- Retrain the sarcasm model on opted-in journal-style answers from `sarcasm_feedback` where `share_for_training` is true.
- Paginate or window the entries query.
- Add error tracking and an uptime check on `/health`.

Architecture roadmap:
- Host the model service behind a managed container platform with a pinned `requirements.txt` and a model artifact store.
- Narrow edge function CORS to the app origin and add per-user rate limits.
- Move cycle and pattern logic to TypeScript for safer refactors.
- If team features are wanted, add an organisation table and role-based policies.

## Not present

Monitoring, alerting, RBAC, SSO, enterprise readiness, message queues, CQRS, service mesh, sharding, horizontal partitioning, Kubernetes, AWS, Azure, CI/CD pipeline, IaC beyond SQL, GraphQL, webhooks.

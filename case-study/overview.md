# Overview

## Project type and platforms

Detected type: **web app (PWA) with a backend-as-a-service, an AI/ML inference service, and a separate marketing site**. A mix of web app, API/backend service and AI system.

Evidence:
- `frontend-new/package.json`: `react`, `react-scripts` 5.0.1, `cra-template-pwa`; `frontend-new/src/service-worker.js` (Workbox) and `frontend-new/public/manifest.json` (`display: standalone`).
- `supabase/migrations/`, `supabase/functions/llm-proxy/`: Postgres schema plus a Deno edge function.
- `ml/server.py`, `ml/train.py`, `ml/train_sarcasm.py`: FastAPI inference service and fine-tuning scripts.
- `emote-landing-page/package.json`: a separate Vite + Express static marketing site (untracked in git).

Platforms: modern desktop and mobile browsers (installable PWA). No native app.

## One line

A private journaling web app where people write entries and get automatic mood, emotion and theme analysis, a "did you mean that sarcastically?" check, longitudinal pattern insights and an optional cycle-aware mood forecast.

## The problem

What the code and docs show: journaling apps either store text without helping the writer see patterns, or send everything to a chatbot. The repo's own docs frame this as "a private space to articulate thoughts and feelings, track moods and themes, set personal goals, and gain insights into emotional patterns" (`README.md`).

- TODO(owner): Who were the target users and what was the business context? Was this a client product, an internal product, or a research prototype?
- TODO(owner): Which user research or complaint led to the sarcasm check and the cycle model?

## The solution

As a user experiences it:
1. Sign up with email and password, complete a short profile.
2. Write an entry. On save it is analysed for mood, emotions, a -10 to +10 sentiment score and themes.
3. If a line looks sarcastic, the app asks "did you mean that sarcastically?" before changing how the line is scored.
4. Entries, Timeline, Insights, Goals, Chat and Resources tabs show the history, charts, repeated patterns, habit tracking, Q and A over the last 30 days of entries, and guided topics.
5. Users who set their profile sex to female also get a Cycle tab: a period calendar plus a personal mood forecast.

Technically: a React single-page app talks directly to Supabase (Auth, Postgres with Row Level Security, Realtime). AI calls never carry keys in the browser: they go through a Supabase Edge Function that tries Groq and falls back to Gemini. Entry analysis is done per line by two fine-tuned RoBERTa models served by FastAPI, with the LLM as fallback. Pattern detection and the cycle model are plain statistics running in the browser.

## Core features and where they live

| Feature | Files |
|---|---|
| Email auth, password reset | `frontend-new/src/features/auth/components/AuthPage.jsx`, `ResetPasswordPage.jsx`, `frontend-new/src/App.js` |
| Journal write and save | `features/journal/components/JournalView.jsx`, `lib/entryAnalysis.js`, `lib/entryUpdate.js` |
| Per-line emotion and sarcasm model | `ml/server.py`, `ml/predict.py`, `ml/emotion_config.py`, `lib/emotionApi.js` |
| Sarcasm confirm flow and feedback | `features/journal/components/SarcasmCheck.jsx`, `lib/sarcasmFeedback.js`, `lib/sarcasmKeys.js`, migration `20261007000001_sarcasm_check.sql` |
| Entry edit and version history | `EditEntryModal.jsx`, `EntryHistoryModal.jsx`, DB triggers in `20260829000006_functions_and_triggers.sql` |
| Live list updates | Realtime channel in `features/dashboard/Dashboard.jsx` (lines 190-224), `20260829000008_realtime_publication.sql` |
| Insights charts | `features/insights/components/InsightsDashboard.jsx` (Recharts) |
| Pattern detectors with thumbs up/down | `lib/patternAnalysis.js`, `PatternInsights.jsx`, `lib/patternFeedback.js`, `20260902000001_pattern_feedback_table.sql` |
| Cycle calendar and forecast | `features/cycle/components/CycleView.jsx`, `CycleForecastCard.jsx`, `lib/cycleModel.js`, `lib/cyclePattern.js` |
| Goals with daily completions | `features/goals/components/GoalsView.jsx`, `20260829000009_goals_table.sql` |
| Chat over recent entries | `features/chat/components/ChatView.jsx` (30-day window), `lib/gemini.js` |
| Resources | `features/resources/components/` |
| Streaks | `lib/streaks.js`, `components/shared/StreakBadge.jsx` |
| Export and reminders | `features/profile/components/SettingsModal.jsx` (JSON, TXT, CSV per README; reminders use the Notification API and localStorage) |
| LLM relay with fallback | `supabase/functions/llm-proxy/index.ts`, `core.ts` |

## Key user journeys

1. **Write and analyse an entry.** Sign in, Journal tab (`Dashboard.jsx` tab id `journal`), type text, pick mood or activities, Save. Entry appears via Realtime, analysis fills in, a sarcasm question dialog opens for flagged lines (`SarcasmCheck.jsx`, up to 3 shown).
2. **Review history and edit.** Entries tab, open an entry card menu, Edit, then History to see prior versions from `journal_entry_history`.
3. **See patterns.** Insights tab, choose week, month or year, open the Patterns cards and press thumbs up or down (stored in `pattern_feedback`).
4. **Cycle forecast.** Profile with sex set to female, Cycle tab, mark period start and end on the calendar, add symptoms, read the forecast card (`CycleForecastCard.jsx`). Needs at least 3 cycles and 20 journaled days or it says no reliable pattern.

The app has no URL router; navigation is state (`activeTab` in `Dashboard.jsx`, `page` in `App.js`).

## Key technical decisions

1. **Per-user data isolation in the database, not the app.** Every table has RLS policies on `auth.uid() = user_id` (`20260829000007_row_level_security.sql` and later migrations). Alternative: a custom API with authorisation checks. Fit: the browser can call Postgres directly and still only see its own rows.
2. **Audit trail by database trigger.** `SECURITY DEFINER` triggers write create, update and delete snapshots to `journal_entry_history`, which users can read but not write (migrations 04, 06, 07). Alternative: write history from the client. Fit: history cannot be skipped or forged by a client.
3. **Two LLM providers behind one proxy with a Gemini-shaped contract.** `llm-proxy/core.ts` tries `LLM_PROVIDERS` in order and falls back on rate limit, 5xx, timeout, empty reply or invalid JSON, and keeps keys server-side. Alternative: call one provider from the browser. Fit: a provider outage or free-tier rate limit does not break the app, and the frontend did not need to change.
4. **A trained model instead of an LLM prompt for entry analysis, with confirm-before-correct sarcasm.** `ml/README.md` documents measured sarcasm false positives, so a flagged positive line is only flipped after the user confirms (`needsReview`, `sarcasm_confirmed`). Alternative: one LLM prompt. Fit: per-line offsets, explainability and measurable metrics.
5. **Statistics in the browser for patterns and cycle forecast.** `lib/cycleModel.js` uses ridge regression with nested leave-one-cycle-out cross-validation and only claims a pattern if it beats the user's own average by 5 percent; `lib/patternAnalysis.js` sets minimum sample sizes. Alternative: ask an LLM to "notice patterns". Fit: deterministic, free, testable, and cycle data never leaves the device (`README.md` privacy note).

## Hardest parts

Git churn is flat in the 32 commits (no file changed in more than 3 commits in the log window), so this list is by size and by how much explanatory comment the code carries:
- **Sarcasm flow end to end.** `lib/sarcasmFlow.test.js` (266 lines) is the largest test; answers are keyed by normalised line text so they survive edits (`lib/sarcasmKeys.js`), and the model service accepts either line indices or texts.
- **Cycle model.** `lib/cycleModel.js` (294 lines) plus `CycleView.jsx` (659 lines, the largest component). Commits `02fc169` and `7a1e354` fix timezone and ring-style bugs in the Cycle views.
- **Realtime delete sync.** Migration `20260920000001` explains a bug where DELETE events were dropped because RLS could not be evaluated without the full old row; fix is `REPLICA IDENTITY FULL`.
- **Model training and evaluation.** `ml/train.py`, `train_sarcasm.py`, `evaluate.py`, `crosscheck.py`.

## Edge cases and failure handling that exist

- LLM proxy: provider fallback, per-provider timeout (default 25 s), prompt cap 60,000 characters (413), unknown fields dropped, errors return statuses only (`core.ts`; 21 passing tests).
- Frontend falls back from `llm-proxy` to the older `gemini-proxy` on a 404 (`lib/gemini.js`).
- Entry analysis falls back from the model service to Gemini if the service is unreachable (`lib/entryAnalysis.js`); model call times out at 90 s (`lib/emotionApi.js`).
- Saving still works if the `analysis` column migration has not been applied (`lib/entryUpdate.js` retries without it).
- Model service: bounded concurrency (`EMOTE_MAX_CONCURRENT`, default 2), input cut at 20,000 characters, 400 on empty text, `/health` endpoint, CORS allow-list (`ml/server.py`).
- Pattern and cycle detectors return nothing rather than guess on thin data.
- Supabase URL and key are validated at startup with a readable config error (`supabaseClient.js`).
- Migrations are idempotent and print start and finish notices.
- Code-split tabs with `React.lazy` and a loading card (`Dashboard.jsx`).
- Retries, error boundaries and rate limiting on the app's own endpoints: none found.

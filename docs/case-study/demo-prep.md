# Demo prep

## Run it locally

Prerequisites: Node.js (18 or newer; 18 is what the Docker and Netlify configs use), a Supabase project, optionally Python for the model service. Do not use a real person's account.

```sh
# 1. Database: run the 12 files in supabase/migrations/ in order (SQL editor), or
supabase link --project-ref <your-project-ref>
supabase db push

# 2. AI relay (keys live in Supabase secrets, not in the repo)
supabase secrets set GROQ_API_KEY=<value> GEMINI_API_KEY=<value>
supabase functions deploy llm-proxy

# 3. Frontend
cd frontend-new
npm install
npm start          # or `npm start` from the repo root; serves http://localhost:3000

# 4. Optional model service (needs trained model folders ml/model and ml/sarcasm_model)
cd ml
pip install -r requirements.txt
uvicorn server:app --port 8000
```

Env var names (set in `frontend-new/.env.local`, values from your own project): `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY`, `REACT_APP_EMOTE_API_URL` (optional; unset means the LLM analyses entries). Model service: `EMOTE_MODEL_DIR`, `EMOTE_SARCASM_DIR`, `EMOTE_MAX_CONCURRENT`, `EMOTE_ALLOWED_ORIGINS`. Edge function secrets: `GROQ_API_KEY`, `GEMINI_API_KEY`, optional `LLM_PROVIDERS`, `GROQ_MODEL`, `GEMINI_MODEL`, `LLM_TIMEOUT_MS`.

Apply `20261007000001_sarcasm_check.sql` or the sarcasm dialog has nowhere to store answers (saving still works).

Caveats found while preparing this kit:
- `npm test` currently fails to start (missing `@testing-library/jest-dom`); do not run it on camera.
- Model weights (`ml/model/`, `ml/sarcasm_model/`) are git-ignored. On a fresh clone the model service cannot start until they are retrained (`ml/colab_train.ipynb`) or copied across. Without it, set no `REACT_APP_EMOTE_API_URL` and the app uses the LLM path, but then there are no sarcasm questions.
- Model names in the edge function (`gemini-3.6-flash`, `llama-3.3-70b-versatile`) may be retired by the providers; `README.md` says to check the current list if a provider fails. TODO(owner): confirm both still respond before recording.

## Integrations to stub or disable before recording

- **Groq and Gemini:** real calls send entry text to third parties. Use only the sample text below. For a safe offline recording, run with `LLM_PROVIDERS` set to one provider you have a key for, or record the model-service path only.
- **Email:** Supabase Auth sends confirmation and reset emails. Turn off email confirmation in the Supabase dashboard for the demo project, and skip the password-reset journey.
- **Browser notifications:** do not grant the reminder permission on camera.
- **Analytics, payments, SMS, webhooks:** none exist.
- **Landing page:** its Maps, OAuth and Forge env names are scaffold leftovers; do not run it for the demo unless TODO(owner) confirms they are live.

## Seed data per journey

No seed scripts exist in the repo (`ml/crosscheck_samples.txt` has 23 made-up entries for the model, not database rows). Proposed seed, to run in the SQL editor against a throwaway demo project after creating one demo user through the app. Replace `<demo_user_id>` with that user's id.

Demo user: display name "Demo User", email on a domain you control or `demo@example.com`, profile sex set to female (needed for the Cycle journey), age 29.

Journey A, entry to type live:
> Spent all day on the quarterly report. Great, my manager loved it so much she rewrote everything. I was nervous walking into the meeting but it went fine. Honestly I am tired and a little proud of myself.

Expect line 2 to be flagged for the sarcasm question. TODO(owner): run it once and confirm, because model output varies.

Journey B, 30 days of history (`journal_entries`, columns `user_id, content, mood, sentiment_score, emotions, themes, activities, created_at`): about 24 rows, one per day with two skipped days, moods weighted 9 happy, 6 neutral, 5 anxious, 3 sad, 1 angry; sentiment scores between -6 and +7; themes repeating "Work Stress" 7 times and "Family" 5 times; activity "exercise" on days with higher scores; more low scores on Mondays so the weekday pattern fires. Set `created_at` to `now() - interval '<n> days'`.

Journey C, cycle (`cycle_periods`): four periods starting 28, 56, 84 and 112 days ago (cycle lengths 27 to 29 days), 5 days each, symptoms such as `{cramps,fatigue}`. The forecast needs at least 3 cycles with entries and 20 journaled days; make sure the Journey B entries span all four cycles (so use 112 days of history, not 30, for this journey) and score the 3 days before each period start about 3 points lower.

## If part of this cannot run

Not found to be broken, but unverified: live Supabase project, provider keys and the model weights. If any are gone, what can still be shown:
- The diagrams in `diagrams/`.
- `ml/model/eval_report.json` and `ml/sarcasm_model/metrics.json` (if the folders still exist locally) as numbers on a slide.
- The 21 passing edge function tests: `node --test supabase/functions/llm-proxy/core.test.ts supabase/functions/llm-proxy/core.http.test.ts`.
- A recreated mock of the dashboard with the sample data above, labelled "Illustrative recreation" on screen.

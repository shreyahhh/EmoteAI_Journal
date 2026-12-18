# Redaction check

Method: name-only searches across git-tracked files and the untracked folders (`ml/`, `emote-landing-page/`, `supabase/`, `.claude/`) for hosted-project URLs, email addresses, API key shapes and JWT prefixes. No secret values are reproduced here. I did not open any `.env*` file. Images were listed by name, not inspected.

The product's own name appears throughout the repo. Per the brief it must be replaced by "the app" on screen and in all text.

## Needs action before recording

| Finding | Path | Action |
|---|---|---|
| A hosted backend project URL is inside a saved command permission | `.claude/settings.json` (untracked) | Never open on screen. Do not commit; add `.claude/` to `.gitignore`. |
| Internal database pooler address and project reference | `supabase/.temp/pooler-url`, `project-ref`, `linked-project.json` (untracked) | Keep out of screen shares and out of git; add `supabase/.temp/` to `.gitignore`. |
| Project name in browser tab, terminal path and window titles | Folder is named after the product; `package.json` name `emote-ai-journal` | Record from a renamed folder; hide the path bar. |
| Product name in UI strings | `frontend-new/public/index.html`, `manifest.json` (`short_name`, `name`), `components/shared/Logo.jsx`, `LoadingScreen.jsx`, `EmptyState.jsx`, `features/chat/components/ChatView.jsx` (greeting names the assistant), `LandingPage.jsx`, `AuthPage.jsx` | Use a neutral build for recording, or crop and blur. The chat greeting appears on screen in Journey tabs. |
| Product name in logos and icons | `frontend-new/public/logo192.png`, `logo512.png`, `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`, `frontend-new/src/assets/logo.png`, `frontend-new/resources/logo.png` | Replace with a neutral mark for recording. TODO(owner): are these the owner's own assets? |
| Product name in docs shown on screen | `README.md`, `ml/README.md`, `supabase/migrations/README.md` (title), `ml/server.py` (API title in `/docs`) | Do not show these files or the FastAPI `/docs` page. |
| Product name in identifiers visible in devtools or network tab | localStorage key `emote.sarcasm.shareForTraining`, CSS classes `emote-*`, env var names `REACT_APP_EMOTE_API_URL`, `EMOTE_*`, folder `emote-landing-page/` | Keep devtools closed. Env var names are fine to show if the brief allows them; otherwise rename in a copy. |
| Individual names in a cited paper | `ml/README.md` ("Design basis") | Do not show that section; the brief says credit the team only. |
| Developer browser logs | `.playwright-mcp/` (git-ignored) | Not read. May contain page URLs and tokens. Do not show; delete before sharing the folder. |

## Review before sharing the repo or assets

| Finding | Path | Action |
|---|---|---|
| Dependencies committed to git: 171 files under `node_modules/` (react, react-icons) | repo root `node_modules/` tracked files | Remove from the index (`git rm -r --cached node_modules`) and ignore. Licences are MIT but it is hygiene noise in a showcase. |
| Image with a scraped-style filename `login-bg.jpg!w700wp` | `frontend-new/public/` | Looks like a downloaded stock or CDN image. TODO(owner): confirm licence or replace; avoid showing the login page until confirmed. |
| Stale Firebase config names | `frontend-new/Dockerfile`, `frontend-new/FIREBASE_SETUP.md` | Env var names only, no values seen. Remove if unused. |
| Landing page third-party scaffold | `emote-landing-page/` (`vite-plugin-manus-runtime`, `public/__manus__`, Maps and OAuth env names, `ideas.md`, `todo.md`) | Third-party tool branding and internal notes. Do not show; TODO(owner) confirm licence for generated assets. |
| Model weights and archive | `ml/model/`, `ml/sarcasm_model/`, `ml/ml.zip` (git-ignored) | Own training output derived from public datasets (GoEmotions, iSarcasmEval, tweet_eval, Reddit). Cite datasets if shown; do not publish weights without checking dataset licences. TODO(owner). |
| Training and sample text | `ml/crosscheck_samples.txt` (23 made-up entries), `frontend-new/src/lib/__fixtures__/analyze-response.json` | Fixture text reads as synthetic. No real names or emails seen. Skim once before showing. |
| Email-pattern matches | `README.md`, `supabase/migrations/README.md`, `frontend-new/src/supabaseClient.js` | Matches were the hosted-URL pattern in placeholder text and URL validation logic, not real project URLs. Confirm by eye. |

## Not found

No API keys, JWTs or passwords matched the key and token patterns in tracked files or in the untracked source folders searched. Test account details, if any, are not in the repo; keep them out of the recording too.

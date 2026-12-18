# Lumen

Write one honest line about how you feel. An AI reads it and turns it into a
glowing star — colored and sized by the feeling — that joins your own night
sky. A calendar tracks your cycle and symptoms alongside it, and an insights
page has Lumen read back across your entries for patterns.

No sign-up, no setup screen: open it and write. Built as a small, sharp MVP
of Emote for the Embarko Student Challenge.

## Pages

- **/** — landing page.
- **/today** — the daily composer, your reflection, a preview of your sky.
- **/journal** — full entry history, as a list or the full star-sky view.
- **/cycle** — month calendar: log period start/end, flow, and symptoms.
- **/insights** — mood charts + an "analyze my patterns" AI pass.

## Why this exists

Emote (the parent project) is a full journaling app — auth, a Postgres
schema, history triggers, mood charts, a cycle tracker, a galaxy view. Great
for a real product, too much for a 60-second demo video. Lumen keeps the
idea that's genuinely original — *your feelings become light in a sky you
grow over time, and Lumen notices how it moves with your cycle* — in a much
smaller build: no database, no login screen, no server-side storage at all.

## Stack

- **Next.js 16** (App Router).
- **Gemini API**, called from two stateless route handlers
  (`/api/analyze-entry`, `/api/analyze-patterns`) — the key never reaches
  the browser, and neither route stores anything server-side.
- **Browser localStorage** (`lib/localStore.js`) holds everything: entries,
  periods, symptom logs, cached insights. No account, no database to
  provision — the tradeoff is that the data lives only in this one browser.
- Tailwind, styled to match Emote's own design system (`rounded-none`,
  the `text-emote-*` type scale, uppercase-tracked labels) rather than
  inventing a new look.

## Running locally

```sh
npm install
cp .env.example .env.local   # then paste a Gemini key into it
npm run dev
```

Open http://localhost:3000. Without a key set, entries still work — mood is
guessed from a small keyword list instead of Gemini, so the app never breaks
in front of a judge; it just gets smarter once the key is in.

## Deploying on Embarko

From this folder, paste Embarko's deployment prompt into Claude Code,
Cursor, Codex, or Gemini CLI. Embarko detects the Next.js app, builds it, and
hands back a live `*.embarko.app` URL. Add `GEMINI_API_KEY` as an environment
variable on the deployed app (and `GEMINI_MODEL` if you want a non-default
model) so analysis uses Gemini instead of the keyword fallback. Claim the
deployment within 24 hours or it's torn down automatically. No database or
persistent volume is needed — storage is entirely client-side.

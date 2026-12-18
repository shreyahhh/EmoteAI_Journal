# Open questions

## Problem context
- [ ] Who were the target users, and what was the business context (client product, internal, research prototype)? (`overview.md`)
- [ ] Which user research or complaint led to the sarcasm check and the cycle model? (`overview.md`)
- [ ] Confirm the intended audience for the video script. (`video-script.md`)

## Outcomes and numbers
- [ ] Usage numbers, user counts, time saved, or any result to show on the Results slide. (`video-script.md`)
- [ ] Call to action: which link or contact to show at the close. (`video-script.md`)

## Things the code could not confirm
- [ ] Postgres version and Supabase region (data residency). (`stack.md`, `technical-depth.md`)
- [ ] Where is the model service hosted, and where do production deploys run from, given there is no CI/CD? (`stack.md`)
- [ ] Is SMTP configured for Auth emails, or does the project use the Supabase default? (`stack.md`)
- [ ] Does `reportWebVitals.js` send anywhere? (`stack.md`)
- [ ] Is PDF export (jspdf) wired in `SettingsModal.jsx`? (`stack.md`)
- [ ] Are the landing page's Maps, OAuth and Forge settings live or scaffold leftovers, and is `@tailwindcss/typography` used from CSS? (`stack.md`, `demo-prep.md`)
- [ ] Does `loadEntries` limit or paginate the entries query? (`technical-depth.md`)
- [ ] Install `@testing-library/jest-dom` and re-run Jest with coverage to get a real number. (`technical-depth.md`)
- [ ] Run the sample entry once and confirm the sarcasm question fires on the expected line. (`demo-prep.md`)
- [ ] Confirm `gemini-3.6-flash` and `llama-3.3-70b-versatile` still respond. (`demo-prep.md`)
- [ ] Licence of `frontend-new/public/login-bg.jpg!w700wp`, the logo assets, and the model weights' dataset terms. (`redaction-check.md`)
- [ ] Whether a client exists at all and whether the product name must be hidden in every asset, or only in the write-up. (`redaction-check.md`)

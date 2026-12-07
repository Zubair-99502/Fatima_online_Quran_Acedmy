# Chatbot QA — Source and layout checks

- Source: `Fatima-Academy-Pricing-Reference-Fixed-30Nov2026.zip` (preserved pages and admin foundation).
- Added real Next.js App Router API route files, Mongoose models, signed session cookies, lead storage, OpenAI Responses API integration, and admin chat view.
- Production build and MongoDB/API end-to-end tests **cannot be confirmed in this environment** because the npm registry installation did not complete. They must be performed after `npm install` in a network-connected environment with real configuration.
- No live Vercel deployment has been executed in this workspace.
- See `CHATBOT-SETUP.md` for acceptance tests and Vercel configuration.

## Tests performed in this workspace
- **JavaScript/JSX:** 71 files parsed with TypeScript parser; zero syntax errors.
- **Relative imports:** all local imports in `app/`, `components/`, `lib/`, `models/` resolved.
- **CSS:** existing and new CSS passed `tinycss2` syntax parsing.
- **Knowledge tests:** course, fee, timing and unknown query classification tested in English and Roman Urdu.
- **Cookie security:** signed session validity, tampered-cookie rejection, expiry and input cleaning tested with isolated Node mocks.
- **UI mock-up:** static CSS/layout smoke test at 1440×900 and 390×844, without horizontal overflow; not a live Next.js screenshot.
- **Limitation:** full `npm install` timed out (registry/network in runtime), so Next.js production compilation, live AI calls and MongoDB E2E tests were not performed.


8 December update: Syntax + CSS tests pass; chat API route offline/online mock tests pass; desktop 1400×900, mobile 390×740, and narrow 320×520 static layout visual smoke tests pass. Full Next.js build unavailable because npm registry DNS resolution failed; real MongoDB/OpenAI/lead end-to-end checks require deployment credentials.

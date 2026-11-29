# Fatima Online Quran Academy — 29 November 2026 QA Report

## Verification completed
- Screenshot-oriented public page rebuild checked against supplied reference captures and reference-video frames.
- JSX/JavaScript transpilation parse: **66 files passed** (including pages and backend routes), no syntax diagnostics.
- CSS PostCSS parser: **3 files passed**.
- Relative imports checked: no missing local JS modules.
- Local image URLs checked: all referenced paths found in `public/`.
- `package.json` is at project ZIP root. `.gitignore` excludes `.env.local`, `.next`, `node_modules`, and `.vercel`.
- Teachers' filters, course filtering tags and country/currency selection have state/callback implementations in the React components; app-level behavior still needs interactive browser QA.

## Not yet verified
- Next.js production build: npm registry unavailable in the current runtime (`EAI_AGAIN`), so a real `npm run build` could not be run here.
- Full interactive website on desktop and phone, browser accessibility, live MongoDB, protected admin APIs, payment processor, forms, and actual Vercel deployment have not been tested.
- Screenshot exact/pixel-perfect parity is **not claimed**; no original Quraanic site assets, reviews, qualifications, or pricing were copied.
- The reference video was reviewed visually through sampled frames; full speech-to-text analysis was not performed.

## Before publishing
1. In the extracted folder, run `npm install`, `npm run build`, and `npm run dev`.
2. Verify all links and teacher/course filters, country/currency dropdown and FAQs.
3. Verify MongoDB connections and admin CRUD, form submission and authentication with rotated credentials.
4. Ensure Stripe payment keys and configured webhooks are valid before accepting payments.
5. Push source to GitHub; Vercel will build the new commit, with the correct environment variables on the project.

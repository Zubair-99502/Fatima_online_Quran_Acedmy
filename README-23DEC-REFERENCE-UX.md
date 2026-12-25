# Fatima Online Quran Academy — Screenshot UI Update (23 Dec 2026)

This is the **full Next.js source project**, not a small patch. It is based on
`Fatima-Academy-Complete-Website-With-Chatbot-08Dec2026.zip`, preserving existing
public pages, Pricing, admin panel, payment and inquiry APIs, and the chatbot.

## Changes implemented
1. Header currency picker redesigned as a **compact dark-purple/black dropdown**
   with gold-outlined selector, white country/currency codes, blue selected row
   and scrolling on smaller screens. It still saves the selected currency to
   local storage for quoting, NOT live currency conversion.
2. Floating WhatsApp control is a circular green button with an SVG WhatsApp
   brand-style icon, with keyboard focus styling.
3. A small gold-outlined back-to-top control appears after scrolling.
4. Six dark testimonial-preview cards appear on the homepage in a 3x2 layout
   (2 columns on tablet / 1 column on mobile), with gold star decorations,
   an avatar/icon and descriptive subtitle.
5. The **Review Us** button below the six cards opens `/testimonials`.
   The testimonials page displays the same layout and offers a path to
   `/contact` for users wishing to share verified feedback.
6. Existing compact academy chatbot is retained and moved to the lower-left
   to avoid covering the right-side WhatsApp/back-to-top controls.

## IMPORTANT — Reviews are templates, not factual testimonials
The reference screenshots contain quotes/names from a different academy.
They have deliberately **not** been presented as reviews of Fatima Academy.
All six current cards are explanatory design previews and are labeled as
**not verified student reviews**. When real students provide permission,
replace the data in `lib/reviewPreviews.js` and adjust disclosure appropriately.
Do not show invented 5-star claims or copy competitors' reviews as verified ones.

## Local Windows setup
1. Extract the ZIP into a new folder (avoid overwriting your old backup).
2. Open CMD in the folder containing `package.json`.
3. Run:
   npm install
4. Configure `.env.local` using `.env.example` as reference. Keep private
   credentials out of GitHub. Configure `ADMIN_EMAIL`/`ADMIN_PASSWORD`,
   `AUTH_SECRET`, `MONGODB_URI`, and `OPENAI_API_KEY` where needed.
5. Run:
   npm run dev
6. Visit http://localhost:3000 to test, and run `npm run build`
   before deploying.

### What has and hasn't been tested here
- JSX/JavaScript syntax parsed successfully for all 78 source files.
- Expected routes/components and ZIP integrity checked.
- Full Next.js `npm run build` **could not be executed** in the current
  environment because npm registry DNS/network access is blocked and
  node_modules is not installed. `package-lock.json` is not included in
  the base source; `npm install` generates it on your computer.
- Live MongoDB chat saving, admin login and Vercel deployment require
  your real environment variables and production testing.

## Production reminders
- Verify WhatsApp destination `923030535615` in
  `components/FloatingWhatsApp.js` before launch. The number is retained
  from the previous project source.
- The header selector does not calculate foreign-exchange rates.
- This ZIP doesn't publish itself to GitHub or Vercel. Test locally,
  then commit/push to your clone, keeping `.env.local` private.
- New styling lives in `app/reference-ux.css`; it is imported last
  from `app/layout.js` to avoid disrupting the old Pricing CSS.

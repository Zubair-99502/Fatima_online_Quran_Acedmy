# Fatima Online Quran Academy — Pricing Page Reference Correction

Updated: 30 November 2026

This project ZIP is based on `Fatima-Academy-Complete-Reference-Rebuild-29Nov2026(1).zip` supplied by the user.

## Changes

Only these existing source files were changed:

- `app/pricing/page.js` — section order, markup, content presentation, FAQ, duration comparison, five steps and final CTA sections matched to the provided Pricing reference screenshot.
- `components/PricingBuilder.js` — interactive weekly frequency, 30/60-minute duration and student-count controls; selected currency display; personalized trial inquiry link.
- `app/shot-reference.css` — additional **pricing-scoped** dark/gold, responsive styling. CSS for other pages and admin remains untouched.

This notes file is the only added file. All other original source files have been preserved byte-for-byte.

## Fee and policy accuracy

The screenshot shows a sample price and a first-month refund policy for a separate academy. These are **not** verified promises for Fatima Academy. The plan card intentionally uses `Custom Quote`, and refunds/payment details are presented as questions to confirm with the academy. Real tuition, payment provider setup, and refund-policy wording require approval before being published as factual offers.

## Verification

- Static parsing: 65 JS/JSX source files; 3 CSS files — passed.
- Browser-based **static layout smoke test** at 1367px, 768px, 390px — no horizontal overflow.
- This is **not** a full Next.js app browser smoke test. The environment's npm registry was unreachable, so `npm install` and `npm run build` could not be completed here.
- No Vercel or GitHub deployment performed as part of this ZIP.

## Local setup

1. Extract the ZIP. Open a terminal in the folder containing `package.json` (directly at the ZIP root).
2. Install packages: `npm install`.
3. Copy `.env.example` to `.env.local`, fill in your private production values locally. Never commit `.env.local`.
4. Run `npm run dev`, visit `http://localhost:3000/pricing`.
5. Run `npm run build` before updating your Vercel repository.

All database, credentials and payment environment variables must be configured separately. Do not reuse a password previously shared in chat.

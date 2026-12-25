# Fatima Online Quran Academy · Strict reference update · 23 Dec 2026

Based on latest screenshot-specific change request, this ZIP is the complete existing website source with targeted adjustments only.

## Currency selector
- Fixed 136 × 39 CSS px in both desktop and mobile states. Dropdown fixed at 136 CSS px, 28 px per row, directly beneath control.
- US / USD first, default USD on a browser without an existing saved choice.
- Exact 14-country order given. Changing a country saves `fatima-country` and `fatima-currency` to localStorage.
- Selected option shows a blue highlight. Previous selection intentionally remains saved after reload.
- `/api/currency/rates` provides current-ish daily **indicative** USD-based rates from `fawazahmed0/exchange-api`, with mirror fallback. Values are cached. The rate info is shown in the pricing quote card.
- **No published fixed monthly tuition amounts exist in this project**, so they cannot ethically be converted to fabricated prices. Any actual Stripe payment-plan Price objects, if configured, are shown with indicative converted prices in `components/PaymentCheckout.js` but actual Stripe checkout currency remains unchanged.
- Do not use currency conversion as a substitute for a verified tuition quote.

## Customer reviews
- Six responsive premium dark/gold layout cards (3 x 2 desktop, 2 tablet, 1 mobile).
- The source project did **not** contain authentic, approved student review text. No customer name, rating, nationality or quotation was copied or invented.
- Source of genuine feedback: `lib/customerReviews.js`; add authorized `id`, `name`, `country`, `flag`, `service`, `quote`, `rating` entries. Exact supplied quote text will be preserved.
- Until real feedback is supplied, remaining cards are clearly tagged as illustrative layouts, NOT genuine reviews. Neither screenshots nor any names appearing in them are presented as Fatima Academy customers.
- The homepage Review Us CTA links to `/testimonials` as requested.

## Floating controls
- **Newest user request** says to keep both chat and WhatsApp. Chat is now at original bottom-right placement. Dedicated green WhatsApp is vertically above it. Back-to-top control is placed above both. They are hidden while the chat window is open so controls do not overlap it.
- Removing the WhatsApp icon entirely would contradict the newest user request; to remove it, delete the `<FloatingWhatsApp/>` in `components/SiteLayout.js`.
- Removed unwanted sentence `Roman Urdu bhi chalegi!` from widget welcome. Reply capability unchanged.

## Setup
1. Extract project into a new folder.
2. In Command Prompt run `npm install`, then `npm run dev` (local website: http://localhost:3000).
3. For private settings, copy `.env.example` to `.env.local`, configure unique ADMIN_EMAIL, ADMIN_PASSWORD, AUTH_SECRET (32+ random chars), MONGODB_URI; OPENAI_API_KEY is optional for advanced replies. **Never commit .env.local.**
4. Before GitHub/Vercel deployment, run `npm run build` and test currency selections on different pages, the review layout at responsive sizes and both contact buttons.
5. If secrets were previously shared, rotate them before going live.

## External rate provider
https://github.com/fawazahmed0/exchange-api (CC0 exchange-rate dataset; rates are not guaranteed at the time of financial settlement).

# Fatima Online Quran Academy · Screenshot-based rebuild · 29 November 2026

Reference supplied by the website owner in this conversation: homepage walkthrough video, screenshots of Courses, Teachers, Testimonials, Pricing, About, and navbar/dropdowns. Site keeps the Fatima Academy identity and contact +92 303 0535615; it is not Quraanic Academy.

## Implemented
- Home: dark centered gold Quran hero, confidence strip, gold-ring learning indicators, four benefits, carousel with arrow/touch scroll, three learning steps, dark teacher preference form, three illustrative teaching-option cards, testimonial-layout panels, and trial CTA.
- Navigation: Home, Courses dropdown, Teachers dropdown (all, male, female, apply), Testimonials, Pricing, About, Blog. Currency dropdown offers reference countries and stores preference locally. It does not calculate FX rates.
- Courses: three feature cards, filtering chips, six course cards, question accordions and CTA sections.
- Teachers: four active filters (gender, age, subject, language), cards and request teacher links. Generic tutor categories and illustrative photos; no fictitious employee names or credentials.
- Testimonials: cream 3 x 2 layout and blue CTA. Boxes are labelled general service descriptions; verified public reviews are needed before actual testimonials can be shown.
- Pricing: screenshot section ordering; selecting frequency and duration updates the personalized inquiry. Actual prices not invented.
- About: screenshot hero, mission, why choose, contact and CTA.
- Blog: matching dark card grid and readable article pages.
- Admin: original Maxton-style login/dashboard and protected database APIs preserved, no fabricated data.
- Build resiliency: MongoDB URI validation moved to connect time to avoid build-time route collection crash; requires a real MONGODB_URI when database APIs run.

## Honest limitations
- An exact 100% pixel-identical site is not verified. Third-party logos, photos, customer reviews, teacher biographies, student counts, certifications and fees were not copied. Academy supplies verified details separately.
- This environment could not install npm packages due to network DNS (`EAI_AGAIN`). Build and end-to-end database/payment tests must run on your machine or Vercel. Source syntax, CSS and file references can be checked locally.
- GitHub push and Vercel deployment are not performed in this ZIP creation. Push to your existing GitHub main branch, then redeploy your Vercel project.
- Never commit `.env.local` or share credentials, and rotate passwords previously exposed in chat.

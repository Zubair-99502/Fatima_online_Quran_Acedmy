# Release / verification checklist

- [x] Complete Next.js website source included (`app`, `components`, `lib`, `models`, `public`).
- [x] Pricing page component and screenshot-reference CSS retained **byte-for-byte** from the Pricing Fixed ZIP.
- [x] All 15 chatbot patch source files merged, including widget, API routes, session/auth helpers, chat models and admin changes.
- [x] `.env.local`, Git internals, `.next`, and `node_modules` excluded.
- [x] ZIP archive structural/integrity check.
- [ ] Live MongoDB Atlas integration tested using your account.
- [ ] Live OpenAI responses tested using your key and API billing.
- [ ] Vercel production deployment and admin login verified with real credentials.

**Note:** In unconfigured environments the chatbot returns only verified basic responses and warns that chat history or inquiry storage is unavailable. Do not treat a fallback chat reply as successful lead storage.

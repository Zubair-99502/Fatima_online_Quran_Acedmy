# Fatima Online Quran Academy | Complete Website + Chatbot

This ZIP includes the **complete Next.js website source**, not a chatbot-only patch. It combines the Pricing-reference-fixed website source with the compact, bilingual chatbot integration and admin chat support.

## Run on Windows

1. Extract the ZIP into a new folder. Open CMD inside the folder containing `package.json`.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and edit **privately** with your own settings.
4. Set `MONGODB_URI`, `AUTH_SECRET` (32+ random characters), and admin credentials; add `OPENAI_API_KEY` for real AI replies.
5. Run `npm run dev`; open `http://localhost:3000`.
6. Test `/pricing`, chatbot messages, `/admin/login`, chat history and inquiry saving.

To generate a secure secret in Windows CMD:

```cmd
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## How to publish updates to your EXISTING GitHub repository

- Extract this ZIP separately. **Do not overwrite or copy `.git`, `.env.local`, `node_modules`, or `.next`.**
- If `D:\Fatima-Academy-GitHub` exists, copy the updated source files and folders there, preserving the `.git` folder.
- Then open CMD in `D:\Fatima-Academy-GitHub`:

```cmd
git status
git add .
git status
git commit -m "Integrate compact chatbot into complete academy website"
git push origin main
```

- Verify `git status` does not stage any secret files. GitHub push triggers deployment on your connected Vercel project.
- On Vercel configure server-only environment variables for Production and redeploy.

## Runtime behavior

- Chat widget is compact and responsive. It supports English/Roman Urdu, verified course/trial/fees fallback replies, WhatsApp handoff, and inquiry collection.
- When MongoDB or the signed chat secret is unavailable, **basic FAQ replies can still appear** but **chat history / lead saving does not work**. The UI must show an unsaved warning.
- When MongoDB is configured and reachable, chat transcripts and inquiries can be stored and viewed by admins.
- OpenAI replies require a valid API key, access to the configured model, and available API billing.
- This ZIP includes integration code; it does not include private API keys, MongoDB credentials, or guaranteed verified production behavior.

See `CHATBOT-SETUP.md` for full details and `RELEASE-CHECKLIST.md` for verification status.

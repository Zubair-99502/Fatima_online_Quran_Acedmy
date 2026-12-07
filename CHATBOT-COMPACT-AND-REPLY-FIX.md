# Fatima Online Quran Academy — Compact Chatbot + Reply Fix (8 December 2026)

## What changed

The existing site, pricing, course pages, admin dashboard and database models are preserved. These **five source files** were updated:

1. `app/chat-widget.css` — compact modern gradient widget, approx. 310px wide × 430px tall on standard screens, responsive to narrower and shorter viewports, improved bubbles and action controls.
2. `components/AcademyChatWidget.js` — explicitly displays when chat storage is offline; keeps visitors' messages visible, offers WhatsApp handoff, retries connectivity, and never claims an unsaved inquiry was saved.
3. `app/api/chat/route.js` — GET/POST provide transparent verified FAQ fallback when MongoDB/session config fails; a successful persistent chat still saves to MongoDB and appears in Admin Chats. Chat database connection wait capped at 5.5 s. Offline basic replies do not spend OpenAI API credits or store private leads.
4. `app/api/chat/lead/route.js` — missing session secret handled as a controlled error rather than an unhandled server exception; lead must successfully save in MongoDB before success is shown.
5. `lib/chatAI.js` — known course, timing, fees, trial, teacher, and contact FAQ replies now return immediately from verified facts; other questions can use the server-side OpenAI adapter. Unverified fees, guarantees, trial counts and availability are not invented.

## Run locally on Windows

In the extracted folder containing `package.json`:

```cmd
npm install
copy .env.example .env.local
notepad .env.local
npm run dev
```

Fill `.env.local` with **new private values**. Do not commit or share it. If you already have a valid `.env.local`, use that one instead of overwriting it with the example.

| Key | Required for | Notes |
|---|---|---|
| `MONGODB_URI` | chat history + admin inquiries | Atlas must be active; valid database user/password and permitted network connections |
| `AUTH_SECRET` | signed chat sessions, admin | Unique secret of 32+ characters; rotate any leaked old secret |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | admin access | Use new credentials if any old password was exposed |
| `OPENAI_API_KEY` | generative answers for unknown queries | Optional for verified FAQ. Keep secret, server only; requires separate API billing |
| `OPENAI_MODEL` | chosen API model | Example `gpt-4.1-mini`; verify model access in your OpenAI API project |
| `CHAT_SESSION_SECRET` | optional dedicated chat cookie secret | If blank, `AUTH_SECRET` is used |

### What visitors see when the database is unavailable

- The visitor **can still send** a question and receive a safe **basic verified FAQ answer**.
- A **visible warning** says that chat history and inquiries **cannot be saved** right now.
- The assistant offers a WhatsApp handoff instead of a lead form that would fail to save.
- The disconnected FAQ fallback **does not call OpenAI**, so it does not incur paid inference requests without database rate limits.
- **Do not describe this as working lead persistence**: persistent conversation history and admin inquiries only work after Atlas and auth are correctly configured.

### When the database is available

- Chat history is saved per signed visitor session in MongoDB (up to 100 recent messages, expiring after up to 180 days).
- The inquiry form saves name, WhatsApp, consent, and details to `Inquiry` and appears under admin **Inquiries**.
- Admin **Chats** shows saved chat transcripts.
- Known academy FAQs respond from `lib/chatKnowledge.js` even without an OpenAI key; unrecognized questions can use the OpenAI API with factual restrictions.

## Push to your existing GitHub/Vercel deployment

Your repository is `https://github.com/Zubair-99502/Fatima_online_Quran_Acedmy`.

1. Extract this ZIP to a new folder.
2. Copy the **five updated source files** listed above into matching paths inside `D:\Fatima-Academy-GitHub`. Do **not** copy `.git`, `node_modules`, `.next`, `.vercel`, `.env` or `.env.local` into or out of the project.
3. In CMD:

```cmd
cd /d D:\Fatima-Academy-GitHub
git status
git add app/chat-widget.css components/AcademyChatWidget.js app/api/chat/route.js app/api/chat/lead/route.js lib/chatAI.js
git commit -m "Improve compact academy chatbot and reliable verified replies"
git push origin main
```

4. Check **Vercel → fatima-online-quran-academy → Deployments**. Successful GitHub push should start a deployment; wait for **Ready**.
5. Check **Vercel → Project Settings → Environment Variables**. Production must include `MONGODB_URI`, `AUTH_SECRET`, and admin credentials; for AI, also `OPENAI_API_KEY`. Save changes and **Redeploy** to apply them.
6. Check MongoDB Atlas **Cluster** is active and **Network Access** allows the relevant outbound Vercel traffic. Do not expose or paste database passwords in screenshots or chat. Prefer restricted network rules and least-privilege database credentials.

## Test checklist

1. Visit homepage, open compact chat widget on desktop and mobile.
2. Send `Hello` → greeting in English.
3. Send `Mujhe Tajweed ke bare mein batao` → Roman Urdu, verified course information.
4. Send `Kitni fees hai?` → no invented fixed price; prompts for inquiry.
5. With DB configured, send an unknown question and submit name + WhatsApp + inquiry details + consent. Confirm **Inquiries** and **Chats** in `/admin/dashboard`.
6. Refresh page: only chats that were actually saved should reappear.
7. With DB deliberately unavailable in a non-production test, send `Fees`: safe reply and **not-saved warning**, WhatsApp fallback. No claim of successful inquiry storage.
8. If a network or server error persists, open **Vercel → Logs** and filter `/api/chat`. Safe diagnostic codes include `MONGODB_URI_MISSING`, `CHAT_SECRET_MISSING`, `MONGODB_AUTH_FAILURE`, and `MONGODB_UNREACHABLE`.

## Testing limitations in this packaged update

**Confirmed:** static syntax check passed for 75 JS/JSX files, CSS parsed, API route smoke tests of online/offline behavior passed using database mocks, and static visual previews at 1400×900, 390×740 and 320×520 had no horizontal overflow.

**Not verified here:** a full Next.js production build (npm registry unavailable), an actual MongoDB Atlas connection, real OpenAI API calls, a live Vercel deployment, or end-to-end admin inquiry saves against your database. The code is prepared for these, but requires the private credentials and tests described above. Do not expose real credentials or commit secrets.

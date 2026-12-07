# Fatima Online Quran Academy — Chatbot setup and deployment

## Implementation overview

- **Visitor widget:** `components/AcademyChatWidget.js` and `app/chat-widget.css` — floating blue/purple panel, typing state, four quick replies, text input, save-inquiry form, history-clearing action, WhatsApp link.
- **API:** `app/api/chat/route.js` (GET saved conversation / POST new message / DELETE history); `app/api/chat/lead/route.js` (POST lead form).
- **Verified knowledge:** `lib/chatKnowledge.js` — source-controlled academy facts; course list imported from `lib/videoContent.js`. This file is the source of truth for costs, scheduling, trial and contact wording.
- **AI adapter:** `lib/chatAI.js` — OpenAI Responses API, server-side only, uses structured JSON responses and `store:false`. When AI is unconfigured/unavailable, verified rules and human handoff still work.
- **Data:** `models/ChatConversation.js` retains the last 100 messages per browser session for up to 180 days; `models/ChatRateLimit.js` holds short-lived rate counters; existing `models/Inquiry.js` is extended with `source` and `chatSessionHash` to link submitted leads.
- **Admin:** `/api/admin/chats` requires the existing admin login, displays conversation transcripts via **Chats** dashboard tab. Submitted leads appear in **Inquiries** with `source: Chatbot` and can be marked Contacted/Trial Scheduled/Enrolled/Closed.

## Step 1 — Set project environment variables

In **Vercel → fatima-online-quran-academy → Settings → Environment Variables**, add:

| Variable | Required? | Purpose |
|---|---|---|
| `MONGODB_URI` | Yes | Atlas connection URI with a valid DB user; never commit this value |
| `AUTH_SECRET` | Yes | Unique random string, 32+ characters, for admin login and signed visitor sessions |
| `ADMIN_EMAIL` | Yes for admin | Admin sign-in email |
| `ADMIN_PASSWORD` | Yes for admin | Strong secret password (rotate if previously exposed) |
| `OPENAI_API_KEY` | For real AI | Private project API key from OpenAI Platform. Leave unset for verified FAQ fallback |
| `OPENAI_MODEL` | Optional | Defaults to `gpt-4.1-mini`; use a model available to your API project that supports Responses API structured outputs |
| `CHAT_SESSION_SECRET` | Optional | Separate random 32+ character key to sign visitor cookies; `AUTH_SECRET` is used if omitted |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Actual production URL, e.g. `https://fatima-online-quran-academy.vercel.app` |
| `NEXT_PUBLIC_WHATSAPP` | Optional | `923030535615` |

**Generate a secret locally (Windows CMD):**

```cmd
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Do **not** send API keys, MongoDB passwords or secret values in chat, screenshots or GitHub. Keep `.env.local` ignored. Select Production on Vercel; if testing Preview deployments, also enable Preview environment. After changes, redeploy.

## Step 2 — Check MongoDB Atlas

- Cluster must be running, and the connection URI must use a valid **database user**.
- Network Access must permit outbound connections from your Vercel deployment. Avoid opening access widely unless you understand the implications and use strong least-privilege credentials.
- Mongoose creates indexes for unique chat sessions, duplicate lead protection and TTL cleanup; ensure the Atlas DB user has appropriate permissions.

## Step 3 — Run locally

In the folder containing `package.json`:

```cmd
copy .env.example .env.local
notepad .env.local
npm install
npm run dev
```

Edit `.env.local` to set real values. `http://localhost:3000` shows the widget. `/admin/login` opens admin sign-in. Public site pages and the admin are otherwise unchanged.

## Step 4 — Push update to your existing GitHub repository

Make sure your current working directory is the **existing GitHub clone**, not the extracted ZIP folder. Copy the updated project source into the clone (excluding `.env.local`, `.git`, `node_modules`, `.next`, `.vercel`), then:

```cmd
git status
git add .
git status
git commit -m "Add secure bilingual academy chatbot and admin chat history"
git push origin main
```

Do not commit private secrets. Your existing Vercel Git integration should start a new deployment after the push. On Vercel, check the deployment's Build Logs and status before opening the site.

## Step 5 — Configure accurate answers

Review `lib/chatKnowledge.js` and `lib/videoContent.js` carefully. The bot currently knows the six **listed course titles**, the academy's WhatsApp number and that personalized quotations, trial arrangements, teachers and class slots are confirmed individually.

**No fixed fees, schedules, refund guarantee, teacher qualifications or free-trial session counts have been fabricated.** A visitor asking for those details is asked to leave an inquiry. Add verified facts only after obtaining actual academy approval. The AI is instructed to use the same controlled knowledge; do not assume prompting alone prevents every hallucination. Test outputs before launch.

## Step 6 — Acceptance checklist

- [ ] Open desktop and mobile pages and click the blue **Chat with us** launcher.
- [ ] Send `What courses do you offer?` → listed courses.
- [ ] Send `Mujhe Tajweed ki classes chahiye` → Roman Urdu answer.
- [ ] Send `What is the exact fee?` → no invented numerical tuition; inquiry prompt.
- [ ] Send `What are the available slots?` → academy confirmation needed.
- [ ] Send an unknown question → human handoff form.
- [ ] Submit **name**, **WhatsApp number**, **details**, consent → only then should a successful-save message appear.
- [ ] Open `/admin/login`, sign in, select **Inquiries** → new chatbot lead appears.
- [ ] Select **Chats** → saved transcript and contact details appear.
- [ ] Refresh chat on same browser → history persists. Use Clear → chat history deletes, but submitted inquiry remains.
- [ ] Click WhatsApp → opens an academy WhatsApp conversation. No automatic WhatsApp message is sent.
- [ ] With AI API key set: test free-form Roman Urdu and English conversations. With API key absent: verify safe FAQ fallback still works.
- [ ] Verify chatbot doesn't appear inside `/admin` pages.
- [ ] Test desktop and 390px mobile viewport with no horizontal overflow.

## Security and privacy notes

- Chat session ID is a signed **HttpOnly / SameSite=Lax cookie**, not a client-submitted chat ID. Responses for other visitors cannot be requested by guessing an ID.
- Session hashes are stored in MongoDB, with 180-day expiry and the most recent 100 messages per session. The admin view displays the most recent 100 chat sessions; old sessions eventually expire.
- Public POST endpoints check same-origin, validate input lengths, rate-limit by session and hashed IP, and do not expose admin APIs.
- The AI API key stays on the server; `store:false` is sent to the provider. Email addresses and likely phone numbers are redacted before sending message text, but visitors should be told their message text may be processed by the provider. Do not solicit financial or health-sensitive data.
- A submitted lead is stored in the existing `Inquiry` collection and **is not deleted** by the visitor's Clear Chat control; the academy must implement its own inquiry retention/deletion policy to meet local privacy obligations.
- The AI integration requires a paid API account and may incur usage costs. The chat interface does **not** provide guaranteed real-time human support or automatic messaging to WhatsApp.

## Troubleshooting

| Symptom | Check |
|---|---|
| Chat shows history temporarily unavailable | Vercel `MONGODB_URI`, Atlas cluster and Network Access |
| Chat shows unverified or basic FAQ replies | Set a valid server-side `OPENAI_API_KEY`; check OpenAI model access and error logs |
| Admin Chats returns 401 | Sign in to admin and confirm `AUTH_SECRET` is set |
| Lead form won't submit | Name, 8+ digit WhatsApp-compatible number, details (8+ characters) and consent are required |
| Too many messages | Wait until the next minute; rate limiting prevents abuse |
| Vercel compile errors | Run `npm install` and `npm run build` locally, inspect Build Logs, verify the project root contains `package.json` |


## Compact widget and reliable message update (8 Dec 2026)

See `CHATBOT-COMPACT-AND-REPLY-FIX.md` for the latest changes. When MongoDB or the signed chat session cannot initialize, the assistant can now answer basic verified FAQs with an explicit **chat not saved** notice. Live saved history, lead persistence and Admin Chats still depend on a working database. Known FAQs are answered immediately without OpenAI latency.

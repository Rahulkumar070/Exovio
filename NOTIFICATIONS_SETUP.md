# 📧 Email Notifications Setup

Every time someone submits the contact form, you'll get a formatted email in your inbox instantly.

**Service used:** Resend — free tier, 3,000 emails/month, no credit card needed.

---

## Setup in 3 steps

### Step 1 — Create your `.env.local`

In the root of your project:

```bash
cp .env.example .env.local
```

### Step 2 — Get your Resend API key

1. Go to **[resend.com](https://resend.com)** and sign up (it's free)
2. Click **API Keys** in the left sidebar → **Create API Key**
3. Name it anything (e.g. `exovio`) and copy the key
4. Open `.env.local` and fill in:

```env
RESEND_API_KEY=re_your_actual_key_here
NOTIFY_EMAIL=your@email.com
```

### Step 3 — Run and test

```bash
npm install
npm run dev
```

Go to `http://localhost:3000/#contact`, fill the form, and submit.
You should get an email within a few seconds.

---

## Deploying to Vercel

Add the two variables in your Vercel dashboard:

1. Open your project → **Settings → Environment Variables**
2. Add `RESEND_API_KEY` and `NOTIFY_EMAIL`
3. Redeploy

---

## Using your own domain (optional)

By default emails come from `onboarding@resend.dev`.
To send from `hello.exovio@gmail.com`:

1. In Resend, go to **Domains → Add Domain** → follow the DNS steps
2. Once verified, open `app/api/contact/route.ts` and update line ~55:
   ```ts
   from: "Exovio <hello.exovio@gmail.com>",
   ```

---

## What the email looks like

A clean branded email with:

- Sender's name, email, company, service, budget
- Their full message in a styled box
- A **"Reply to [Name] →"** button that opens a pre-addressed reply directly in your email client

---

## Troubleshooting

| Problem                              | Fix                                                                              |
| ------------------------------------ | -------------------------------------------------------------------------------- |
| No email arriving                    | Check spam folder. Double-check `RESEND_API_KEY` is correct (starts with `re_`). |
| `500` error on submit                | Check your terminal logs — the exact Resend error will be printed there.         |
| Email arrives but reply button wrong | Make sure the user typed a valid email in the form.                              |
| Works locally but not on Vercel      | Env vars not added to Vercel dashboard — see deploy section above.               |

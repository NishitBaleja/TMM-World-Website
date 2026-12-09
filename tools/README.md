# TMMWORLD lead tools

Two parts:

1. **Website lead assistant.** It is live on every page as the "start a project" button. It asks five questions and emails the enquiry straight to **admin@tmm-world.com**, with the lead score in the subject. Code: `components/global/LeadAssistant.jsx`, `app/api/lead/route.js`.
2. **Lead finder.** It finds Ahmedabad businesses that need branding, marketing or a website. It checks each business's public website for problems, and writes a scored CSV with a draft first message for every business. Code: `tools/lead-finder/`.

Nothing is sent automatically. A person reviews every lead and every message.

---

## 1. Email website enquiries to admin@tmm-world.com (required)

Set up **one** of the options below. Until one is set up, the assistant cannot send by itself, so it shows the visitor an "email admin@tmm-world.com" button with their answers already filled in.

### Option Z: Zoho Mail SMTP (simplest: admin@tmm-world.com already runs on Zoho)
1. In Zoho Mail, open Settings › Mail Accounts › IMAP/POP/SMTP and make sure SMTP access is on.
2. Open Zoho Accounts (accounts.zoho.in) › Security › App Passwords › Generate New Password. Name it "website" and copy the password.
3. In Vercel, open Project › Settings › Environment Variables (Production) and add:
   - `SMTP_USER` = `admin@tmm-world.com`
   - `SMTP_PASS` = the app password from step 2
   - optional: `SMTP_HOST` (default `smtp.zoho.in`), `SMTP_PORT` (default `465`), `LEAD_NOTIFY_EMAIL` (default `admin@tmm-world.com`)
4. Redeploy. Enquiries arrive from "TMMWORLD Website", and replying goes straight to the visitor.

The DNS for tmm-world.com is managed in **Vercel** (nameservers ns1/ns2.vercel-dns.com), not GoDaddy, so Option A's DNS records also go in Vercel › Domains.

### Option A: Resend (recommended, emails arrive within seconds)
1. Sign up at resend.com (the free plan covers a small agency's enquiries).
2. Open Domains › Add domain › `tmm-world.com`. Add the DNS records it shows in Vercel › Domains › tmm-world.com, then wait for "Verified".
3. Open API Keys › Create API key.
4. In Vercel, open Project › Settings › Environment Variables and add:
   - `RESEND_API_KEY` = the key from step 3
   - optional: `LEAD_FROM_EMAIL` (default `TMMWORLD Website <leads@tmm-world.com>`)
   - optional: `LEAD_NOTIFY_EMAIL` (default `admin@tmm-world.com`; separate several addresses with commas)
5. Redeploy. Replying to the email goes straight to the visitor, if they gave an email address.

### Option B: Google Sheet + Gmail (no DNS needed, also keeps a sheet of every lead)
1. Create a Google Sheet, then open Extensions › Apps Script.
2. Paste in `tools/lead-sheet/apps-script.gs`. `NOTIFY_EMAIL` is already set to admin@tmm-world.com.
3. Choose Deploy › New deployment › Web app, with "Execute as: Me" and "Who has access: Anyone". Copy the URL it gives you.
4. In Vercel, add `LEAD_WEBHOOK_URL` with the URL from step 3, then redeploy.

You can use both options together. Each lead is scored **hot / warm / cool** from its budget, timeline and services. Personal branding gets a small bonus.

## 2. Lead finder

### One-time setup
1. In Google Cloud Console, create a project and enable **Places API (New)**.
2. Create an API key and restrict it to Places API.
3. Set a budget alert in Google Cloud billing. Google charges per request, and website and phone fields are billed at a higher tier.

### Run it
```bash
GOOGLE_PLACES_API_KEY=your_key npm run leads
# only some segments, more results each
GOOGLE_PLACES_API_KEY=your_key npm run leads -- --segments clinics,interiors --limit 40
# check a single website (no key needed)
npm run leads -- --audit https://example.com
```

Results go to `tools/lead-finder/output/leads-YYYY-MM-DD.csv`. Git ignores this folder because it holds business contact details. Businesses already found in earlier runs are skipped, using `seen.json`.

Edit `tools/lead-finder/segments.mjs` to change what is searched, for example new industries, other areas or other cities. Each segment also sets the TMMWORLD page that its draft message links to.

### What the CSV contains
| column | meaning |
| --- | --- |
| priority | **A** = established business (reviews) with a weak online presence, the best fit. **B** = worth a look. **C** = low priority. |
| issues | What the website check found: no website, no https, slow, not mobile-friendly, outdated, no WhatsApp, and so on. |
| draft_message | A personal first message built from those issues. Edit it before sending. |
| status | Track progress here: to review → contacted → replied → meeting → won / not now. |

### Rules for outreach
- Send messages by hand, a few at a time (20–40 a day), and only to the business's own public contact.
- Personalise every message. The draft is a starting point.
- Always include the opt-out line. If someone says no, mark them and never contact them again.
- Don't use automated LinkedIn or Instagram DMs, or bulk WhatsApp. They break those platforms' rules and get accounts banned.
- For cold email, use a separate domain (not tmm-world.com) so the main domain keeps its reputation.

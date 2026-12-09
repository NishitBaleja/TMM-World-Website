# TMMWORLD lead tools

Two parts:

1. **Website lead assistant.** It is live on every page as the "start a project" button. It asks five questions, then sends the visitor's answers to the studio's WhatsApp, or by email. Code: `components/global/LeadAssistant.jsx`, `app/api/lead/route.js`.
2. **Lead finder.** It finds Ahmedabad businesses that need branding, marketing or a website. It checks each business's public website for problems, and writes a scored CSV with a draft first message for every business. Code: `tools/lead-finder/`.

Nothing is sent automatically. A person reviews every lead and every message.

---

## 1. Save website enquiries to a Google Sheet (optional, 5 minutes)

Enquiries already reach the studio on WhatsApp or email. Doing this also keeps a scored record of every enquiry in a sheet.

1. Create a Google Sheet, then open Extensions › Apps Script.
2. Paste in `tools/lead-sheet/apps-script.gs`. To get an email alert for hot leads, fill in `NOTIFY_EMAIL`.
3. Choose Deploy › New deployment › Web app, with "Execute as: Me" and "Who has access: Anyone". Copy the URL it gives you.
4. In Vercel, open Project › Settings › Environment Variables. Add `LEAD_WEBHOOK_URL` with the URL from step 3, then redeploy.

Each lead is scored **hot / warm / cool** from its budget, timeline and services. Personal branding gets a small bonus.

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

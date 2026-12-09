import { LEAD_STEPS, leadMessage, scoreLead } from "@/lib/leads";

// Receives enquiries from the website lead assistant, scores them and, when
// LEAD_WEBHOOK_URL is set (e.g. a Google Apps Script web app that appends to
// a Google Sheet), forwards them there. Without the env var it only accepts
// the request: the enquiry itself reaches the team by WhatsApp or email.

const ALLOWED = Object.fromEntries(
  Object.entries(LEAD_STEPS).map(([key, step]) => [key, new Set(step.options.map((o) => o.id))])
);

const clip = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot filled: pretend success, store nothing.
  if (body?.website) return Response.json({ ok: true });

  const lead = {
    name: clip(body.name, 80),
    business: clip(body.business, 120),
    city: clip(body.city, 60),
    phone: clip(body.phone, 20),
    email: clip(body.email, 120),
    note: clip(body.note, 600),
    services: Array.isArray(body.services) ? body.services.filter((s) => ALLOWED.services.has(s)).slice(0, 7) : [],
    profile: ALLOWED.profile.has(body.profile) ? body.profile : "",
    budget: ALLOWED.budget.has(body.budget) ? body.budget : "",
    timeline: ALLOWED.timeline.has(body.timeline) ? body.timeline : "",
    page: clip(body.page, 200),
    lang: body.lang === "fr" ? "fr" : "en",
    channel: body.channel === "email" ? "email" : "whatsapp",
  };

  if (lead.name.length < 2) return Response.json({ ok: false }, { status: 422 });

  const { score, tier } = scoreLead(lead);
  const record = {
    receivedAt: new Date().toISOString(),
    tier,
    score,
    ...lead,
    services: lead.services.join(", "),
    message: leadMessage(lead),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(5000),
      });
    } catch (error) {
      console.error("lead webhook failed", error);
    }
  }

  return Response.json({ ok: true, tier });
}

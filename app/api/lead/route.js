import nodemailer from "nodemailer";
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
    channel: "website",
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

  const delivered = (await Promise.all([sendSmtp(record, lead), sendEmail(record, lead), sendToWebhook(record)])).some(Boolean);
  return Response.json({ ok: true, tier, delivered });
}

const NOTIFY = () => (process.env.LEAD_NOTIFY_EMAIL || "admin@tmm-world.com").split(",").map((e) => e.trim());
const subjectFor = (record, lead) => `[${record.tier.toUpperCase()}] New enquiry: ${lead.business || lead.name}`;
const bodyFor = (record) =>
  [record.message, "", "------", `Lead score: ${record.tier.toUpperCase()} (${record.score})`, `Received: ${record.receivedAt}`].join("\n");
const replyTo = (lead) => (/\S+@\S+\.\S+/.test(lead.email) ? lead.email : undefined);

// Emails the enquiry through the studio's own mailbox (Zoho Mail SMTP).
// Needs SMTP_USER and SMTP_PASS (an app password); host defaults to Zoho India.
async function sendSmtp(record, lead) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return false;
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.zoho.in",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (Number(process.env.SMTP_PORT) || 465) === 465,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
    await transport.sendMail({
      from: `"TMMWORLD Website" <${user}>`,
      to: NOTIFY(),
      replyTo: replyTo(lead),
      subject: subjectFor(record, lead),
      text: bodyFor(record),
    });
    return true;
  } catch (error) {
    console.error("lead smtp failed", error?.message || error);
    return false;
  }
}

// Emails the enquiry to the studio through Resend (https://resend.com).
// Needs RESEND_API_KEY and a verified sending domain for LEAD_FROM_EMAIL.
async function sendEmail(record, lead) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const to = NOTIFY();
  const from = process.env.LEAD_FROM_EMAIL || "TMMWORLD Website <leads@tmm-world.com>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: subjectFor(record, lead),
        text: bodyFor(record),
        ...(replyTo(lead) ? { reply_to: replyTo(lead) } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("lead email failed", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("lead email failed", error);
    return false;
  }
}

// Optional: a Google Apps Script web app that stores the lead in a sheet
// and emails it (see tools/lead-sheet/apps-script.gs).
async function sendToWebhook(record) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return false;
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (error) {
    console.error("lead webhook failed", error);
    return false;
  }
}

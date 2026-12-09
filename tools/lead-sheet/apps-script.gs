/**
 * TMMWORLD website leads -> Google Sheet.
 *
 * 1. Create a Google Sheet. Extensions > Apps Script. Paste this file.
 * 2. Set NOTIFY_EMAIL below (hot leads are emailed there as well).
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL and add it in Vercel as the environment variable
 *    LEAD_WEBHOOK_URL (Project > Settings > Environment Variables), then redeploy.
 */

const NOTIFY_EMAIL = ""; // e.g. "you@example.com"; leave empty to skip email alerts

const COLUMNS = [
  "receivedAt", "tier", "score", "name", "business", "city", "phone", "email",
  "services", "profile", "budget", "timeline", "note", "page", "channel", "lang", "message",
];

function doPost(e) {
  const lead = JSON.parse(e.postData.contents || "{}");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS.concat(["status"]));
  sheet.appendRow(COLUMNS.map((c) => lead[c] ?? "").concat(["new"]));

  if (NOTIFY_EMAIL && lead.tier === "hot") {
    MailApp.sendEmail(NOTIFY_EMAIL, `Hot lead: ${lead.business || lead.name}`, lead.message || JSON.stringify(lead, null, 2));
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

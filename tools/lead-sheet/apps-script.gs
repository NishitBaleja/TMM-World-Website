/**
 * TMMWORLD website leads -> Google Sheet.
 *
 * 1. Create a Google Sheet. Extensions > Apps Script. Paste this file.
 * 2. Check NOTIFY_EMAIL below: every enquiry is emailed there.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL and add it in Vercel as the environment variable
 *    LEAD_WEBHOOK_URL (Project > Settings > Environment Variables), then redeploy.
 */

const NOTIFY_EMAIL = "admin@tmm-world.com"; // leave empty to only store leads in the sheet

const COLUMNS = [
  "receivedAt", "tier", "score", "name", "business", "city", "phone", "email",
  "services", "profile", "budget", "timeline", "note", "page", "channel", "lang", "message",
];

function doPost(e) {
  const lead = JSON.parse(e.postData.contents || "{}");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS.concat(["status"]));
  sheet.appendRow(COLUMNS.map((c) => lead[c] ?? "").concat(["new"]));

  if (NOTIFY_EMAIL) {
    const tier = String(lead.tier || "").toUpperCase();
    const options = /\S+@\S+\.\S+/.test(lead.email || "") ? { replyTo: lead.email } : {};
    MailApp.sendEmail(NOTIFY_EMAIL, `[${tier}] New enquiry: ${lead.business || lead.name}`, lead.message || JSON.stringify(lead, null, 2), options);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

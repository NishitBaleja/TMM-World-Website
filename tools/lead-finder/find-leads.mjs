#!/usr/bin/env node
// TMMWORLD lead finder.
//
// Finds businesses through the official Google Places API, checks their
// public website for problems TMMWORLD can fix, scores each one and writes a
// CSV with a draft first message. It never sends anything: a person reviews
// every lead and decides whether to reach out.
//
// Usage:
//   GOOGLE_PLACES_API_KEY=... node tools/lead-finder/find-leads.mjs
//   node tools/lead-finder/find-leads.mjs --segments clinics,interiors --limit 40
//   node tools/lead-finder/find-leads.mjs --audit https://example.com   (check one site, no API key needed)

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SEGMENTS } from "./segments.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(HERE, "output");
const SEEN_FILE = path.join(OUT_DIR, "seen.json");
const SITE = "https://tmm-world.com";
const UA = "Mozilla/5.0 (compatible; TMMWORLD-site-check/1.0)";

// ---------- args ----------
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => {
    if (a.startsWith("--")) acc.push([a.slice(2), all[i + 1] && !all[i + 1].startsWith("--") ? all[i + 1] : true]);
    return acc;
  }, [])
);

// ---------- website audit ----------
export async function auditWebsite(url) {
  const issues = [];
  const result = { reachable: false, https: false, seconds: null, issues };
  if (!url) {
    issues.push("no website listed on Google");
    return result;
  }

  let res, html;
  const started = Date.now();
  try {
    res = await fetch(url, { redirect: "follow", headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
    html = await res.text();
  } catch {
    issues.push("website did not load");
    return result;
  }
  result.seconds = Math.round((Date.now() - started) / 100) / 10;
  result.reachable = res.ok;
  result.https = res.url.startsWith("https://");
  if (!res.ok) issues.push(`website returns an error (${res.status})`);
  if (!result.https) issues.push("no https: browsers mark the site 'not secure'");
  if (result.seconds > 4) issues.push(`slow to load (${result.seconds}s for the first page)`);

  const lower = html.toLowerCase();
  const kb = Math.round(Buffer.byteLength(html) / 1024);
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) issues.push("not mobile-friendly (no viewport tag)");
  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] || "").trim();
  if (!title || title.length < 10) issues.push("missing or weak page title");
  if (!/<meta[^>]+name=["']description["']/i.test(html)) issues.push("no meta description for Google");
  if (!lower.includes("instagram.com")) issues.push("no instagram link on the website");
  if (!/wa\.me|api\.whatsapp\.com|whatsapp/.test(lower)) issues.push("no whatsapp contact on the website");
  const years = [...html.matchAll(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/gi)].map((m) => +m[1]);
  const latest = years.length ? Math.max(...years) : null;
  if (latest && latest < new Date().getFullYear() - 2) issues.push(`footer still says ${latest}: site looks unmaintained`);
  if (/wix\.com|weebly|blogspot|godaddysites/.test(lower)) issues.push("built on a basic site builder");
  if (/under construction|coming soon/.test(lower) && kb < 30) issues.push("site is a placeholder ('coming soon')");
  result.title = title;
  result.kb = kb;
  return result;
}

// ---------- scoring & message ----------
function score(place, audit) {
  let s = 0;
  const reviews = place.userRatingCount || 0;
  // An established business (people review it) with a weak online presence is the best fit.
  if (reviews >= 50) s += 2;
  if (reviews >= 200) s += 1;
  if ((place.rating || 0) >= 4.2) s += 1;
  if (!place.websiteUri) s += 3;
  s += Math.min(audit.issues.length, 5);
  if (place.nationalPhoneNumber) s += 1;
  return s;
}

function tier(s) {
  return s >= 8 ? "A" : s >= 5 ? "B" : "C";
}

// How each audit finding reads in a friendly first message.
const SAY = [
  [/^website did not load/, "the website didn't load when I tried it"],
  [/^website returns an error/, "the website shows an error page"],
  [/^no https/, "it isn't on https, so browsers label it 'not secure'"],
  [/^slow to load/, "it takes a while to load on a normal connection"],
  [/^not mobile-friendly/, "it doesn't adapt well to phone screens, where most customers will see it"],
  [/^footer still says/, "it looks like it hasn't been updated in a while"],
  [/^site is a placeholder/, "it still shows a 'coming soon' page"],
  [/^no whatsapp contact/, "there's no quick way to message you on WhatsApp from it"],
  [/^missing or weak page title|^no meta description/, "it doesn't describe your business clearly in Google results"],
];

function friendly(issues) {
  const out = [];
  for (const issue of issues) {
    const hit = SAY.find(([re]) => re.test(issue));
    if (hit && !out.includes(hit[1])) out.push(hit[1]);
  }
  return out.slice(0, 2);
}

function draftMessage(place, audit, segment) {
  const name = place.displayName?.text || "your business";
  const top = friendly(audit.issues);
  const proof = place.userRatingCount
    ? `Your ${place.rating}★ rating from ${place.userRatingCount} Google reviews shows customers already like what you do.`
    : "";
  const problem = !place.websiteUri
    ? "I couldn't find a website for you on Google, so people who search for you have nowhere to land."
    : top.length
      ? `I had a quick look at your website and noticed that ${top.join(", and ")}.`
      : "I had a quick look at your online presence and think there's room to make it match the quality of your work.";
  return [
    `Hi ${name} team,`,
    "",
    `I'm Nishit from TMMWORLD, a branding and marketing studio working with ${segment.industry} businesses in Ahmedabad. ${proof}`.trim(),
    "",
    problem,
    "",
    `If useful, I can send a short, free note on 3 things I'd fix first. Here's how we work: ${SITE}${segment.page}`,
    "",
    "If this isn't relevant, just reply 'no' and I won't message again.",
  ].join("\n");
}

// ---------- google places ----------
const FIELDS = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.websiteUri",
  "places.nationalPhoneNumber",
  "places.rating",
  "places.userRatingCount",
  "places.googleMapsUri",
  "places.businessStatus",
  "nextPageToken",
].join(",");

async function searchPlaces(query, limit, key) {
  const places = [];
  let pageToken;
  do {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
      body: JSON.stringify({ textQuery: query, pageSize: 20, regionCode: "IN", languageCode: "en", ...(pageToken ? { pageToken } : {}) }),
    });
    if (!res.ok) throw new Error(`Places API ${res.status}: ${await res.text()}`);
    const data = await res.json();
    places.push(...(data.places || []));
    pageToken = data.nextPageToken;
  } while (pageToken && places.length < limit);
  return places.slice(0, limit).filter((p) => p.businessStatus !== "CLOSED_PERMANENTLY");
}

// ---------- csv ----------
const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const toCsv = (rows) => [Object.keys(rows[0]).map(csvCell).join(","), ...rows.map((r) => Object.values(r).map(csvCell).join(","))].join("\n");

async function pool(items, size, fn) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    })
  );
  return out;
}

// ---------- main ----------
async function main() {
  if (args.audit) {
    console.log(JSON.stringify(await auditWebsite(args.audit), null, 2));
    return;
  }

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    console.error("Set GOOGLE_PLACES_API_KEY (see tools/lead-finder/README.md).");
    process.exit(1);
  }

  const wanted = typeof args.segments === "string" ? args.segments.split(",") : SEGMENTS.map((s) => s.id);
  const limit = Number(args.limit) || 20;
  const segments = SEGMENTS.filter((s) => wanted.includes(s.id));

  await mkdir(OUT_DIR, { recursive: true });
  const seen = new Set(existsSync(SEEN_FILE) ? JSON.parse(await readFile(SEEN_FILE, "utf8")) : []);
  const rows = [];

  for (const segment of segments) {
    process.stdout.write(`searching: ${segment.query} … `);
    const places = (await searchPlaces(segment.query, limit, key)).filter((p) => !seen.has(p.id));
    console.log(`${places.length} new`);

    const audited = await pool(places, 4, async (place) => ({ place, audit: await auditWebsite(place.websiteUri) }));
    for (const { place, audit } of audited) {
      const s = score(place, audit);
      rows.push({
        priority: tier(s),
        score: s,
        business: place.displayName?.text || "",
        segment: segment.industry,
        rating: place.rating ?? "",
        reviews: place.userRatingCount ?? "",
        phone: place.nationalPhoneNumber || "",
        website: place.websiteUri || "",
        maps: place.googleMapsUri || "",
        address: place.formattedAddress || "",
        issues: audit.issues.join("; "),
        pitch_page: `${SITE}${segment.page}`,
        draft_message: draftMessage(place, audit, segment),
        status: "to review",
      });
      seen.add(place.id);
    }
  }

  if (!rows.length) {
    console.log("No new businesses found. Try other segments or a higher --limit.");
    return;
  }

  rows.sort((a, b) => b.score - a.score);
  const file = path.join(OUT_DIR, `leads-${new Date().toISOString().slice(0, 10)}.csv`);
  await writeFile(file, toCsv(rows));
  await writeFile(SEEN_FILE, JSON.stringify([...seen]));

  const counts = rows.reduce((c, r) => ((c[r.priority] = (c[r.priority] || 0) + 1), c), {});
  console.log(`\n${rows.length} leads → ${file}`);
  console.log(`priority A: ${counts.A || 0}   B: ${counts.B || 0}   C: ${counts.C || 0}`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});

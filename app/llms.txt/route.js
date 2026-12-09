import { SITE_URL, BUSINESS, SERVICES, SERVICE_IDS } from "@/lib/seo";
import { LANDING_GROUPS, HUB_SLUG, getLanding } from "@/lib/landing";
import { INSIGHT_GROUPS } from "@/lib/insights";

// /llms.txt: a plain-text map of the site for AI answer engines (GEO).
// Generated from the same data as the pages, so it never goes stale.
export const dynamic = "force-static";

export function GET() {
  const hub = getLanding(HUB_SLUG);
  const lines = [
    "# TMMWORLD",
    "",
    `> ${BUSINESS.description} All work is custom-built; the agency does not use templates.`,
    "",
    "## Key facts",
    "",
    "- Name: TMMWORLD (TMM-WORLD)",
    "- Type: Full-stack marketing and branding agency",
    `- Founded: ${BUSINESS.foundingYear}`,
    `- Founder & CEO: ${BUSINESS.founder}`,
    "- Address: 306, Neo Square, Pandit Nehru Marg, Indradeep Society, Jamnagar, Gujarat 361006, India",
    "- Serves: Ahmedabad (first focus market), Jamnagar, Gujarat, India and international clients",
    "- Ahmedabad clients: remote collaboration day to day; in-person workshops and shoots in Ahmedabad when a project needs them",
    `- Email: ${BUSINESS.email}`,
    "- WhatsApp: +91 63528 67550 (https://wa.me/916352867550)",
    `- Instagram: ${BUSINESS.instagram}`,
    "- Website languages: English, French",
    "",
    "## Core services",
    "",
    ...SERVICE_IDS.map((id) => `- [${SERVICES[id].name}](${SITE_URL}/services/${id}): ${SERVICES[id].seoDescription}`),
    "",
    "## Services in Ahmedabad",
    "",
    `- [${hub.serviceName}](${SITE_URL}/${hub.slug}): ${hub.summary}`,
  ];

  for (const group of LANDING_GROUPS) {
    lines.push("", `### ${group.name.charAt(0).toUpperCase() + group.name.slice(1)}`, "");
    for (const page of group.pages) {
      lines.push(`- [${page.serviceName}](${SITE_URL}/${page.slug}): ${page.summary}`);
    }
  }

  if (INSIGHT_GROUPS.some((g) => g.articles.length)) lines.push("", "## Guides", "");
  for (const group of INSIGHT_GROUPS) {
    for (const a of group.articles) {
      lines.push(`- [${a.title.charAt(0).toUpperCase() + a.title.slice(1)}](${SITE_URL}/insights/${a.slug}): ${a.dek}`);
    }
  }

  lines.push(
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): Overview of TMMWORLD, its philosophy, services and FAQs`,
    `- [Services](${SITE_URL}/services): Every service TMMWORLD offers, grouped by discipline`,
    ...(INSIGHT_GROUPS.some((g) => g.articles.length)
      ? [`- [Insights](${SITE_URL}/insights): Guides on branding, personal branding and marketing`]
      : []),
    `- [Company](${SITE_URL}/company): About the company, founder, team and office location`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    ""
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

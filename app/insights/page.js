import { notFound } from "next/navigation";
import InsightsIndex from "@/components/insights/InsightsIndex";
import JsonLd from "@/components/global/JsonLd";
import { INSIGHT_GROUPS, INSIGHTS, readingMinutes } from "@/lib/insights";
import { landingLinks } from "@/lib/linking";
import { HUB_SLUG } from "@/lib/landing";
import { SITE_URL, graph, pageMetadata, webPageSchema, breadcrumbSchema, itemListSchema } from "@/lib/seo";

const title = "Insights: Branding, Personal Branding & Marketing Guides";
const description =
  "Guides from TMMWORLD on branding costs in Ahmedabad, personal branding for founders, brand strategy, storytelling, Google vs Meta ads and choosing an agency.";

export const metadata = pageMetadata({ title, description, path: "/insights", englishOnly: true });

const url = `${SITE_URL}/insights`;

export default function InsightsPage() {
  if (!INSIGHTS.length) notFound();
  const groups = INSIGHT_GROUPS.filter((g) => g.articles.length).map((g) => ({
    id: g.id,
    name: g.name,
    links: g.articles.map((a) => ({
      href: `/insights/${a.slug}`,
      label: a.title,
      summary: a.dek,
      kicker: `${a.category} · ${readingMinutes(a)} min read`,
    })),
  }));

  const hubLinks = landingLinks([
    HUB_SLUG,
    "branding-agency-in-ahmedabad",
    "personal-branding-agency-in-ahmedabad",
    "performance-marketing-agency-in-ahmedabad",
  ]);

  const schema = graph(
    webPageSchema({ url, name: `${title} | TMMWORLD`, description, type: "CollectionPage" }),
    itemListSchema({
      id: `${url}#guides`,
      name: "TMMWORLD guides",
      items: INSIGHTS.map((a) => ({ name: a.title, url: `${url}/${a.slug}` })),
    }),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Insights", url },
    ])
  );

  return (
    <>
      <JsonLd data={schema} />
      <InsightsIndex groups={groups} hubLinks={hubLinks} />
    </>
  );
}

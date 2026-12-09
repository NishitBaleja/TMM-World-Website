import { SITE_URL, SERVICE_IDS } from "@/lib/seo";
import { LANDING_PAGES, HUB_SLUG, LANDING_UPDATED } from "@/lib/landing";
import { INSIGHTS } from "@/lib/insights";

export default function sitemap() {
  const lastModified = new Date();

  const corePages = [
    { path: "", priority: 1.0 },
    { path: "/expertise", priority: 0.9 },
    { path: "/company", priority: 0.8 },
    ...(INSIGHTS.length ? [{ path: "/insights", priority: 0.7 }] : []),
    ...SERVICE_IDS.map((id) => ({ path: `/services/${id}`, priority: 0.9 })),
  ].map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));

  const ahmedabadPages = LANDING_PAGES.map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    lastModified: new Date(LANDING_UPDATED),
    changeFrequency: "monthly",
    priority: page.slug === HUB_SLUG ? 0.9 : 0.8,
  }));

  const guides = INSIGHTS.map((article) => ({
    url: `${SITE_URL}/insights/${article.slug}`,
    lastModified: new Date(article.updated),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...corePages, ...ahmedabadPages, ...guides];
}

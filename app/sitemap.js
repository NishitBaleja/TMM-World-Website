import { SITE_URL, SERVICE_IDS } from "@/lib/seo";

export default function sitemap() {
  const lastModified = new Date();

  const pages = [
    { path: "", priority: 1.0 },
    { path: "/expertise", priority: 0.9 },
    { path: "/company", priority: 0.8 },
    ...SERVICE_IDS.map((id) => ({ path: `/services/${id}`, priority: 0.9 })),
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}

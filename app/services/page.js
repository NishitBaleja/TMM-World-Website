import ExpertisePageClient from "@/components/expertise-page/ExpertisePageClient";
import JsonLd from "@/components/global/JsonLd";
import { siteContent } from "@/lib/content";
import { SITE_URL, graph, pageMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";

const { groups } = siteContent.servicesPage;

const title = "Services – Branding, Personal Branding, Marketing & Web";
const description =
  "TMMWORLD's services: brand strategy, naming and identity, personal branding for founders and leaders, performance marketing, social media and content, and website and web app development.";

export const metadata = pageMetadata({ title, description, path: "/services" });

const url = `${SITE_URL}/services`;
const schema = graph(
  webPageSchema({ url, name: title, description, type: "CollectionPage" }),
  {
    "@type": "ItemList",
    "@id": `${url}#services`,
    name: "TMMWORLD services",
    itemListElement: groups.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.name.charAt(0).toUpperCase() + g.name.slice(1),
      url: `${SITE_URL}${g.detailHref}`,
    })),
  },
  breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Services", url },
  ])
);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={schema} />
      <ExpertisePageClient />
    </>
  );
}

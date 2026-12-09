import ExpertisePageClient from "@/components/expertise-page/ExpertisePageClient";
import JsonLd from "@/components/global/JsonLd";
import {
  SITE_URL,
  SERVICES,
  SERVICE_IDS,
  graph,
  pageMetadata,
  webPageSchema,
  breadcrumbSchema,
  serviceUrl,
} from "@/lib/seo";

const title = "Services – Brand Building, Web Development & Social Media";
const description =
  "TMMWORLD's services in Jamnagar, Gujarat: brand building and identity design, custom website and web app development, and social media management for businesses in India and worldwide.";

export const metadata = pageMetadata({ title, description, path: "/expertise" });

const url = `${SITE_URL}/expertise`;
const schema = graph(
  webPageSchema({ url, name: title, description, type: "CollectionPage" }),
  {
    "@type": "ItemList",
    "@id": `${url}#services`,
    name: "TMMWORLD services",
    itemListElement: SERVICE_IDS.map((id, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: SERVICES[id].name,
      url: serviceUrl(id),
    })),
  },
  breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Expertise", url },
  ])
);

export default function ExpertisePage() {
  return (
    <>
      <JsonLd data={schema} />
      <ExpertisePageClient />
    </>
  );
}

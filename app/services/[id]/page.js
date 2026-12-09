import { notFound } from "next/navigation";
import ServicePageClient from "@/components/services-page/ServicePageClient";
import JsonLd from "@/components/global/JsonLd";
import { siteContent } from "@/lib/content";
import { getServiceFaqs } from "@/lib/faq";
import {
  SITE_URL,
  SERVICES,
  SERVICE_IDS,
  graph,
  pageMetadata,
  webPageSchema,
  breadcrumbSchema,
  serviceSchema,
  faqSchema,
  serviceUrl,
} from "@/lib/seo";

// Only the known services exist; any other /services/* URL returns a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const service = SERVICES[id];
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${id}`,
  });
}

export default async function ServiceDetailPage({ params }) {
  const { id } = await params;
  const service = SERVICES[id];
  if (!service) notFound();

  const url = serviceUrl(id);
  const schema = graph(
    webPageSchema({
      url,
      name: service.seoTitle,
      description: service.seoDescription,
      about: { "@id": `${url}#service` },
    }),
    serviceSchema(id),
    faqSchema(getServiceFaqs(siteContent, id), url),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Expertise", url: `${SITE_URL}/expertise` },
      { name: service.name, url },
    ])
  );

  return (
    <>
      <JsonLd data={schema} />
      <ServicePageClient serviceId={id} />
    </>
  );
}

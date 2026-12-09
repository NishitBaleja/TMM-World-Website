import CompanyPageClient from "@/components/company-page/CompanyPageClient";
import JsonLd from "@/components/global/JsonLd";
import {
  SITE_URL,
  graph,
  pageMetadata,
  webPageSchema,
  breadcrumbSchema,
  founderSchema,
  ORG_ID,
} from "@/lib/seo";

const title = "About TMMWORLD – Founder Nishit Baleja & Team";
const description =
  "About TMMWORLD, a brand building, web development and social media agency in Jamnagar, Gujarat, founded in 2021 by Nishit Baleja. Meet the team, our office location and what we do.";

export const metadata = pageMetadata({ title, description, path: "/company" });

const url = `${SITE_URL}/company`;
const schema = graph(
  webPageSchema({ url, name: title, description, type: "AboutPage", about: { "@id": ORG_ID } }),
  founderSchema(),
  breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Company", url },
  ])
);

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={schema} />
      <CompanyPageClient />
    </>
  );
}

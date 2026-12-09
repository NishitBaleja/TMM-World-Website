import { notFound } from "next/navigation";
import LandingPage from "@/components/landing/LandingPage";
import JsonLd from "@/components/global/JsonLd";
import { LANDING_SLUGS, LANDING_GROUPS, HUB_SLUG, getLanding } from "@/lib/landing";
import { landingLinks, insightLinks } from "@/lib/linking";
import { stripRich } from "@/lib/rich";
import {
  SITE_URL,
  graph,
  pageMetadata,
  webPageSchema,
  breadcrumbSchema,
  cityServiceSchema,
  faqSchema,
  itemListSchema,
} from "@/lib/seo";

// Only the registered keyword pages exist; any other /<slug> is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${slug}`,
    englishOnly: true,
    ogImage: false, // supplied by ./opengraph-image.js
  });
}

export default async function AhmedabadPage({ params }) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) notFound();

  const url = `${SITE_URL}/${slug}`;
  const isHub = slug === HUB_SLUG;
  const hubCrumb = { name: "Ahmedabad", href: `/${HUB_SLUG}` };
  const crumbs = isHub
    ? [{ name: "Home", href: "/" }, { name: "Ahmedabad", href: `/${HUB_SLUG}` }]
    : [{ name: "Home", href: "/" }, hubCrumb, { name: page.navLabel.replace(/ in ahmedabad$/i, ""), href: `/${slug}` }];

  const related = landingLinks(isHub ? [] : [...new Set([...page.related, HUB_SLUG])].filter((s) => s !== slug));
  const guides = insightLinks(page.guides);

  const directory = isHub
    ? {
        heading: "every service we offer in ahmedabad",
        groups: LANDING_GROUPS.filter((g) => g.pages.length).map((g) => ({ id: g.id, name: g.name, pages: g.pages })),
      }
    : null;

  const schema = graph(
    webPageSchema({
      url,
      name: `${page.metaTitle} | TMMWORLD`,
      description: page.metaDescription,
      about: { "@id": `${url}#service` },
    }),
    cityServiceSchema({
      url,
      name: page.serviceName,
      serviceType: page.serviceType,
      description: stripRich(page.lead[0]),
      image: `${SITE_URL}${page.images[0]}`,
      offers: page.deliverables.items,
    }),
    faqSchema(page.faqs, url),
    breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.href === "/" ? "" : c.href}` }))),
    isHub &&
      itemListSchema({
        id: `${url}#services`,
        name: "TMMWORLD services in Ahmedabad",
        items: LANDING_GROUPS.flatMap((g) => g.pages).map((p) => ({ name: p.serviceName, url: `${SITE_URL}/${p.slug}` })),
      })
  );

  return (
    <>
      <JsonLd data={schema} />
      <LandingPage page={page} crumbs={crumbs} related={related} guides={guides} directory={directory} />
    </>
  );
}

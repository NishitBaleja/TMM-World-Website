import { notFound } from "next/navigation";
import ArticlePage from "@/components/insights/ArticlePage";
import JsonLd from "@/components/global/JsonLd";
import { INSIGHT_SLUGS, INSIGHTS, getInsight, readingMinutes, articleWords } from "@/lib/insights";
import { landingLinks, insightLinks } from "@/lib/linking";
import { SITE_URL, graph, pageMetadata, webPageSchema, breadcrumbSchema, articleSchema, faqSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return INSIGHT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/insights/${slug}`,
    englishOnly: true,
    type: "article",
    ogImage: false, // supplied by ./opengraph-image.js
    extraOpenGraph: {
      publishedTime: article.published,
      modifiedTime: article.updated,
      authors: [`${SITE_URL}/company`],
      section: article.category,
    },
  });
}

export default async function InsightPage({ params }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/insights/${slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Insights", href: "/insights" },
    { name: article.category, href: `/insights/${slug}` },
  ];

  // Two other guides from the same topic first, then the newest others.
  const others = [
    ...INSIGHTS.filter((a) => a.slug !== slug && a.category === article.category),
    ...INSIGHTS.filter((a) => a.slug !== slug && a.category !== article.category),
  ]
    .slice(0, 2)
    .map((a) => a.slug);

  const schema = graph(
    webPageSchema({ url, name: article.metaTitle, description: article.metaDescription, about: { "@id": `${url}#article` } }),
    articleSchema({
      url,
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.published,
      dateModified: article.updated,
      section: article.category,
      wordCount: articleWords(article),
      keywords: article.keywords,
    }),
    faqSchema(article.faqs, url),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Insights", url: `${SITE_URL}/insights` },
      { name: article.title, url },
    ])
  );

  return (
    <>
      <JsonLd data={schema} />
      <ArticlePage
        article={article}
        crumbs={crumbs}
        minutes={readingMinutes(article)}
        related={landingLinks(article.related)}
        more={insightLinks(others)}
      />
    </>
  );
}

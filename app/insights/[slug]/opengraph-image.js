import { renderOg, OG_SIZE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "TMMWORLD insights guide";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }) {
  const { slug } = await params;
  const article = getInsight(slug);
  const title = article ? article.title.charAt(0).toUpperCase() + article.title.slice(1) : "TMMWORLD Insights";
  return renderOg({
    kicker: "TMM-WORLD · INSIGHTS",
    title,
    subtitle: article ? `${article.category.charAt(0).toUpperCase() + article.category.slice(1)} guide by Nishit Baleja` : undefined,
  });
}

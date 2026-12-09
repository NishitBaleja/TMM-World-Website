import { renderOg, OG_SIZE } from "@/lib/og";
import { getLanding } from "@/lib/landing";

export const alt = "TMMWORLD service in Ahmedabad";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }) {
  const { slug } = await params;
  const page = getLanding(slug);
  return renderOg({
    kicker: "TMM-WORLD · AHMEDABAD",
    title: page ? page.metaTitle : "TMMWORLD",
    subtitle: page ? page.subtitle.charAt(0).toUpperCase() + page.subtitle.slice(1) : undefined,
  });
}

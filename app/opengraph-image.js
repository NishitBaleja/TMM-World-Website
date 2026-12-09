import { renderOg, OG_SIZE } from "@/lib/og";

// Social share image (WhatsApp, LinkedIn, X, Facebook, Google Discover) for the
// home page and every page without its own image.
export const alt = "TMMWORLD – Full-Stack Marketing & Branding Agency in Ahmedabad & Jamnagar";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg({
    title: "We build brand prominence.",
    subtitle: "Branding · Personal Branding · Performance Marketing · Web",
  });
}

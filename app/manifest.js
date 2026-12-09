import { BUSINESS } from "@/lib/seo";

export default function manifest() {
  return {
    name: "TMMWORLD – Brand Building & Web Development",
    short_name: "TMMWORLD",
    description: BUSINESS.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

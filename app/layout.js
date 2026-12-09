import "./globals.css";
import SmoothScroll from "@/components/global/SmoothScroll";
import PageTransition from "@/components/global/PageTransition";
import { LanguageProvider } from "@/lib/LanguageContext";
import JsonLd from "@/components/global/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  BUSINESS,
  KEYWORDS,
  graph,
  organizationSchema,
  founderSchema,
  websiteSchema,
} from "@/lib/seo";


export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TMMWORLD | Brand Building & Web Development Agency in Jamnagar",
    template: "%s | TMMWORLD",
  },
  description: BUSINESS.description,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  authors: [{ name: BUSINESS.founder, url: `${SITE_URL}/company` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "business",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "TMMWORLD | Brand Building & Web Development Agency in Jamnagar",
    description: BUSINESS.description,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    alternateLocale: ["fr_FR"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TMMWORLD | Brand Building & Web Development Agency in Jamnagar",
    description: BUSINESS.description,
  },
  // Local / geo signals
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Jamnagar",
  },
};

export const viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={graph(organizationSchema(), founderSchema(), websiteSchema())} />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#080808] text-[#e6e4e2] selection:bg-[#d4c3b3] selection:text-black"
        suppressHydrationWarning
      >

        <div className="grain-overlay" />
        <LanguageProvider>
          <SmoothScroll>
            <PageTransition>
              {children}
            </PageTransition>
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}

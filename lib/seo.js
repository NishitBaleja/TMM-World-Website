// Central SEO / AEO / GEO data and JSON-LD builders.
// Everything search engines and AI answer engines read about the business lives here,
// so names, URLs and contact details stay identical across every page.

import { siteContent } from "./content";

export const SITE_URL = "https://tmm-world.com";
export const SITE_NAME = "TMMWORLD";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/company#founder`;

export const BUSINESS = {
  legalName: "TMM-WORLD",
  alternateNames: ["TMM WORLD", "TMM-WORLD", "TMMWORLD Jamnagar"],
  description:
    "TMMWORLD is a brand building, web development and social media management agency based in Jamnagar, Gujarat, India. Founded in 2021 by Nishit Baleja, it builds custom brand identities, high-performance websites and web applications, and social media strategies for businesses in India and worldwide.",
  shortDescription:
    "Brand building, web development and social media management agency in Jamnagar, Gujarat, India.",
  foundingYear: "2021",
  founder: siteContent.company.founder.name,
  email: siteContent.global.contactEmail,
  telephone: "+91-6352867550",
  whatsapp: siteContent.global.socials.whatsapp,
  instagram: siteContent.global.socials.instagram,
  logo: `${SITE_URL}/images/tmm-world-logo.webp`,
  image: `${SITE_URL}/opengraph-image`,
  address: {
    streetAddress: "306, Neo Square, Pandit Nehru Marg, Indradeep Society",
    addressLocality: "Jamnagar",
    addressRegion: "Gujarat",
    postalCode: "361006",
    addressCountry: "IN",
  },
};

export const KEYWORDS = [
  "TMMWORLD",
  "TMM-WORLD",
  "brand building agency Jamnagar",
  "web development company Jamnagar",
  "website design Jamnagar",
  "social media management Jamnagar",
  "digital agency Gujarat",
  "branding agency India",
  "Next.js development agency",
  "custom web application development",
];

// Service names/descriptions used in schema + metadata (kept in English for crawlers).
export const SERVICES = {
  "brand-building": {
    name: "Brand Building",
    seoTitle: "Brand Building & Brand Identity Services in Jamnagar",
    seoDescription:
      "Brand building services by TMMWORLD in Jamnagar, Gujarat: visual identity, typography, colour palettes, design systems and brand guidelines for businesses in India and worldwide.",
    serviceType: "Brand identity and brand strategy",
  },
  "web-development": {
    name: "Web Development",
    seoTitle: "Custom Website & Web App Development in Jamnagar",
    seoDescription:
      "Custom website and web application development by TMMWORLD in Jamnagar, Gujarat. Fast Next.js sites, WebGL interfaces, backends and cloud deployment, built from scratch with no templates.",
    serviceType: "Website and web application development",
  },
  "social-media-management": {
    name: "Social Media Management",
    seoTitle: "Social Media Management & Content Strategy in Jamnagar",
    seoDescription:
      "Social media management by TMMWORLD in Jamnagar, Gujarat: content strategy, photography, video, copywriting, analytics-led scheduling and community growth.",
    serviceType: "Social media management and content strategy",
  },
};

export const SERVICE_IDS = Object.keys(SERVICES);

export function serviceUrl(id) {
  return `${SITE_URL}/services/${id}`;
}

function postalAddress() {
  return { "@type": "PostalAddress", ...BUSINESS.address };
}

export function organizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: BUSINESS.legalName,
    alternateName: BUSINESS.alternateNames,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: BUSINESS.logo },
    image: BUSINESS.image,
    description: BUSINESS.description,
    slogan: siteContent.home.hero.tagline,
    foundingDate: BUSINESS.foundingYear,
    founder: { "@id": FOUNDER_ID },
    email: BUSINESS.email,
    telephone: BUSINESS.telephone,
    address: postalAddress(),
    areaServed: [
      { "@type": "City", name: "Jamnagar" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "Country", name: "India" },
      "Worldwide",
    ],
    knowsAbout: [
      "Brand building",
      "Brand identity design",
      "Design systems",
      "Web development",
      "Next.js",
      "WebGL",
      "Web application development",
      "Social media management",
      "Content strategy",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: BUSINESS.email,
        telephone: BUSINESS.telephone,
        areaServed: "Worldwide",
        availableLanguage: ["English", "French"],
      },
    ],
    sameAs: [BUSINESS.instagram, BUSINESS.whatsapp],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "TMMWORLD services",
      itemListElement: SERVICE_IDS.map((id) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${serviceUrl(id)}#service` },
      })),
    },
  };
}

export function founderSchema() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: BUSINESS.founder,
    jobTitle: "Founder & CEO",
    worksFor: { "@id": ORG_ID },
    image: `${SITE_URL}${siteContent.company.founder.img}`,
    url: `${SITE_URL}/company`,
    description: siteContent.company.founder.description,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: BUSINESS.shortDescription,
    publisher: { "@id": ORG_ID },
    inLanguage: ["en", "fr"],
  };
}

export function serviceSchema(id) {
  const s = SERVICES[id];
  const details = siteContent.serviceDetails[id];
  return {
    "@type": "Service",
    "@id": `${serviceUrl(id)}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: details.extendedDesc,
    url: serviceUrl(id),
    image: `${SITE_URL}${details.images[0]}`,
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.name} process`,
      itemListElement: details.process.map((step) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: step.title, description: step.desc },
      })),
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs, url) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webPageSchema({ url, name, description, type = "WebPage", about }) {
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: about || { "@id": ORG_ID },
    inLanguage: "en",
  };
}

// Builds the graph the <JsonLd> component renders.
export function graph(...nodes) {
  return { "@context": "https://schema.org", "@graph": nodes.flat().filter(Boolean) };
}

// Shared Open Graph / Twitter metadata for a page.
export const OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "TMMWORLD – Brand Building & Web Development Agency in Jamnagar",
};

export function pageMetadata({ title, description, path }) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      alternateLocale: ["fr_FR"],
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

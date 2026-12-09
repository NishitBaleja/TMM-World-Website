// Registry of the Ahmedabad location pages (served at /<slug>).
// Each slug is the exact keyword the page targets, e.g.
// "personal-branding-agency-in-ahmedabad" -> /personal-branding-agency-in-ahmedabad

import { hubPage } from "./hub";
import { brandingPages } from "./branding";
import { personalBrandingPages } from "./personal-branding";
import { marketingPages } from "./marketing";
import { socialContentPages } from "./social-content";
import { webPages } from "./web";
import { industryPages } from "./industries";

export const HUB_SLUG = hubPage.slug;

export const LANDING_GROUPS = [
  { id: "branding", name: "branding & identity", pages: brandingPages },
  { id: "personal-branding", name: "personal branding", pages: personalBrandingPages },
  { id: "marketing", name: "performance & digital marketing", pages: marketingPages },
  { id: "social-content", name: "social media & content", pages: socialContentPages },
  { id: "web", name: "websites & web apps", pages: webPages },
  { id: "industries", name: "industries we serve", pages: industryPages },
];

export const LANDING_PAGES = [hubPage, ...LANDING_GROUPS.flatMap((g) => g.pages)];
export const LANDING_SLUGS = LANDING_PAGES.map((p) => p.slug);

const BY_SLUG = new Map(LANDING_PAGES.map((p) => [p.slug, p]));

export function getLanding(slug) {
  return BY_SLUG.get(slug) || null;
}

// Content last reviewed; used for sitemap lastModified.
export const LANDING_UPDATED = "2026-12-09";

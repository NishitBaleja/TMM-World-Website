// Lightweight link lists for client components (footer, home page).
// Kept separate from the page data so the full page copy never ships in client JS.
// Only list pages that are published; add a link here when its page goes live.

// Flip to true once the first guide in lib/insights is published; it shows the
// INSIGHTS links in the navbar and footer.
export const INSIGHTS_LIVE = false;

export const AHMEDABAD_HUB = "/marketing-agency-in-ahmedabad";

// Sitewide footer links: the highest-intent Ahmedabad keywords.
export const AHMEDABAD_FOOTER_LINKS = [
  { href: "/branding-agency-in-ahmedabad", label: "branding agency in ahmedabad" },
  { href: "/personal-branding-agency-in-ahmedabad", label: "personal branding agency in ahmedabad" },
  { href: "/logo-design-company-in-ahmedabad", label: "logo design company in ahmedabad" },
  { href: "/brand-strategy-agency-in-ahmedabad", label: "brand strategy agency in ahmedabad" },
  { href: "/linkedin-personal-branding-in-ahmedabad", label: "linkedin personal branding in ahmedabad" },
  { href: "/founder-personal-branding-in-ahmedabad", label: "founder personal branding in ahmedabad" },
  { href: "/brand-naming-agency-in-ahmedabad", label: "brand naming agency in ahmedabad" },
  { href: "/digital-marketing-agency-in-ahmedabad", label: "digital marketing agency in ahmedabad" },
  { href: "/performance-marketing-agency-in-ahmedabad", label: "performance marketing agency in ahmedabad" },
  { href: "/social-media-marketing-agency-in-ahmedabad", label: "social media marketing agency in ahmedabad" },
  { href: "/website-development-company-in-ahmedabad", label: "website development company in ahmedabad" },
  { href: "/creative-agency-in-ahmedabad", label: "creative agency in ahmedabad" },
  { href: AHMEDABAD_HUB, label: "all services in ahmedabad" },
];

// Home page "capabilities" section: one row per discipline the agency sells.
// Text lives in content.js / content_fr.js (bilingual); this maps ids to URLs.
// Disciplines whose Ahmedabad page is not live yet point at the closest live page.
export const CAPABILITY_LINKS = {
  "brand-naming": "/brand-naming-agency-in-ahmedabad",
  "logo-design": "/logo-design-company-in-ahmedabad",
  "brand-strategy": "/brand-strategy-agency-in-ahmedabad",
  "personal-branding": "/personal-branding-agency-in-ahmedabad",
  "performance-marketing": "/performance-marketing-agency-in-ahmedabad",
  "social-media": "/social-media-management-company-in-ahmedabad",
  "content-storytelling": "/content-strategy-agency-in-ahmedabad",
  "web-development": "/website-development-company-in-ahmedabad",
};

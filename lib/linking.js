// Builds internal-link objects between location pages and insights.
// Lives outside both registries so neither imports the other.

import { getLanding } from "./landing";
import { getInsight } from "./insights";

export function landingLinks(slugs = []) {
  return slugs
    .map(getLanding)
    .filter(Boolean)
    .map((p) => ({
      href: `/${p.slug}`,
      label: p.navLabel,
      summary: p.summary,
      kicker: "service · ahmedabad",
    }));
}

export function insightLinks(slugs = []) {
  return slugs
    .map(getInsight)
    .filter(Boolean)
    .map((a) => ({
      href: `/insights/${a.slug}`,
      label: a.title,
      summary: a.dek,
      kicker: "guide",
    }));
}

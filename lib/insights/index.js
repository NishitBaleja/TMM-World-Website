// Registry of the long-form guides served at /insights/<slug>.

import { brandingGuides } from "./branding";
import { personalBrandingGuides } from "./personal-branding";
import { marketingGuides } from "./marketing";
import { countWords } from "../rich";

export const INSIGHT_GROUPS = [
  { id: "branding-guides", name: "branding, naming & identity", articles: brandingGuides },
  { id: "personal-branding-guides", name: "personal branding", articles: personalBrandingGuides },
  { id: "marketing-guides", name: "marketing, content & websites", articles: marketingGuides },
];

export const INSIGHTS = INSIGHT_GROUPS.flatMap((g) => g.articles);
export const INSIGHT_SLUGS = INSIGHTS.map((a) => a.slug);

const BY_SLUG = new Map(INSIGHTS.map((a) => [a.slug, a]));

export function getInsight(slug) {
  return BY_SLUG.get(slug) || null;
}

function blockWords(block) {
  if (block.p) return countWords(block.p);
  if (block.note) return countWords(block.note);
  if (block.ul) return block.ul.reduce((n, item) => n + countWords(item), 0);
  if (block.steps) return block.steps.reduce((n, s) => n + countWords(s.title) + countWords(s.desc), 0);
  if (block.table) {
    return [block.table.head, ...block.table.rows].flat().reduce((n, cell) => n + countWords(cell), 0);
  }
  return 0;
}

export function articleWords(article) {
  let n = countWords(article.dek);
  for (const t of article.takeaways) n += countWords(t);
  for (const s of article.sections) {
    n += countWords(s.heading);
    for (const b of s.blocks) n += blockWords(b);
  }
  for (const f of article.faqs) n += countWords(f.q) + countWords(f.a);
  return n;
}

export function readingMinutes(article) {
  return Math.max(1, Math.round(articleWords(article) / 220));
}

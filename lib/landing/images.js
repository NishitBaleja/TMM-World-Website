// Portrait image sets for the location pages. The posters carry discipline
// names (brand building / social media / web development), so each set is
// matched to the topic of the pages that use it.

const set = (dir) => [1, 2, 3].map((n) => `/images/services/${dir}/0${n}.webp`);

const brand = set("brand-building");
const social = set("social-media-management");
const web = set("web-development");

export const IMAGES = {
  brand,
  social,
  web,
  // portraits for people-led pages
  personal: [brand[1], social[0], brand[2]],
  // campaigns and growth
  growth: [social[1], brand[0], social[2]],
  // one of each discipline
  fullStack: [brand[1], social[1], web[2]],
  // industry pages: brand, production, build
  industry: [brand[0], social[1], web[2]],
};

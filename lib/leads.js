// Shared by the website lead assistant (client) and /api/lead (server).
// Option ids are stable; labels are per language.

export const LEAD_OPEN_EVENT = "tmm:open-lead-assistant";

export const LEAD_STEPS = {
  services: {
    multi: true,
    options: [
      { id: "branding", en: "brand naming & identity", fr: "naming & identité" },
      { id: "strategy", en: "brand strategy", fr: "stratégie de marque" },
      { id: "personal-branding", en: "personal branding", fr: "marque personnelle" },
      { id: "ads", en: "performance marketing & ads", fr: "marketing à la performance & publicité" },
      { id: "social", en: "social media & content", fr: "réseaux sociaux & contenu" },
      { id: "web", en: "website or web app", fr: "site ou application web" },
      { id: "unsure", en: "not sure yet", fr: "je ne sais pas encore" },
    ],
  },
  profile: {
    options: [
      { id: "startup", en: "startup or new business", fr: "startup ou nouvelle entreprise" },
      { id: "established", en: "established business", fr: "entreprise établie" },
      { id: "founder", en: "founder or professional", fr: "fondateur ou professionnel" },
      { id: "doctor", en: "doctor or clinic", fr: "médecin ou clinique" },
      { id: "d2c", en: "e-commerce or d2c brand", fr: "e-commerce ou marque d2c" },
      { id: "other", en: "something else", fr: "autre" },
    ],
  },
  budget: {
    options: [
      { id: "lt50k", en: "under ₹50k", fr: "moins de 50 000 ₹" },
      { id: "50k-2l", en: "₹50k – ₹2 lakh", fr: "50 000 – 2 lakh ₹" },
      { id: "2l-5l", en: "₹2 – ₹5 lakh", fr: "2 – 5 lakh ₹" },
      { id: "5l+", en: "₹5 lakh +", fr: "plus de 5 lakh ₹" },
      { id: "unsure", en: "not sure yet", fr: "je ne sais pas encore" },
    ],
  },
  timeline: {
    options: [
      { id: "now", en: "this month", fr: "ce mois-ci" },
      { id: "soon", en: "in 1–3 months", fr: "dans 1 à 3 mois" },
      { id: "exploring", en: "just exploring", fr: "je me renseigne" },
    ],
  },
};

export function optionLabel(step, id, lang = "en") {
  const opt = LEAD_STEPS[step].options.find((o) => o.id === id);
  return opt ? opt[lang] || opt.en : id;
}

// Rough priority so the team can answer the best-fit enquiries first.
export function scoreLead({ budget, timeline, services = [], phone, email }) {
  let score = 0;
  score += { "5l+": 4, "2l-5l": 3, "50k-2l": 2, lt50k: 0, unsure: 1 }[budget] ?? 0;
  score += { now: 3, soon: 2, exploring: 0 }[timeline] ?? 0;
  if (services.includes("personal-branding")) score += 1; // main focus
  if (services.filter((s) => s !== "unsure").length >= 2) score += 1;
  if (phone || email) score += 1;
  const tier = score >= 7 ? "hot" : score >= 4 ? "warm" : "cool";
  return { score, tier };
}

// The message the visitor sends us on WhatsApp or email (always in English,
// so the team reads every enquiry the same way).
export function leadMessage(lead) {
  const services = (lead.services || []).map((s) => optionLabel("services", s)).join(", ");
  const lines = [
    "Hi TMMWORLD, I'd like to discuss a project.",
    "",
    `Name: ${lead.name}`,
    lead.business ? `Business: ${lead.business}` : null,
    lead.city ? `City: ${lead.city}` : null,
    `Looking for: ${services || "not sure yet"}`,
    `About us: ${optionLabel("profile", lead.profile)}`,
    `Budget: ${optionLabel("budget", lead.budget)}`,
    `Start: ${optionLabel("timeline", lead.timeline)}`,
    lead.phone ? `Phone: ${lead.phone}` : null,
    lead.email ? `Email: ${lead.email}` : null,
    ...(lead.note ? ["", `Note: ${lead.note}`] : []),
    "",
    `(sent from ${lead.page || "the website"})`,
  ];
  return lines.filter((l) => typeof l === "string").join("\n");
}

// FAQ helpers shared by the visible FAQ section (client) and FAQPage schema (server),
// so the structured data always matches what is shown on the page.

export function getHomeFaqs(content) {
  return content.faq.home;
}

export function getServiceFaqs(content, serviceId) {
  const details = content.serviceDetails[serviceId];
  const custom = content.faq.services[serviceId] || [];
  if (!details) return custom;

  const processFaq = {
    q: content.ui.faqProcessQuestion(details.title),
    a: details.process
      .map((step, i) => `${i + 1}. ${capitalize(step.title)}: ${step.desc}`)
      .join(" "),
  };
  return [...custom, processFaq];
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

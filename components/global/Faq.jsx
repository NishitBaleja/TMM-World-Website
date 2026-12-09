"use client";
import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { getHomeFaqs, getServiceFaqs } from "@/lib/faq";

// Visible FAQ section. Uses native <details> so answers are in the HTML for
// crawlers and AI answer engines, and work without JavaScript.
// Pass `items` (and optionally `heading`) to show page-specific questions.
export default function Faq({ serviceId, items, heading, className = "" }) {
  const { content } = useLanguage();
  const faqs = items || (serviceId ? getServiceFaqs(content, serviceId) : getHomeFaqs(content));
  if (!faqs?.length) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`relative z-10 w-full py-20 md:py-28 px-6 sm:px-16 lg:px-24 max-w-7xl mx-auto ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <span className="text-[#908e8b] text-[10px] tracking-[0.25em] uppercase font-semibold">
            {content.ui.faqLabel}
          </span>
          <h2
            id="faq-heading"
            className="font-serif text-3xl md:text-4xl text-[#e6e4e2] font-light lowercase"
          >
            {heading || content.ui.faqHeading}
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col w-full border-t border-white/5">
          {faqs.map((item, idx) => (
            <details key={idx} className="group border-b border-white/5 py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif text-lg sm:text-xl text-[#e6e4e2] font-light leading-snug">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-[#908e8b] pt-1 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light max-w-2xl">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

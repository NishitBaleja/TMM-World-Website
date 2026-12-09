"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import { useLanguage } from "@/lib/LanguageContext";
import LanguageFadeWrapper from "@/components/global/LanguageFadeWrapper";
import Link from "next/link";

const STRIKE =
  "absolute left-0 top-1/2 w-full h-[1px] bg-[#d4c3b3] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100";

function ServiceGroup({ group, imageLeft, includedLabel, viewDetails }) {
  return (
    <article
      id={group.id}
      className="project-card-section scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center px-6 sm:px-12 md:px-20 lg:px-24"
    >
      {/* Image */}
      <div className={`col-span-1 lg:col-span-6 flex justify-center items-center ${imageLeft ? "" : "lg:order-2"}`}>
        <div
          className="reveal-image w-full max-w-lg aspect-[3/4] bg-[#0c0c0c] border border-white/5 relative overflow-hidden group shadow-2xl"
          role="img"
          aria-label={group.name}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${group.img})`, backgroundColor: "#0d0d0d" }}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
        </div>
      </div>

      {/* Content */}
      <div className={`col-span-1 lg:col-span-6 flex flex-col gap-6 text-left relative ${imageLeft ? "" : "lg:order-1"}`}>
        <div
          className="absolute -left-12 lg:-left-16 top-0 text-[9px] uppercase tracking-[0.3em] text-white font-medium select-none pointer-events-none hidden sm:block"
          style={{ writingMode: "vertical-lr" }}
        >
          {group.label}
        </div>

        <div className="flex items-baseline gap-4 select-none reveal-text">
          <span className="font-mono text-xs text-[#908e8b]">{group.num}</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#e6e4e2] font-light lowercase">{group.name}</h2>
        </div>

        <div className="flex flex-col gap-4 max-w-md">
          <p className="reveal-text font-serif text-lg text-[#e6e4e2] leading-snug font-light italic">{group.lead}</p>
          <p className="reveal-text text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light">{group.description}</p>
        </div>

        <div className="reveal-text flex flex-col gap-3 max-w-md pt-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#908e8b] font-semibold">{includedLabel}</span>
          <ul className="border-t border-white/5">
            {group.items.map((item) => (
              <li key={item.href} className="border-b border-white/5">
                <Link
                  href={item.href}
                  className="group flex items-center justify-between py-3 text-sm text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors lowercase"
                >
                  <span className="relative">
                    {item.name}
                    <span className={STRIKE} />
                  </span>
                  <span aria-hidden="true" className="text-[#908e8b] group-hover:text-[#d4c3b3] transition-colors">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal-text pt-2 relative group w-fit">
          <Link
            href={group.detailHref}
            className="font-serif text-xs text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors pb-1 lowercase block relative"
          >
            {viewDetails}
            <span className={STRIKE} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ExpertiseShowcase() {
  const { content } = useLanguage();
  const containerRef = useRef(null);
  const page = content.servicesPage;

  useGSAP(() => {
    const sections = containerRef.current?.querySelectorAll(".project-card-section");
    sections?.forEach((sec) => {
      const trigger = { trigger: sec, start: "top 75%", toggleActions: "play none none none" };
      gsap.fromTo(
        sec.querySelectorAll(".reveal-text"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "power2.out", scrollTrigger: trigger }
      );
      const imgEl = sec.querySelector(".reveal-image");
      if (imgEl) {
        gsap.fromTo(
          imgEl,
          { opacity: 0, scale: 1.03, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power2.out", scrollTrigger: trigger }
        );
      }
    });
  }, { scope: containerRef });

  return (
    <LanguageFadeWrapper>
      <main
        ref={containerRef}
        className="w-full flex flex-col gap-36 md:gap-52 lg:gap-64 py-24 md:py-36 max-w-7xl mx-auto z-10 relative"
      >
        {page.groups.map((group, idx) => (
          <ServiceGroup
            key={group.id}
            group={group}
            imageLeft={idx % 2 === 0}
            includedLabel={page.includedLabel}
            viewDetails={content.ui.viewDetails}
          />
        ))}

        {/* Industries */}
        <section
          id="industries"
          className="project-card-section scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 px-6 sm:px-12 md:px-20 lg:px-24"
        >
          <div className="lg:col-span-5 flex flex-col gap-4 relative">
            <div
              className="absolute -left-12 lg:-left-16 top-0 text-[9px] uppercase tracking-[0.3em] text-white font-medium select-none pointer-events-none hidden sm:block"
              style={{ writingMode: "vertical-lr" }}
            >
              {page.industriesLabel}
            </div>
            <h2 className="reveal-text font-serif text-3xl sm:text-4xl md:text-5xl text-[#e6e4e2] font-light lowercase">
              {page.industriesHeading}
            </h2>
            <p className="reveal-text text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light max-w-sm">{page.industriesText}</p>
          </div>
          <ul className="reveal-text lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-12 border-t border-white/5">
            {page.industries.map((item, i) => (
              <li key={item.href} className="border-b border-white/5">
                <Link
                  href={item.href}
                  className="group flex items-baseline gap-4 py-5 text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors"
                >
                  <span className="font-mono text-xs text-[#908e8b]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative font-serif text-xl lowercase">
                    {item.name}
                    <span className={STRIKE} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="project-card-section px-6 sm:px-12 md:px-20 lg:px-24 flex flex-col items-start gap-6 border-t border-white/5 pt-24">
          <h2 className="reveal-text font-serif text-3xl sm:text-4xl md:text-6xl text-[#e6e4e2] font-light lowercase max-w-3xl">
            {page.ctaHeading}
          </h2>
          <p className="reveal-text text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light max-w-md">{page.ctaText}</p>
          <div className="reveal-text flex flex-wrap gap-8 pt-2">
            <a
              href={`mailto:${content.global.contactEmail}`}
              className="group relative font-serif text-lg text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors lowercase"
            >
              {page.ctaButton}
              <span className={STRIKE} />
            </a>
            <a
              href={content.global.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative font-serif text-lg text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors lowercase"
            >
              whatsapp
              <span className={STRIKE} />
            </a>
          </div>
        </section>
      </main>
    </LanguageFadeWrapper>
  );
}

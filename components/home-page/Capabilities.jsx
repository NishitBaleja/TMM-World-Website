"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import LanguageFadeWrapper from "@/components/global/LanguageFadeWrapper";
import { CAPABILITY_LINKS, AHMEDABAD_HUB } from "@/lib/landing/links";

// Every discipline the agency sells, each linking to its Ahmedabad service page.
// Gives the home page crawlable, keyword-rich internal links to the money pages.
export default function Capabilities() {
  const { content } = useLanguage();
  const sectionRef = useRef(null);
  const cap = content.home.capabilities;

  useGSAP(() => {
    const heads = sectionRef.current.querySelectorAll(".cap-head");
    gsap.fromTo(
      heads,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );

    const rows = sectionRef.current.querySelectorAll(".cap-row");
    rows.forEach((row) => {
      gsap.fromTo(
        row,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <LanguageFadeWrapper>
      <section
        ref={sectionRef}
        id="capabilities"
        className="relative w-full bg-transparent text-[#e6e4e2] py-24 md:py-36 px-12 md:px-20 lg:px-24 font-sans"
        aria-labelledby="capabilities-heading"
      >
        {/* Sticky Left Vertical Track */}
        <div className="absolute top-0 bottom-0 left-4 sm:left-12 lg:left-16 w-8 pointer-events-none z-20">
          <div
            className="sticky top-48 text-[10px] uppercase tracking-[0.3em] text-white font-medium select-none"
            style={{ writingMode: "vertical-lr" }}
          >
            {content.ui.capabilities}
          </div>
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pl-8 sm:pl-16 lg:pl-12">
          {/* Left: heading, description, Ahmedabad link */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-48">
            <h2
              id="capabilities-heading"
              className="cap-head font-serif text-3xl sm:text-4xl md:text-5xl text-[#e6e4e2] font-light lowercase leading-[1.15] tracking-wide webgl-distort-text"
            >
              {cap.heading}
            </h2>
            <p className="cap-head text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light max-w-sm">
              {cap.description}
            </p>
            <div className="cap-head flex flex-col gap-3 pt-2">
              <span className="text-[#908e8b] text-[10px] tracking-[0.25em] uppercase font-semibold">
                {cap.ahmedabadLabel}
              </span>
              <div className="relative group w-fit">
                <Link
                  href={AHMEDABAD_HUB}
                  className="font-serif text-sm lg:text-base text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors pb-1 lowercase block relative"
                >
                  {cap.ahmedabadCta}
                  <span className="absolute left-0 top-1/2 w-full h-[1px] bg-[#d4c3b3] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: numbered discipline list */}
          <ol className="lg:col-span-8 flex flex-col border-t border-white/5">
            {cap.items.map((item) => (
              <li key={item.id} className="cap-row border-b border-white/5">
                <Link
                  href={CAPABILITY_LINKS[item.id]}
                  className="group flex flex-col sm:flex-row gap-3 sm:gap-10 py-7 items-start"
                >
                  <span className="font-mono text-xs text-[#908e8b] pt-1.5">{item.num}</span>
                  <div className="flex flex-col gap-2 flex-1">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#e6e4e2] group-hover:text-[#d4c3b3] transition-colors font-light lowercase">
                      <span className="relative inline-block">
                        {item.name}
                        <span className="absolute left-0 top-1/2 w-full h-[1px] bg-[#d4c3b3] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light max-w-xl">
                      {item.desc}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden sm:block font-mono text-sm text-[#908e8b] group-hover:text-[#d4c3b3] group-hover:translate-x-1 transition-all duration-300 pt-2"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </LanguageFadeWrapper>
  );
}

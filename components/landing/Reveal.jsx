"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "@/lib/gsap";

// Page-level motion for the server-rendered SEO pages, matching the service pages:
//   .reveal-hero     fades up on load (hero copy)
//   .reveal-el       fades up as it scrolls into view
//   .staggered-image parallax on the portrait image strip
// Text stays in the server HTML, so crawlers and no-JS visitors see everything.
export default function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = root.querySelectorAll(".reveal-hero");
    if (hero.length) {
      gsap.fromTo(
        hero,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.4, stagger: 0.12, ease: "power2.out" }
      );
    }

    const items = gsap.utils.toArray(root.querySelectorAll(".reveal-el"));
    if (items.length) {
      gsap.set(items, { opacity: 0, y: 30 });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "power2.out",
            overwrite: true,
          }),
      });
    }

    root.querySelectorAll(".staggered-image").forEach((img, index) => {
      const speed = [-15, 10, -5][index] || 0;
      gsap.fromTo(
        img,
        { yPercent: speed },
        {
          yPercent: -speed,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    ScrollTrigger.refresh();
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

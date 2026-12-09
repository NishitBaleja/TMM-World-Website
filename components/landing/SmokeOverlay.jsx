"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

// The site's signature smoke layer, fading out over the first screen of scroll.
export default function SmokeOverlay() {
  const ref = useRef(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { opacity: 0.25 },
      {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 1.2)}`,
          scrub: true,
          onLeave: () => gsap.set(el, { visibility: "hidden" }),
          onEnterBack: () => gsap.set(el, { visibility: "visible" }),
        },
      }
    );
  });

  return (
    <video
      ref={ref}
      className="fixed inset-0 w-full h-full object-cover mix-blend-screen opacity-[0.25] pointer-events-none z-[1]"
      src="/video/smoke-overlay.webm"
      autoPlay
      loop
      muted
      playsInline
      aria-hidden="true"
    />
  );
}

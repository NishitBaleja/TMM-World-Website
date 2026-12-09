import Link from "next/link";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import { LanguageOverride } from "@/lib/LanguageContext";
import { siteContent } from "@/lib/content";
import RichText from "./RichText";
import { OpenLeadAssistant } from "@/components/global/LeadAssistant";
import Reveal from "./Reveal";
import SmokeOverlay from "./SmokeOverlay";

// Shared building blocks for the English-only SEO pages (Ahmedabad service
// pages and insights). They reuse the exact visual language of the existing
// service pages: #080808 canvas, serif lowercase headings, mono numbering,
// hairline white/5 rules and the #d4c3b3 strike-through hover.

const pad = (n) => String(n).padStart(2, "0");

export const EYEBROW = "text-[#908e8b] text-[10px] tracking-[0.25em] uppercase font-semibold";
export const BODY = "text-sm sm:text-base leading-relaxed text-[#908e8b] font-light";
export const SMALL = "text-xs sm:text-sm leading-relaxed text-[#908e8b] font-light";

function Strike({ thick = false }) {
  return (
    <span
      className={`absolute left-0 top-1/2 w-full ${thick ? "h-[2px]" : "h-[1px]"} bg-[#d4c3b3] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100`}
    />
  );
}

export function PageShell({ children }) {
  return (
    <LanguageOverride lang="en">
      <Reveal className="relative z-10 w-full min-h-screen bg-[#080808] text-[#e6e4e2] font-sans overflow-x-clip">
        <Navbar showLanguagePicker={false} />
        <SmokeOverlay />
        <main className="relative z-10">{children}</main>
        <Footer />
      </Reveal>
    </LanguageOverride>
  );
}

export function Breadcrumbs({ items, className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.25em] text-[#908e8b]">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.name} className="flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden="true" className="text-white/20">
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="text-[#e6e4e2]/70">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Hero({ crumbs, eyebrow, title, subtitle, lead = [], meta, children }) {
  return (
    <section className="relative w-full pt-44 md:pt-52 pb-16 md:pb-20 px-6 sm:px-16 lg:px-24 max-w-7xl mx-auto flex flex-col gap-8 z-10">
      {crumbs && <Breadcrumbs items={crumbs} className="reveal-hero" />}
      <div className="flex flex-col gap-4 max-w-4xl">
        {eyebrow && (
          <span className="reveal-hero text-[#908e8b] font-sans text-xs tracking-[0.25em] font-light block uppercase">
            {eyebrow}
          </span>
        )}
        <h1 className="reveal-hero font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#e6e4e2] leading-[1.1] font-light lowercase">
          {title}
        </h1>
        {subtitle && (
          <p className="reveal-hero text-lg sm:text-xl text-[#d4c3b3] font-serif font-light italic mt-2 max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
      {meta && (
        <div className="reveal-hero flex flex-wrap gap-x-8 gap-y-2 text-[10px] uppercase tracking-[0.25em] text-[#908e8b]">
          {meta}
        </div>
      )}
      {lead.length > 0 && (
        <div className="reveal-hero max-w-2xl flex flex-col gap-4 mt-2">
          {lead.map((p, i) => (
            <p key={i} className={BODY}>
              <RichText text={p} />
            </p>
          ))}
        </div>
      )}
      {children}
    </section>
  );
}

// Primary calls to action (email + WhatsApp), styled like the footer's contact link.
export function ContactLinks({ className = "" }) {
  const { contactEmail, socials } = siteContent.global;
  const links = [
    { href: `mailto:${contactEmail}`, label: "email the studio", note: contactEmail },
    { href: socials.whatsapp, label: "message on whatsapp", note: "+91 63528 67550", external: true },
  ];
  return (
    <div className={`flex flex-col sm:flex-row gap-6 sm:gap-14 ${className}`}>
      {links.map((link) => (
        <div key={link.href} className="flex flex-col gap-2">
          <div className="relative group w-fit">
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="font-serif text-lg md:text-xl text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors lowercase block relative pb-1"
            >
              {link.label}
              <Strike />
            </a>
          </div>
          <span className="font-mono text-[10px] tracking-wider text-[#908e8b]">{link.note}</span>
        </div>
      ))}
    </div>
  );
}

// Three staggered 9:16 portraits, as on the service pages.
export function ImageStrip({ images, label }) {
  const captions = ["discipline", "execution", "outcome"];
  const offsets = ["", "md:translate-y-24", "md:-translate-y-12"];
  return (
    <section className="w-full py-12 md:py-16 px-6 sm:px-16 lg:px-24 max-w-7xl mx-auto z-10 relative" aria-hidden="true">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 items-start">
        {images.map((src, i) => (
          <div
            key={src + i}
            className={`staggered-image ${i > 0 ? "hidden md:flex" : "flex"} flex-col gap-4 w-full aspect-[9/16] bg-[#0c0c0c] border border-white/5 relative overflow-hidden group shadow-2xl ${offsets[i]}`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${src})` }}
              role="img"
              aria-label={`${label}: ${captions[i]}`}
            />
            <div className="absolute inset-0 bg-black/25 pointer-events-none z-10" />
            <div className="absolute bottom-6 left-6 z-20 font-mono text-[10px] text-[#908e8b] tracking-wider uppercase select-none">
              {captions[i]} — {pad(i + 1)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Two-column section: sticky label + heading on the left, content on the right.
export function SplitSection({ id, label, heading, children }) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative z-10 w-full py-16 md:py-24 px-6 sm:px-16 lg:px-24 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start">
        <div className="reveal-el lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-40">
          <span className={EYEBROW}>{label}</span>
          <h2 id={headingId} className="font-serif text-3xl md:text-4xl text-[#e6e4e2] font-light lowercase leading-[1.15]">
            {heading}
          </h2>
        </div>
        <div className="lg:col-span-8 flex flex-col w-full">{children}</div>
      </div>
    </section>
  );
}

export function Prose({ paragraphs = [] }) {
  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      {paragraphs.map((p, i) => (
        <p key={i} className={`reveal-el ${BODY}`}>
          <RichText text={p} />
        </p>
      ))}
    </div>
  );
}

// Numbered two-column grid (deliverables).
export function NumberedGrid({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-white/5">
      {items.map((item, i) => (
        <div key={item.title} className="reveal-el flex flex-col gap-3 py-8 border-b border-white/5">
          <span className="font-mono text-xs text-[#908e8b]">{pad(i + 1)}</span>
          <h3 className="font-serif text-xl sm:text-2xl text-[#e6e4e2] font-light lowercase">{item.title}</h3>
          <p className={SMALL}>
            <RichText text={item.desc} />
          </p>
        </div>
      ))}
    </div>
  );
}

// Numbered vertical steps (process), identical to the service-page methodology list.
export function Steps({ steps }) {
  return (
    <ol className="flex flex-col gap-12 w-full">
      {steps.map((step, i) => (
        <li key={step.title} className="reveal-el flex flex-col sm:flex-row gap-6 sm:gap-12 pb-8 border-b border-white/5 items-start">
          <span className="font-mono text-xs text-[#908e8b] pt-1">{pad(i + 1)}</span>
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-xl sm:text-2xl text-[#e6e4e2] font-light lowercase">{step.title}</h3>
            <p className={`${SMALL} max-w-xl`}>
              <RichText text={step.desc} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Reasons / principles with an italic accent title.
export function AccentList({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
      {items.map((item) => (
        <div key={item.title} className="reveal-el flex flex-col gap-3 border-t border-white/5 pt-6">
          <h3 className="font-serif text-lg sm:text-xl text-[#d4c3b3] font-light italic">{item.title}</h3>
          <p className={SMALL}>
            <RichText text={item.desc} />
          </p>
        </div>
      ))}
    </div>
  );
}

export function Tags({ items, label }) {
  return (
    <div className="reveal-el flex flex-col gap-5 mt-12 border-t border-white/5 pt-8">
      {label && <span className="text-white/20 text-[10px] tracking-[0.25em] uppercase select-none">{label}</span>}
      <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[10px] uppercase tracking-[0.2em] text-[#908e8b]">
        {items.map((tag) => (
          <li key={tag} className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-white/30" />
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Rows of internal links with an optional one-line summary.
export function LinkRows({ links }) {
  return (
    <ul className="flex flex-col border-t border-white/5">
      {links.map((link) => (
        <li key={link.href} className="reveal-el border-b border-white/5">
          <Link href={link.href} className="group flex items-start justify-between gap-6 py-6">
            <span className="flex flex-col gap-1.5">
              {link.kicker && <span className="text-[9px] uppercase tracking-[0.25em] text-[#908e8b]">{link.kicker}</span>}
              <span className="font-serif text-xl sm:text-2xl text-[#e6e4e2] group-hover:text-[#d4c3b3] transition-colors font-light lowercase relative w-fit">
                {link.label}
                <Strike />
              </span>
              {link.summary && <span className={`${SMALL} max-w-xl`}>{link.summary}</span>}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-sm text-[#908e8b] group-hover:text-[#d4c3b3] group-hover:translate-x-1 transition-all duration-300 pt-1"
            >
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ heading, text }) {
  return (
    <section className="relative z-10 w-full py-24 md:py-32 px-6 sm:px-16 lg:px-24 max-w-7xl mx-auto" aria-labelledby="cta-heading">
      <div className="reveal-el flex flex-col gap-8 border-t border-white/5 pt-16 md:pt-24">
        <span className={EYEBROW}>start a project</span>
        <h2 id="cta-heading" className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#e6e4e2] font-light lowercase leading-[1.1] max-w-5xl">
          {heading}
        </h2>
        {text && <p className={`${BODY} max-w-xl`}>{text}</p>}
        <OpenLeadAssistant className="w-fit flex items-center gap-4 rounded-full bg-[#d4c3b3] text-black px-7 py-3.5 text-[11px] uppercase tracking-[0.25em] hover:bg-white transition-colors">
          answer 5 quick questions <span aria-hidden="true">→</span>
        </OpenLeadAssistant>
        <ContactLinks className="pt-4" />
      </div>
    </section>
  );
}

import Link from "next/link";
import Faq from "@/components/global/Faq";
import RichText from "@/components/landing/RichText";
import {
  PageShell,
  Hero,
  SplitSection,
  LinkRows,
  CtaBand,
  EYEBROW,
  BODY,
  SMALL,
} from "@/components/landing/Sections";

const pad = (n) => String(n).padStart(2, "0");

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Block({ block }) {
  if (block.p) {
    return (
      <p className={`reveal-el ${BODY}`}>
        <RichText text={block.p} />
      </p>
    );
  }
  if (block.ul) {
    return (
      <ul className="reveal-el flex flex-col gap-3">
        {block.ul.map((item, i) => (
          <li key={i} className={`flex gap-4 ${BODY}`}>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-white/30 mt-[0.7em] shrink-0" />
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.steps) {
    return (
      <ol className="flex flex-col border-t border-white/5">
        {block.steps.map((step, i) => (
          <li key={step.title} className="reveal-el flex flex-col sm:flex-row gap-3 sm:gap-10 py-6 border-b border-white/5 items-start">
            <span className="font-mono text-xs text-[#908e8b] pt-1">{pad(i + 1)}</span>
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-xl sm:text-2xl text-[#e6e4e2] font-light lowercase">{step.title}</h3>
              <p className={SMALL}>
                <RichText text={step.desc} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if (block.table) {
    return (
      <div className="reveal-el overflow-x-auto border-t border-white/10">
        <table className="w-full min-w-[560px] text-left text-xs sm:text-sm font-light">
          {block.table.caption && <caption className="sr-only">{block.table.caption}</caption>}
          <thead>
            <tr>
              {block.table.head.map((h) => (
                <th key={h} scope="col" className="py-4 pr-6 text-[10px] uppercase tracking-[0.2em] text-[#908e8b] font-semibold border-b border-white/10">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row, r) => (
              <tr key={r} className="border-b border-white/5">
                {row.map((cell, c) => (
                  <td key={c} className={`py-4 pr-6 align-top leading-relaxed ${c === 0 ? "text-[#e6e4e2]" : "text-[#908e8b]"}`}>
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.note) {
    return (
      <p className="reveal-el border-l border-[#d4c3b3]/40 pl-6 font-serif italic text-lg sm:text-xl leading-snug text-[#d4c3b3] font-light">
        <RichText text={block.note} />
      </p>
    );
  }
  return null;
}

export default function ArticlePage({ article, crumbs, minutes, related, more }) {
  return (
    <PageShell>
      <Hero
        crumbs={crumbs}
        eyebrow={`insights · ${article.category}`}
        title={article.title}
        subtitle={article.dek}
        meta={
          <>
            <span>
              by{" "}
              <Link href="/company" className="text-[#e6e4e2] hover:text-[#d4c3b3] transition-colors">
                nishit baleja
              </Link>
            </span>
            <span>
              updated <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            </span>
            <span>{minutes} min read</span>
          </>
        }
      />

      <SplitSection id="key-takeaways" label="in short" heading="key takeaways">
        <ul className="flex flex-col border-t border-white/5">
          {article.takeaways.map((t, i) => (
            <li key={i} className="reveal-el flex gap-6 py-5 border-b border-white/5">
              <span className="font-mono text-xs text-[#908e8b] pt-1">{pad(i + 1)}</span>
              <p className={BODY}>
                <RichText text={t} />
              </p>
            </li>
          ))}
        </ul>
      </SplitSection>

      <section className="relative z-10 w-full py-16 md:py-24 px-6 sm:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start">
          <nav aria-label="Contents" className="reveal-el lg:col-span-4 lg:sticky lg:top-40 flex flex-col gap-5">
            <span className={EYEBROW}>contents</span>
            <ol className="flex flex-col gap-3 border-l border-white/5 pl-5">
              {article.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex gap-4 text-xs sm:text-sm text-[#908e8b] hover:text-[#e6e4e2] transition-colors font-light lowercase leading-snug"
                  >
                    <span className="font-mono text-[10px] pt-0.5">{pad(i + 1)}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="lg:col-span-8 flex flex-col gap-20 max-w-2xl">
            {article.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="flex flex-col gap-6">
                <h2 id={`${s.id}-h`} className="reveal-el font-serif text-3xl md:text-4xl text-[#e6e4e2] font-light lowercase leading-[1.15]">
                  {s.heading}
                </h2>
                {s.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>

      <Faq items={article.faqs} />

      <SplitSection id="related" label="put it to work" heading="services & guides related to this topic">
        <LinkRows links={[...related, ...more]} />
      </SplitSection>

      <CtaBand
        heading={article.cta || "want this done for your brand?"}
        text="Send us a note about your business and what you want to change. We will tell you honestly what we would do first, and whether we are the right team for it."
      />
    </PageShell>
  );
}

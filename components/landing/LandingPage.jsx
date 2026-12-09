import Link from "next/link";
import Faq from "@/components/global/Faq";
import {
  PageShell,
  Hero,
  ContactLinks,
  ImageStrip,
  SplitSection,
  Prose,
  NumberedGrid,
  Steps,
  AccentList,
  Tags,
  LinkRows,
  CtaBand,
} from "./Sections";

// One Ahmedabad service / industry page. Every section is server-rendered,
// so the full copy, headings and internal links are in the initial HTML.
export default function LandingPage({ page, crumbs, related, guides, directory }) {
  return (
    <PageShell>
      <Hero
        crumbs={crumbs}
        eyebrow={page.eyebrow}
        title={page.h1}
        subtitle={page.subtitle}
        lead={page.lead}
      >
        <ContactLinks className="reveal-hero pt-4" />
      </Hero>

      <ImageStrip images={page.images} label={page.navLabel} />

      <SplitSection id="overview" label="overview" heading={page.overview.heading}>
        <Prose paragraphs={page.overview.paragraphs} />
      </SplitSection>

      {directory && (
        <SplitSection id="directory" label="every service" heading={directory.heading}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
            {directory.groups.map((group) => (
              <div key={group.id} className="reveal-el flex flex-col gap-5">
                <h3 className="font-serif text-2xl text-[#e6e4e2] font-light lowercase border-b border-white/5 pb-4">
                  {group.name}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.pages.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/${p.slug}`}
                        className="text-xs sm:text-sm text-[#908e8b] hover:text-[#e6e4e2] transition-colors font-light lowercase"
                      >
                        {p.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SplitSection>
      )}

      <SplitSection id="deliverables" label="what's included" heading={page.deliverables.heading}>
        <NumberedGrid items={page.deliverables.items} />
      </SplitSection>

      <SplitSection id="process" label="methodology" heading={page.process.heading}>
        <Steps steps={page.process.steps} />
      </SplitSection>

      <SplitSection id="why" label="why tmmworld" heading={page.why.heading}>
        <AccentList items={page.why.items} />
      </SplitSection>

      <SplitSection id="ahmedabad" label="ahmedabad" heading={page.local.heading}>
        <Prose paragraphs={page.local.paragraphs} />
        {page.local.tags?.length > 0 && <Tags items={page.local.tags} label="who we work with" />}
      </SplitSection>

      <Faq items={page.faqs} heading={page.faqHeading} />

      {(related.length > 0 || guides.length > 0) && (
        <SplitSection id="related" label="keep exploring" heading="related services & guides">
          <LinkRows links={[...related, ...guides]} />
        </SplitSection>
      )}

      <CtaBand
        heading={page.cta?.heading || "let's build what ahmedabad remembers."}
        text={
          page.cta?.text ||
          "Tell us where your brand is today and where you want it to be. We will come back with honest next steps, even if that means telling you we are not the right fit."
        }
      />
    </PageShell>
  );
}

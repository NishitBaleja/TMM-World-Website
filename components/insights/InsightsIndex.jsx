import { PageShell, Hero, SplitSection, LinkRows, CtaBand } from "@/components/landing/Sections";

// /insights: every guide, grouped by topic.
export default function InsightsIndex({ groups, hubLinks }) {
  return (
    <PageShell>
      <Hero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Insights", href: "/insights" },
        ]}
        eyebrow="insights · field notes"
        title="insights on branding, personal brands & growth"
        subtitle="Practical guides from the TMMWORLD studio: what things cost, how the work is done and how to choose who does it."
        lead={[
          "These guides answer the questions Ahmedabad founders, doctors, marketers and business owners ask us most often, from what a brand identity should cost to whether Google Ads or Meta Ads should get your first rupee. Each one is written by the team that does the work, and each links to the service it relates to if you would rather hand the job over.",
        ]}
      />

      {groups.map((group) => (
        <SplitSection key={group.id} id={group.id} label="guides" heading={group.name}>
          <LinkRows links={group.links} />
        </SplitSection>
      ))}

      <SplitSection id="services" label="services" heading="ready to hand it over?">
        <LinkRows links={hubLinks} />
      </SplitSection>

      <CtaBand
        heading="have a question we have not answered?"
        text="Ask us directly. If enough people ask the same thing, it becomes the next guide."
      />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { CTASection, SectionHeading, TeamCard } from "../components/ContentBlocks";
import { PageHero } from "../components/PageHero";
import { PageLayout } from "../components/PageLayout";
import { publishedLeadership } from "../content/organization";
export const metadata: Metadata = { title: "Leadership", description: "Meet the Freedom Health Club leaders responsible for organizational direction, strategy, administration, and operations.", alternates: { canonical: "/leadership" } };
const profiles = {
  "Dr. Nachiketa Bhatt": { initials: "NB", biography: "Dr. Nachiketa Bhatt founded Freedom Health Club and provides direction across organizational growth, healthcare operations, partnerships, and community-focused programs.", responsibilities: ["Organizational direction","Healthcare operations","Partnerships","Community programs"] },
  "Nachiket Patel": { initials: "NP", biography: "Nachiket Patel leads business development and enterprise strategy, supporting partnerships, program growth, technology conversations, and long-term planning.", responsibilities: ["Business development","Enterprise strategy","Partner engagement","Program growth"] },
  "Brenda Robertson": { initials: "BR", biography: "Brenda Robertson oversees administration and corporate operations, helping teams maintain consistent processes, coordination, and day-to-day organizational support.", responsibilities: ["Corporate administration","Operational coordination","Process improvement","Business support"] },
} as const;

export default function LeadershipPage() {
  return <PageLayout>
    <PageHero eyebrow="Leadership" title="Leadership grounded in clear responsibility." intro="Freedom Health Club’s leadership team guides organizational direction, growth, administration, and healthcare-support programs." variant="editorial" actionLabel="Contact the team" />
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Leadership team" title="The people guiding Freedom." />
        <div className="team-grid">
          {publishedLeadership.map((leader) => {
            const profile = profiles[leader.name];
            return (
              <TeamCard
                key={leader.name}
                name={leader.name}
                title={leader.title}
                initials={profile.initials}
                biography={profile.biography}
                responsibilities={profile.responsibilities}
              />
            );
          })}
        </div>
      </div>
    </section>
    <CTASection title="Start a conversation with our team." text="Tell us whether you are seeking care information, organizational support, or a partnership discussion." />
  </PageLayout>;
}

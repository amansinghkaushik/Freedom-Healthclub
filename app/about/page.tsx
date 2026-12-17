import type { Metadata } from "next";
import { Compass, HeartHandshake, MessagesSquare, ShieldCheck } from "lucide-react";
import { CTASection, ProcessSteps, SectionHeading, ServiceCard, StatementCard } from "../components/ContentBlocks";
import { AboutAudienceCards } from "../components/AboutAudienceCards";
import { Locations } from "../components/Locations";
import { OrganizationHero } from "../components/OrganizationHero";
import { PageLayout } from "../components/PageLayout";
export const metadata: Metadata = { title: "About Freedom Health Club", description: "Clear care guidance for families and practical healthcare support for organizations and community partners.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <PageLayout>
    <OrganizationHero
      title="About Freedom"
      intro="Freedom Health Club helps people understand care options and supports organizations with clearly scoped healthcare and community initiatives."
      actionLabel="Start a conversation"
      actionHref="/contact"
      image="/senior-couple.jpg"
      imageAlt="An older couple enjoying time together outdoors"
    />
    <section className="section" id="purpose">
      <div className="container">
        <SectionHeading
          eyebrow="Our purpose"
          title="Make healthcare questions easier to understand and act on."
          text="For families, that means a plain-language route into care information. For organizations, it means a thoughtful approach to operations, partnerships, and community needs."
        />
        <div className="statement-grid">
          <StatementCard
            eyebrow="Mission"
            title="Help people and organizations move from uncertainty to a responsible next step."
            text="We bring clear information, practical planning, and the right people into the conversation."
          />
          <StatementCard
            eyebrow="Direction"
            title="Connect people, information, and responsible action."
            text="We support better conversations before decisions, commitments, or delivery begin."
            light
          />
        </div>
      </div>
    </section>
    <section className="section section--soft" id="values"><div className="container"><SectionHeading eyebrow="Values" title="How we want the work to feel." /><div className="service-grid service-grid--4"><ServiceCard number="01" icon={MessagesSquare} title="Clear" text="Use direct language and make the next action understandable." /><ServiceCard number="02" icon={HeartHandshake} title="Human" text="Begin with the people affected and the context they are working within." /><ServiceCard number="03" icon={ShieldCheck} title="Responsible" text="Make roles, limits, privacy, and risk visible." /><ServiceCard number="04" icon={Compass} title="Practical" text="Focus on useful decisions, workable plans, and accountable next steps." /></div></div></section>
    <section className="section" id="approach"><div className="container"><SectionHeading eyebrow="How we work" title="A calm route from question to next step." /><ProcessSteps steps={[{ title: "Listen", text: "Understand whether the request is about care information, organizational work, or partnership." }, { title: "Orient", text: "Identify the relevant service area, constraints, people, and information." }, { title: "Agree", text: "Confirm responsibilities, availability, delivery route, and next action." }]} /><AboutAudienceCards /></div></section>
    <section className="section section--tint" id="offices"><div className="container"><SectionHeading eyebrow="Corporate office" title="Louisville, Kentucky." text="Call to confirm the appropriate contact and next step for your needs." /><Locations /></div></section>
    <CTASection title="Start with the need in front of you." text="Tell us whether you are looking for care information or organizational support." />
  </PageLayout>;
}

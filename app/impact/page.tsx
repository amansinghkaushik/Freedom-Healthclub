import type { Metadata } from "next";
import { BookOpen, GraduationCap, Handshake, Search, Users } from "lucide-react";
import { CTASection, ProcessSteps, SectionHeading, ServiceCard } from "../components/ContentBlocks";
import { OrganizationHero } from "../components/OrganizationHero";
import { PageLayout } from "../components/PageLayout";
import { ServicesShowcase, type ShowcaseService } from "../components/ServicesShowcase";

export const metadata: Metadata = { title: "Research, Education & Workforce", description: "Planning and coordination for healthcare research, workforce development, education partnerships, and community initiatives.", alternates: { canonical: "/impact" } };

import { connectedServices } from "../content/organization";

export default function ImpactPage() {
  return <PageLayout>
    <OrganizationHero
      title="Research & Workforce"
      intro="Freedom supports planning and coordination across research, workforce development, education partnerships, and community-health initiatives."
      actionLabel="Explore an Organizational needs"
      actionHref="/contact"
      image="/workforce-education.jpg"
      imageAlt="Students and professionals collaborating around a table"
    />
    <section className="section" id="areas"><div className="container"><SectionHeading eyebrow="Connected capabilities" title="From evidence to workforce readiness." /><div className="service-grid"><ServiceCard number="01" icon={Search} title="Research & evidence" text="Research planning, evidence review, outcome frameworks, and operational learning." /><ServiceCard number="02" icon={Users} title="Workforce development" text="Competency planning, leadership support, and understandable career pathways." /><ServiceCard number="03" icon={GraduationCap} title="Education partnerships" text="Responsible collaboration with academic, training, and employer partners." /><ServiceCard number="04" icon={Handshake} title="Community initiatives" text="Planning that connects community priorities, stakeholders, services, and evaluation." /><ServiceCard number="05" icon={BookOpen} title="Knowledge translation" text="Turn useful evidence into practical language, decisions, and learning resources." /></div></div></section>
    <section className="section section--soft" id="model"><div className="container"><SectionHeading eyebrow="Collaboration model" title="Four steps to connect learning with healthcare work." /><ProcessSteps steps={[{ title: "Listen", text: "Understand workforce, education, research, and community priorities." }, { title: "Map", text: "Connect the people, evidence, skills, and delivery responsibilities involved." }, { title: "Build", text: "Develop the framework, partnership plan, learning route, or review process." }, { title: "Learn", text: "Use feedback and evidence to refine what happens next." }]} /></div></section>
    <ServicesShowcase
      title="Services"
      services={connectedServices}
      id="scope"
    />
    <CTASection title="Build a stronger workforce or evidence pathway." text="Tell us about the people, learning need, research question, or community priority." />
  </PageLayout>;
}

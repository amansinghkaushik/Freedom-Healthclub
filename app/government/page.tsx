import type { Metadata } from "next";
import { BarChart3, Building2, ClipboardList, Users } from "lucide-react";
import { AudienceSection, CTASection, ProcessSteps, ResponsibilityPanel, SectionHeading, ServiceCard } from "../components/ContentBlocks";
import { OrganizationHero } from "../components/OrganizationHero";
import { PageLayout } from "../components/PageLayout";
export const metadata: Metadata = { title: "Public Health Program Support", description: "Planning and operational support for public health and community programs.", alternates: { canonical: "/government" } };

export default function GovernmentPage() {
  return <PageLayout>
    <OrganizationHero
      title="Public-Sector Programs"
      intro="Freedom supports accountable planning and coordination for healthcare and community initiatives where responsibilities, objectives, data handling, and delivery routes can be agreed in advance."
      actionLabel="Explore an Organizational needs"
      actionHref="/contact"
      image="/public-health-team.jpg"
      imageAlt="A diverse team collaborating in a bright meeting space"
    />
    <section className="section" id="capabilities"><div className="container"><SectionHeading eyebrow="Capabilities" title="Support for programs with a clear public purpose." /><div className="service-grid service-grid--4"><ServiceCard number="01" icon={ClipboardList} title="Program planning" text="Needs assessment, stakeholder coordination, implementation planning, and review." /><ServiceCard number="02" icon={Building2} title="Healthcare operations" text="Workflow, service coordination, capacity, and process-improvement support." /><ServiceCard number="03" icon={Users} title="Workforce" text="Competency planning, education partnerships, and career-pathway design." /><ServiceCard number="04" icon={BarChart3} title="Data & reporting" text="Reporting strategy, governance, performance information, and decision support." /></div></div></section>
    <AudienceSection
      eyebrow="Organizations"
      title="Relevant to public and community health teams."
      items={[
        { label: "Government", title: "State and local health agencies", text: "Teams working across public health, preparedness, workforce, and community initiatives.", image: "/gov-agencies-card.jpg" },
        { label: "Community systems", title: "Authorities, coalitions, and service programs", text: "Organizations coordinating aging services, healthcare access, or multi-partner work.", image: "/gov-coalitions-card.jpg" },
        { label: "Learning partners", title: "Public academic and research institutions", text: "Teams developing evidence, education, workforce, and evaluation partnerships.", image: "/gov-academic-card.jpg" },
      ]}
      variant="soft"
    />
    <section className="section" id="accountability"><div className="container"><SectionHeading eyebrow="Public accountability" title="Procurement, privacy, responsibility, and objectives come first." /><ResponsibilityPanel columns={[{ title: "Procurement", items: ["Required route and approvals", "Transparent scope and deliverables"] }, { title: "Privacy & data", items: ["Permitted information use", "Access, retention, and reporting obligations"] }, { title: "Accountability", items: ["Named owners and partners", "Measurable objectives and review points"] }]} /></div></section>
    <section className="section section--tint" id="timeline"><div className="container"><SectionHeading eyebrow="Program pathway" title="An accountable route from request to delivery." /><ProcessSteps steps={[{ title: "Frame the public need", text: "Document the population, objective, stakeholders, and operating context." }, { title: "Confirm the route", text: "Identify procurement, privacy, standards, responsibilities, and delivery partners." }, { title: "Plan delivery and review", text: "Agree milestones, evidence, reporting, risk escalation, and decision points." }]} /></div></section>
    <CTASection title="Discuss a public-program need." text="Share the organization, program goal, procurement context, timeline, and required standards." label="Discuss a program" />
  </PageLayout>;
}

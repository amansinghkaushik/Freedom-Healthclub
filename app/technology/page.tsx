import type { Metadata } from "next";
import { ChartNoAxesCombined, Database, Network, Route } from "lucide-react";
import { CheckList, CTASection, ProcessSteps, SectionHeading, ServiceCard } from "../components/ContentBlocks";
import { OrganizationHero } from "../components/OrganizationHero";
import { PageLayout } from "../components/PageLayout";
export const metadata: Metadata = { title: "Healthcare Technology & Analytics", description: "Technology planning, data governance, interoperability, reporting, and workflow support for healthcare organizations.", alternates: { canonical: "/technology" } };

export default function TechnologyPage() {
  return <PageLayout>
    <OrganizationHero
      title="Technology & Analytics"
      intro="We begin with the people, decisions, and information involved—not the technology alone. The result is a practical plan grounded in operations, governance, and measurable need."
      actionLabel="Explore an Organizational needs"
      actionHref="/contact"
      image="/technology-hero.jpg"
      imageAlt="Healthcare professionals reviewing digital health analytics dashboards"
    />
    <section className="section" id="priorities"><div className="container"><SectionHeading eyebrow="Priority areas" title="Digital work connected to real operational needs." /><div className="service-grid service-grid--4"><ServiceCard number="01" icon={Route} title="Digital planning" text="Roadmaps grounded in workflow, people, risk, cost, and measurable priorities." /><ServiceCard number="02" icon={Database} title="Data & reporting" text="Decision support, data quality, governance, and responsible information use." /><ServiceCard number="03" icon={Network} title="Interoperability" text="Planning for secure information exchange and reduced duplication." /><ServiceCard number="04" icon={ChartNoAxesCombined} title="Workflow improvement" text="Review repetitive administrative and operational work before choosing tools." /></div></div></section>
    <section className="section section--soft" id="process"><div className="container"><SectionHeading eyebrow="Decision pathway" title="A simple discipline for technology decisions." /><ProcessSteps steps={[{ title: "Problem", text: "Define what is not working and who experiences the problem." }, { title: "Information", text: "Identify the data needed, its source, quality, access, and privacy requirements." }, { title: "Decision", text: "Clarify who acts, what support they need, and where human oversight belongs." }, { title: "Measurement", text: "Agree how the team will know whether the change is useful and responsible." }]} /></div></section>
    <section className="section" id="questions"><div className="container split-content"><SectionHeading eyebrow="Project checklist" title="Questions every digital project should answer." text="A reliable approach makes ownership, access, oversight, and measurement visible before implementation." /><CheckList items={["Who owns the decision?","What information is needed?","Who may access it?","What privacy and security rules apply?","How will people oversee automated work?","How will the result be measured?"]} /></div></section>
    <section className="section section--tint" id="governance"><div className="container"><SectionHeading eyebrow="Governance" title="Plan ownership before technical delivery begins." text="A useful plan names decision owners, information stewards, implementation responsibilities, and review points." /></div></section>
    <CTASection title="Start with the workflow or information problem." text="Describe what is not working, who it affects, and what a useful result would look like." />
  </PageLayout>;
}

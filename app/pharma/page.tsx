import type { Metadata } from "next";
import { BarChart3, ClipboardCheck, Network, Pill, Workflow, Users } from "lucide-react";
import { AudienceSection, CTASection, FAQAccordion, ProcessSteps, ResponsibilityPanel, SectionHeading, ServiceCard } from "../components/ContentBlocks";
import { OrganizationHero } from "../components/OrganizationHero";
import { PageLayout } from "../components/PageLayout";
export const metadata: Metadata = { title: "Pharmacy Operations Support", description: "Advisory support for pharmacy operations, medication workflows, reporting, technology, and partner coordination.", alternates: { canonical: "/pharma" } };

export default function PharmaPage() {
  return <PageLayout>
    <OrganizationHero
      title="Pharmacy Support"
      intro="Support for operational planning, workflow review, reporting, technology evaluation, research coordination, and qualified partnerships."
      actionLabel="Explore an Organizational needs"
      actionHref="/contact"
      image="/pharmacy-workflow.jpg"
      imageAlt="Healthcare professionals reviewing pharmacy operations information together"
    />
    <section className="section" id="capabilities"><div className="container"><SectionHeading eyebrow="Capabilities" title="Focused support for the operating environment." /><div className="service-grid service-grid--3">{[[Pill,"Operations planning","Review processes, roles, service needs, and operational priorities."],[Workflow,"Medication workflows","Map how information and responsibility move through medication-related work."],[BarChart3,"Data & reporting","Define useful reporting, governance, quality checks, and decision needs."],[Network,"Technology evaluation","Assess fit, workflow impact, interoperability, and implementation readiness."],[ClipboardCheck,"Research coordination","Plan evidence review, research coordination, and responsible handoffs."],[Users,"Partner identification","Clarify when a separately qualified organization or professional is required."]].map(([icon,title,text], index) => <ServiceCard key={String(title)} number={String(index + 1).padStart(2, "0")} icon={icon as typeof Pill} title={String(title)} text={String(text)} />)}</div></div></section>
    <section className="section section--soft" id="workflow"><div className="container"><SectionHeading eyebrow="Working method" title="From operating question to responsible action." /><ProcessSteps steps={[{ title: "Review the current workflow", text: "Understand the setting, people, information, and points of friction." }, { title: "Identify obligations", text: "Document privacy, safety, regulatory, technology, and partner considerations." }, { title: "Design the approach", text: "Agree changes, owners, measures, review points, and required delivery expertise." }]} /></div></section>
    <section className="section" id="roles"><div className="container"><SectionHeading eyebrow="Responsibility matrix" title="Know who owns each part of the work." /><ResponsibilityPanel columns={[{ title: "Freedom", items: ["Needs and workflow analysis", "Planning and stakeholder coordination", "Options and reporting support"] }, { title: "Client", items: ["Business and clinical decisions", "Internal approvals and data access", "Operational ownership"] }, { title: "Qualified partner", items: ["Licensed or regulated services", "Technical implementation", "Specialist delivery where required"] }]} /></div></section>
    <AudienceSection
      eyebrow="Organizations served"
      title="Relevant to teams managing medication-related operations."
      items={[
        { label: "Pharmacy operations", title: "Pharmacy operators and healthcare providers", text: "Teams reviewing workflows, reporting, technology, service coordination, and operating responsibilities.", image: "/pharma-operations-card.jpg" },
        { label: "Life sciences", title: "Life sciences and research organizations", text: "Organizations planning evidence, research coordination, information flow, and qualified partnerships.", image: "/pharma-lifesciences-card.jpg" },
        { label: "Connected systems", title: "Technology and public-sector teams", text: "Partners working on responsible data, digital processes, programs, and medication-related services.", image: "/pharma-systems-card.jpg" },
      ]}
      variant="soft"
    />
    <section className="section section--tint" id="faq"><div className="container"><SectionHeading eyebrow="Common questions" title="Pharmacy support FAQ." /><FAQAccordion items={[{ question: "What can Freedom help review?", answer: "Freedom can discuss operating priorities, workflows, coordination, reporting, technology, research planning, and partnership needs." }, { question: "How does an engagement begin?", answer: "The team first reviews the setting, current process, decision owners, constraints, and the result the organization needs." }, { question: "When is a qualified partner needed?", answer: "Licensed, clinical, manufacturing, laboratory, regulated, or specialist technical work remains with an appropriately qualified organization or professional." }]} /></div></section>
    <CTASection title="Discuss a pharmacy operations need." text="Share the setting, current workflow, constraints, and the result your team needs." />
  </PageLayout>;
}

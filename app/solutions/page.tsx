import type { Metadata } from "next";
import { Activity, Building2, FlaskConical, HeartHandshake, Laptop2, Users } from "lucide-react";
import { AudienceSection, ProcessSteps, SectionHeading, ServiceCard } from "../components/ContentBlocks";
import { OrganizationHero } from "../components/OrganizationHero";
import { PageLayout } from "../components/PageLayout";
import { ServicesShowcase } from "../components/ServicesShowcase";
import { connectedServices } from "../content/organization";

export const metadata: Metadata = {
  title: "Healthcare Operations & Advisory Support",
  description: "Healthcare operations, pharmacy, technology, workforce, quality, and public-program support for organizations.",
  alternates: { canonical: "/solutions" },
};

const audienceItems = [
  {
    label: "Care delivery",
    title: "Providers and community-care organizations",
    text: "Teams improving service coordination, capacity, workforce, and day-to-day operations.",
    image: "/healthcare-team.jpg",
    href: "/contact",
  },
  {
    label: "Specialized operations",
    title: "Pharmacy and life sciences teams",
    text: "Organizations reviewing medication workflows, data, technology, and partner requirements.",
    image: "/pharmacy-workflow.jpg",
    href: "/contact",
  },
  {
    label: "Community systems",
    title: "Public, academic, and nonprofit partners",
    text: "Programs that need accountable planning, coordination, evidence, and measurable objectives.",
    image: "/public-health-team.jpg",
    href: "/contact",
  },
];

const services = [
  [Activity, "Healthcare operations", "Program planning, workflow review, service coordination, and process improvement.", "/solutions"],
  [FlaskConical, "Pharmacy support", "Advisory support for medication workflows, operations, technology, and partner needs.", "/pharma"],
  [Laptop2, "Technology & analytics", "Digital planning, data governance, interoperability, reporting, and workflow support.", "/technology"],
  [Building2, "Public-sector programs", "Planning and coordination for public health and community initiatives.", "/government"],
  [Users, "Research & workforce", "Evidence review, education partnerships, competency planning, and coordination.", "/impact"],
  [HeartHandshake, "Quality & safety", "Practical standards for responsibility, privacy, risk awareness, and review.", "/quality"],
] as const;

export default function SolutionsPage() {
  return (
    <PageLayout>
      <OrganizationHero
        title="Healthcare Operations"
        intro="Plan workflows, technology, workforce initiatives, pharmacy operations, quality programs, and community-health projects with clearly defined responsibilities."
        actionLabel="Explore an Organizational needs"
        actionHref="/contact"
        image="/healthcare-operations-hero.png"
        imageAlt="Healthcare professional in hospital corridor"
      />
      <section className="section" id="services">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Support shaped around the work in front of you."
            text="Start with the operational problem. We then identify the most relevant capability and the people responsible for delivery."
          />
          <div className="service-grid">
            {services.map(([icon, title, text, href], index) => (
              <ServiceCard
                key={title}
                number={String(index + 1).padStart(2, "0")}
                icon={icon}
                title={title}
                text={text}
                href={href}
              />
            ))}
          </div>
        </div>
      </section>

      <AudienceSection
        title="Built for teams working across healthcare and community services."
        items={audienceItems}
        variant="white"
        cta={{ label: "Explore Our Solutions", href: "/contact" }}
      />

      <section className="section" id="process">
        <div className="container">
          <SectionHeading eyebrow="A practical engagement" title="Three steps from need to next action." />
          <ProcessSteps
            steps={[
              { title: "Define", text: "Document the problem, people affected, operating context, constraints, and desired result." },
              { title: "Assign roles", text: "Agree what Freedom, the client, and any qualified delivery partner will own." },
              { title: "Agree scope", text: "Confirm deliverables, review points, privacy expectations, and next actions." },
            ]}
          />
        </div>
      </section>

      <ServicesShowcase
        title="Services"
        services={connectedServices.filter((s) => s.href !== "/solutions")}
        id="responsibility"
      />
    </PageLayout>
  );
}

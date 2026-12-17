export type PublicationStatus = "published" | "internal";

export const organization = {
  name: "Freedom Health Club Corp",
  descriptor: "Healthcare & Community Services",
  logoTagline: "Building the Future of Healthcare",
  website: "https://freedom-health-club.rohitanand7357.chatgpt.site",
  publicContact: {
    phone: "(502) 377-6786",
    phoneHref: "tel:+15023776786",
    fax: "(502) 406-6151",
    tty: "711",
    email: null,
    officeHours: "Monday–Friday, 8:00 a.m.–6:00 p.m. Eastern",
    publicationStatus: "published" as PublicationStatus,
    internalNotes: "Contact details supplied in the October 19, 2026 website outline.",
  },
  offices: [
    {
      id: "jeffersonville",
      name: "Jeffersonville Office",
      type: "Corporate office",
      lines: ["1305 Wall Street", "Jeffersonville, IN 47130"],
      query: "1305 Wall Street, Jeffersonville, IN 47130",
      verified: true,
      publicationStatus: "internal" as PublicationStatus,
      source: "Owner-provided organization content",
      lastVerified: null,
      internalNotes: "Do not imply this is a walk-in or patient-care location without confirmation.",
    },
    {
      id: "louisville",
      name: "Louisville Office",
      type: "Corporate office",
      lines: ["9850 Von Allmen Court, Brownsboro Crossing", "Suite 201, Louisville, KY 40241"],
      query: "9850 Von Allmen Court, Brownsboro Crossing, Suite 201, Louisville, KY 40241",
      verified: true,
      publicationStatus: "published" as PublicationStatus,
      source: "Owner-provided organization content",
      lastVerified: null,
      internalNotes: "Postal code and walk-in availability still require owner confirmation.",
    },
  ],
  leadership: [
    {
      name: "Dr. Nachiketa Bhatt",
      title: "Founder & President",
      verified: true,
      publicationStatus: "published" as PublicationStatus,
      source: "Owner-provided leadership draft",
      lastVerified: null,
      internalNotes: "A professional headshot may be added when supplied by the owner.",
    },
    {
      name: "Nachiket Patel",
      title: "Director of Business Development & Enterprise Strategy",
      verified: true,
      publicationStatus: "published" as PublicationStatus,
      source: "Owner-provided leadership draft",
      lastVerified: null,
      internalNotes: "A professional headshot may be added when supplied by the owner.",
    },
    {
      name: "Brenda Robertson",
      title: "Vice President of Administration & Corporate Operations",
      verified: true,
      publicationStatus: "published" as PublicationStatus,
      source: "Owner-provided leadership draft",
      lastVerified: null,
      internalNotes: "A professional headshot may be added when supplied by the owner.",
    },
  ],
} as const;

export const publishedOffices = organization.offices.filter(
  (office) => office.verified && office.publicationStatus === "published",
);

export const publishedLeadership = organization.leadership.filter(
  (leader) => leader.verified && leader.publicationStatus === "published",
);

export type ConnectedService = {
  number: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  description: string;
};

export const connectedServices: ConnectedService[] = [
  {
    number: "01",
    title: "Healthcare operations",
    href: "/solutions",
    image: "/healthcare-operations-hero.png",
    imageAlt: "Healthcare team collaborating in modern clinical environment",
    description: "Program planning, workflow review, service coordination, and process improvement for healthcare organizations.",
  },
  {
    number: "02",
    title: "Pharmacy support",
    href: "/pharma",
    image: "/pharmacy-workflow.jpg",
    imageAlt: "Healthcare professionals reviewing pharmacy workflows and documentation",
    description: "Advisory support for medication workflows, operations, technology, and qualified partner needs.",
  },
  {
    number: "03",
    title: "Technology & analytics",
    href: "/technology",
    image: "/technology-hero.jpg",
    imageAlt: "Healthcare professionals reviewing clinical analytics and data dashboards",
    description: "Digital planning, data governance, interoperability, reporting, and workflow support grounded in operational realities.",
  },
  {
    number: "04",
    title: "Public-sector programs",
    href: "/government",
    image: "/public-health-team.jpg",
    imageAlt: "Public health team collaborating in meeting room",
    description: "Accountable planning and coordination for public health, preparedness, workforce, and community initiatives.",
  },
  {
    number: "05",
    title: "Research & workforce",
    href: "/impact",
    image: "/workforce-education.jpg",
    imageAlt: "Students and professionals collaborating around research and workforce planning",
    description: "Evidence review, education partnerships, competency planning, and coordination across healthcare research.",
  },
  {
    number: "06",
    title: "Quality & safety",
    href: "/quality",
    image: "/healthcare-team.jpg",
    imageAlt: "Clinical leadership and quality assurance professionals reviewing care standards",
    description: "Practical operating standards for responsibility, privacy, safety awareness, risk escalation, and continuous review.",
  },
];


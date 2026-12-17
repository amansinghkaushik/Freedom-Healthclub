import type { Metadata } from "next";
import "./globals.css";
import { organization, publishedOffices } from "./content/organization";
import { GsapTextAnimator } from "./components/GsapTextAnimator";

const siteUrl = "https://freedom-health-club.rohitanand7357.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Freedom Health Club", template: "%s | Freedom Health Club" },
  description: "Care information for families and practical healthcare support for organizations and community partners.",
  alternates: { canonical: "/" },
  icons: { icon: "/brand-icon.png", apple: "/brand-icon.png" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    siteName: "Freedom Health Club",
    type: "website",
    title: "Freedom Health Club",
    description: "Care information for families and practical healthcare support for organizations.",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Freedom Health Club" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: organization.name,
  url: siteUrl,
  description: "Healthcare and community services for families, organizations, and partners.",
  logo: `${siteUrl}/freedom-health-club-logo-clean.png`,
  telephone: organization.publicContact.phone,
  address: publishedOffices.map((office) => ({
    "@type": "PostalAddress",
    streetAddress: office.lines[0],
    addressLocality: office.id === "jeffersonville" ? "Jeffersonville" : "Louisville",
    addressRegion: office.id === "jeffersonville" ? "IN" : "KY",
    postalCode: office.id === "jeffersonville" ? "47130" : "40241",
    addressCountry: "US",
  })),
};

const SF_PRO_FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className="font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif]"
      style={{ fontFamily: SF_PRO_FONT }}
    >
      <head>
        <link rel="preload" href="/HeroImageFreedom.png" as="image" type="image/png" fetchPriority="high" />
        <link rel="preload" href="/logo.png" as="image" type="image/png" />
      </head>
      <body
        className="antialiased font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif]"
        style={{ fontFamily: SF_PRO_FONT }}
      >
        <GsapTextAnimator />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { PageLayout } from "./components/PageLayout";
import { HeroSection } from "./components/HeroSection";
import { AboutIntroSection } from "./components/AboutIntroSection";
import { CareServicesSection } from "./components/CareServicesSection";
import { SupportTopicsSection } from "./components/SupportTopicsSection";
import { InquiryProcessSection } from "./components/InquiryProcessSection";

export const metadata: Metadata = {
  title: "Care Services & Healthcare Operations",
  description: "Freedom Health Club helps families understand care options and supports healthcare organizations with operations, pharmacy, technology, workforce, and community programs.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <div className="relative z-20 bg-white">
        <AboutIntroSection />
        <CareServicesSection />
        <SupportTopicsSection />
        <InquiryProcessSection />
      </div>
    </PageLayout>
  );
}

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/care-services", destination: "/care", permanent: false },
      { source: "/utilization-management", destination: "/um", permanent: false },
      { source: "/members", destination: "/um/members", permanent: false },
      { source: "/providers", destination: "/um/providers", permanent: false },
      { source: "/appeals-and-complaints", destination: "/um/appeals", permanent: false },
      { source: "/transparency-reports", destination: "/um/reports", permanent: false },
      { source: "/healthcare-operations", destination: "/solutions", permanent: false },
      { source: "/pharmacy-support", destination: "/pharma", permanent: false },
      { source: "/technology-and-analytics", destination: "/technology", permanent: false },
      { source: "/public-sector-programs", destination: "/government", permanent: false },
      { source: "/research-and-workforce", destination: "/impact", permanent: false },
      { source: "/quality-and-safety", destination: "/quality", permanent: false },
      { source: "/accreditation-and-registrations", destination: "/accreditation", permanent: false },
      { source: "/hipaa-notice", destination: "/privacy#hipaa", permanent: false },
      { source: "/request-info", destination: "/contact", permanent: false },
      { source: "/organisations", destination: "/solutions", permanent: false },
      { source: "/organizations", destination: "/solutions", permanent: false },
    ];
  },
};

export default nextConfig;

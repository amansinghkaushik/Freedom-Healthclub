import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://freedom-health-club.rohitanand7357.chatgpt.site/sitemap.xml",
  };
}

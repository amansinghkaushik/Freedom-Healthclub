import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Freedom Health Club",
    short_name: "Freedom Health",
    description: "Healthcare and community services for families, organizations, and partners.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F8FA",
    theme_color: "#082B3C",
    icons: [{ src: "/brand-icon.png", sizes: "256x256", type: "image/png" }],
  };
}

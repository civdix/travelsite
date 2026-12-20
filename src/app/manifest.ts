import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: siteConfig.colors.cream,
    theme_color: siteConfig.colors.brown,
    icons: [
      {
        src: siteConfig.logo,
        sizes: "any",
        type: siteConfig.logo.endsWith(".svg") ? "image/svg+xml" : "image/png",
      },
    ],
  };
}

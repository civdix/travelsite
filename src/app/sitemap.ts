import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import { destinations } from "@/data/destinations";
import { temples } from "@/data/temples";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: siteConfig.lastUpdated, changeFrequency: "weekly", priority: 1.0 },
    { url: absoluteUrl("/destinations"), lastModified: siteConfig.lastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/temples"), lastModified: siteConfig.lastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/guides"), lastModified: siteConfig.lastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/festivals"), lastModified: siteConfig.lastUpdated, changeFrequency: "monthly", priority: 0.85 },
    { url: absoluteUrl("/braj-84-kos-yatra"), lastModified: siteConfig.lastUpdated, changeFrequency: "monthly", priority: 0.85 },
    { url: absoluteUrl("/about"), lastModified: siteConfig.lastUpdated, changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/contact"), lastModified: siteConfig.lastUpdated, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/sitemap"), lastModified: siteConfig.lastUpdated, changeFrequency: "monthly", priority: 0.4 },
    { url: absoluteUrl("/privacy-policy"), lastModified: siteConfig.lastUpdated, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms-and-conditions"), lastModified: siteConfig.lastUpdated, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/disclaimer"), lastModified: siteConfig.lastUpdated, changeFrequency: "yearly", priority: 0.2 },
  ];

  const destinationUrls: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: absoluteUrl(`/destinations/${d.slug}`),
    lastModified: d.lastUpdated,
    changeFrequency: "monthly",
    priority: d.slug === "vrindavan" || d.slug === "mathura" ? 0.95 : 0.85,
  }));

  const templeUrls: MetadataRoute.Sitemap = temples.map((t) => ({
    url: absoluteUrl(`/temples/${t.slug}`),
    lastModified: t.lastUpdated,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const guideUrls: MetadataRoute.Sitemap = guides.map((g) => ({
    url: absoluteUrl(`/guides/${g.slug}`),
    lastModified: g.lastUpdated,
    changeFrequency: "monthly",
    priority: g.slug === "vrindavan-temple-timings" ? 0.95 : 0.85,
  }));

  return [...staticPages, ...destinationUrls, ...templeUrls, ...guideUrls];
}

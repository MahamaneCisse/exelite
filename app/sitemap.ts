import { MetadataRoute } from "next";
import { servicePages } from "@/app/service-pages";
import { siteUrl } from "@/app/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-05-18"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: new Date("2026-05-18"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...servicePages.map((page) => ({
      url: `${siteUrl}/services/${page.slug}`,
      lastModified: new Date("2026-05-18"),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date("2026-05-18"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/cgu`,
      lastModified: new Date("2026-05-18"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteUrl}/politique-confidentialite`,
      lastModified: new Date("2026-05-18"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}

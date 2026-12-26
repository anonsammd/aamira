import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { getAllProjects, getAllInsights } from "@/lib/content";

const CORE_UPDATED_AT = new Date("2026-12-25");
const LEGAL_UPDATED_AT = new Date("2026-12-15");
const CORPORATE_UPDATED_AT = new Date("2026-12-25");

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects();
  const insights = getAllInsights();

  const corePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/our-services`, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/projects`, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/projects/done`, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/projects/running`, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/pan-india`, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/locations`, lastModified: new Date("2026-12-25"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/turnkey-civil-infrastructure-india`, lastModified: CORE_UPDATED_AT, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/about-us`, lastModified: CORPORATE_UPDATED_AT, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/leadership`, lastModified: CORPORATE_UPDATED_AT, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/partnership`, lastModified: CORPORATE_UPDATED_AT, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/insights`, lastModified: new Date("2026-11-18"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/contact-us`, lastModified: CORPORATE_UPDATED_AT, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: LEGAL_UPDATED_AT, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service`, lastModified: LEGAL_UPDATED_AT, changeFrequency: "yearly", priority: 0.3 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${SITE_URL}/our-services/${s.slug}`,
    lastModified: new Date(s.updatedAt),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const insightPages: MetadataRoute.Sitemap = insights.map((a) => ({
    url: `${SITE_URL}/insights/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const locationPages: MetadataRoute.Sitemap = LOCATIONS.map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: new Date(loc.updatedAt),
    changeFrequency: "monthly",
    priority: loc.group === "ncr-core" ? 0.92 : 0.85,
  }));

  return [...corePages, ...servicePages, ...locationPages, ...projectPages, ...insightPages];
}

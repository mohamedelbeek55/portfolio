import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Project case-study URLs are added from src/data/projects.ts in a later phase.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}

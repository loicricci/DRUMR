import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

// FR-010
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/glossary", "/privacy", "/terms"].map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.5,
  }));
}

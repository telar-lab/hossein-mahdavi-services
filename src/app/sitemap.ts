import type { MetadataRoute } from "next";
import { getPublicSiteOrigin, isPublicIndexingEnabled } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getPublicSiteOrigin();
  if (!isPublicIndexingEnabled() || !origin) {
    return [];
  }
  const routes = ["/", "/contact"];
  return routes.map((route) => ({
    url: new URL(route, origin).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.6,
  }));
}

import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.NODE_ENV !== "production" || process.env.PUBLIC_INDEXING_ENABLED !== "true" || !origin) {
    return [];
  }
  const routes = ["/", "/about", "/services", "/portfolio", "/blog", "/contact", "/request-service"];
  return routes.map((route) => ({
    url: new URL(route, origin).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.6,
  }));
}

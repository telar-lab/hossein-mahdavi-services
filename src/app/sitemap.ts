import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { getPublicSiteOrigin } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getPublicSiteOrigin();
  if (process.env.NODE_ENV !== "production" || process.env.PUBLIC_INDEXING_ENABLED !== "true" || !origin) {
    return [];
  }
  const routes = [
    "/",
    "/about",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/contact",
  ];
  return routes.map((route) => ({
    url: new URL(route, origin).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/services" ? 0.8 : 0.6,
  }));
}

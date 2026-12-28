import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { getPublicSiteOrigin, isPublicIndexingEnabled } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getPublicSiteOrigin();
  if (!isPublicIndexingEnabled() || !origin) return [];

  const routes = ["/", "/contact", "/blog"];
  const staticEntries = routes.map((route) => ({
    url: new URL(route, origin).toString(),
    changeFrequency: route === "/" ? "weekly" as const : "monthly" as const,
    priority: route === "/" ? 1 : 0.6,
  }));
  const articleEntries = articles.map((article) => ({
    url: new URL("/blog/" + article.slug, origin).toString(),
    lastModified: new Date(article.publishedAtISO),
    changeFrequency: "yearly" as const,
    priority: 0.65,
  }));
  return [...staticEntries, ...articleEntries];
}

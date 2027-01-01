import type { MetadataRoute } from "next";
import { getPublicArticles, getPublicPortfolio, getPublicServices } from "@/lib/public-content";
import { getPublicSiteOrigin, isPublicIndexingEnabled } from "@/lib/site-origin";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getPublicSiteOrigin();
  if (!isPublicIndexingEnabled() || !origin) return [];

  const [services, articles, projects] = await Promise.all([
    getPublicServices(),
    getPublicArticles(),
    getPublicPortfolio(),
  ]);

  const routes = ["/", "/contact", ...(services.length ? ["/services"] : []), ...(articles.length ? ["/blog"] : []), ...(projects.length ? ["/portfolio"] : [])];
  const staticEntries = routes.map((route) => ({
    url: new URL(route, origin).toString(),
    changeFrequency: route === "/" ? "weekly" as const : "monthly" as const,
    priority: route === "/" ? 1 : 0.6,
  }));

  const serviceEntries = services.map((service) => ({
    url: new URL("/services/" + service.slug, origin).toString(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));
  const articleEntries = articles.map((article) => ({
    url: new URL("/blog/" + article.slug, origin).toString(),
    lastModified: article.published_at ? new Date(article.published_at) : undefined,
    changeFrequency: "yearly" as const,
    priority: 0.65,
  }));
  const portfolioEntries = projects.map((project) => ({
    url: new URL("/portfolio/" + project.slug, origin).toString(),
    changeFrequency: "yearly" as const,
    priority: 0.55,
  }));

  return [...staticEntries, ...serviceEntries, ...articleEntries, ...portfolioEntries];
}

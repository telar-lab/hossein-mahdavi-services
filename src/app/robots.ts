import type { MetadataRoute } from "next";
import { getPublicSiteOrigin, isPublicIndexingEnabled } from "@/lib/site-origin";

export default function robots(): MetadataRoute.Robots {
  const origin = getPublicSiteOrigin();
  const canIndex = isPublicIndexingEnabled();
  if (!canIndex || !origin) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", origin).toString(),
  };
}

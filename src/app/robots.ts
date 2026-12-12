import type { MetadataRoute } from "next";
import { getPublicSiteOrigin } from "@/lib/site-origin";

export default function robots(): MetadataRoute.Robots {
  const origin = getPublicSiteOrigin();
  const canIndex = process.env.NODE_ENV === "production" && process.env.PUBLIC_INDEXING_ENABLED === "true" && origin !== null;
  if (!canIndex || !origin) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", origin).toString(),
  };
}

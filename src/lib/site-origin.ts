export function getPublicSiteOrigin(): URL | null {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredOrigin) return null;

  try {
    const origin = new URL(configuredOrigin);
    const hostname = origin.hostname.toLowerCase();
    const isIpLiteral =
      /^\\d{1,3}(?:\\.\\d{1,3}){3}$/.test(hostname) ||
      (hostname.startsWith("[") && hostname.endsWith("]"));
    const isLocalOrReservedHost =
      hostname === "localhost" ||
      hostname.endsWith(".localhost") ||
      hostname.endsWith(".local") ||
      hostname.endsWith(".internal") ||
      hostname.endsWith(".test") ||
      hostname.endsWith(".invalid") ||
      hostname.endsWith(".example");
    const hasPublicDnsShape =
      hostname.includes(".") && !hostname.startsWith(".") && !hostname.endsWith(".");

    if (
      origin.protocol !== "https:" ||
      !hasPublicDnsShape ||
      isIpLiteral ||
      isLocalOrReservedHost ||
      origin.username ||
      origin.password ||
      origin.pathname !== "/" ||
      origin.search ||
      origin.hash
    ) {
      return null;
    }
    return origin;
  } catch {
    return null;
  }
}

export function getCanonicalUrl(path: string): string | undefined {
  const origin = getPublicSiteOrigin();
  if (!origin || !path.startsWith("/") || path.startsWith("//")) return undefined;
  return new URL(path, origin).toString();
}

export function getSocialImageUrl(path: string): string | undefined {
  const origin = getPublicSiteOrigin();
  if (!origin || !path.startsWith("/") || path.startsWith("//")) return undefined;
  return new URL(path, origin).toString();
}

export function isPublicIndexingEnabled(): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    process.env.PUBLIC_INDEXING_ENABLED === "true" &&
    getPublicSiteOrigin() !== null
  );
}

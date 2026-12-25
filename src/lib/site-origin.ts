export function getPublicSiteOrigin(): URL | null {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredOrigin) return null;

  try {
    const origin = new URL(configuredOrigin);
    if (
      origin.protocol !== "https:" ||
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

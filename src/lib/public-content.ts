import "server-only";
import { getSitePresentation, type PublicSettingsState, type PublicSiteSettings, type SitePresentation } from "@/lib/site";

export async function getPublicSettings(): Promise<PublicSettingsState> {
  if (!isPublicCmsEnabled()) return { status: "disabled" };
  const data = await publicApi<PublicSiteSettings>("/settings/public");
  return data ? { status: "ready", data } : { status: "unavailable" };
}

export async function getPublicSitePresentation(): Promise<SitePresentation> {
  return getSitePresentation(await getPublicSettings());
}

export type PublicService = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: { name: string; slug: string } | null;
  featured_media: null;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
};

export type PublicArticle = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: { name: string; slug: string } | null;
  featured_media: null;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
};

export type PublicPortfolioItem = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  service: PublicService | null;
  project_date: string | null;
  featured_media: null;
  images: [];
  seo_title: string | null;
  seo_description: string | null;
};

type Envelope<T> = { success: true; data: T };

export function isPublicCmsEnabled(): boolean {
  return process.env.PUBLIC_CMS_CONTENT_ENABLED === "true";
}

function apiBaseUrl(): string | null {
  const configured = process.env.API_BASE_URL;
  if (!configured) return null;

  try {
    const url = new URL(configured);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return null;
    return url.origin;
  } catch {
    return null;
  }
}

async function publicApi<T>(path: string): Promise<T | null> {
  if (!isPublicCmsEnabled()) return null;
  const base = apiBaseUrl();
  if (!base) return null;

  try {
    const response = await fetch(`${base}/api/v1${path}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      redirect: "manual",
    });
    if (response.status === 301 || response.status === 308) {
      const location = response.headers.get("location");
      const target = location?.split("/").filter(Boolean).at(-1);
      if (target && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(target)) {
        return { redirect_to: target } as T;
      }
      return null;
    }
    if (!response.ok) return null;
    const payload = (await response.json()) as Envelope<T>;
    return payload?.success === true ? payload.data : null;
  } catch {
    return null;
  }
}

export async function getPublicServices(): Promise<PublicService[]> {
  const data = await publicApi<PublicService[] | { data: PublicService[] }>("/services?per_page=100&sort_by=display_order&sort_direction=asc");
  if (Array.isArray(data)) return data;
  return data && Array.isArray(data.data) ? data.data : [];
}

export async function getPublicService(slug: string): Promise<PublicService | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const data = await publicApi<PublicService | { redirect_to: string }>("/services/" + encodeURIComponent(slug));
  if (!data || "redirect_to" in data) return null;
  return data;
}

export async function getPublicArticles(): Promise<PublicArticle[]> {
  const data = await publicApi<PublicArticle[] | { data: PublicArticle[] }>("/articles?per_page=100&sort_by=published_at&sort_direction=desc");
  if (Array.isArray(data)) return data;
  return data && Array.isArray(data.data) ? data.data : [];
}

export async function getPublicArticle(slug: string): Promise<PublicArticle | { redirect_to: string } | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const data = await publicApi<PublicArticle | { redirect_to: string }>("/articles/" + encodeURIComponent(slug));
  return data;
}

export async function getPublicPortfolio(): Promise<PublicPortfolioItem[]> {
  const data = await publicApi<PublicPortfolioItem[] | { data: PublicPortfolioItem[] }>("/portfolio?per_page=100&sort_by=display_order&sort_direction=asc");
  if (Array.isArray(data)) return data;
  return data && Array.isArray(data.data) ? data.data : [];
}

export async function getPublicPortfolioItem(slug: string): Promise<PublicPortfolioItem | { redirect_to: string } | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const data = await publicApi<PublicPortfolioItem | { redirect_to: string }>("/portfolio/" + encodeURIComponent(slug));
  return data;
}

export function plainText(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
}

export function formatPublishedDate(value: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "Asia/Tehran" }).format(date);
}

export function estimateReadingMinutes(value: string): number {
  const words = plainText(value).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export type PublicSiteSettings = {
  business_name: string;
  short_description: string | null;
  phone: string | null;
  whatsapp_url: string | null;
  email: string | null;
  address: string | null;
  service_areas: string[];
  opening_hours: Array<{
    day: string;
    is_closed: boolean;
    opens_at: string | null;
    closes_at: string | null;
  }>;
  opening_hours_timezone: string;
  social_links: Array<{ platform: string; url: string }>;
  site_title: string | null;
  default_meta_description: string | null;
  logo: null;
  default_og_image: null;
};

export type PublicSettingsState =
  | { status: "disabled" }
  | { status: "unavailable" }
  | { status: "ready"; data: PublicSiteSettings };

export type SitePresentation = {
  name: string;
  phone: string | null;
  phoneHref: string | null;
  hours: string;
  description: string;
  siteTitle: string;
  metaDescription: string;
  whatsappUrl: string | null;
  email: string | null;
  address: string | null;
  serviceAreas: string[];
  socialLinks: Array<{ platform: string; url: string }>;
};

export const site = {
  name: "دما گستر",
  phone: "09054945338",
  phoneHref: "tel:09054945338",
  hours: "۰۸:۰۰ تا ۲۰:۰۰، روزهای کاری به‌جز تعطیلات",
  description:
    "دما گستر بر سیستم‌های سرمایش و گرمایش ساختمان و تجهیزات مکانیکی مرتبط تمرکز دارد. برای اطلاع از امکان ارائه خدمت، با مجموعه تماس بگیرید.",
} as const;

const dayLabels: Record<string, string> = {
  saturday: "شنبه",
  sunday: "یکشنبه",
  monday: "دوشنبه",
  tuesday: "سه‌شنبه",
  wednesday: "چهارشنبه",
  thursday: "پنجشنبه",
  friday: "جمعه",
};

function safePhoneHref(value: string | null): string | null {
  if (!value) return null;
  const normalized = value.replace(/[\s()-]/g, "");
  return /^\+?[0-9]{8,15}$/.test(normalized) ? `tel:${normalized}` : null;
}

function safeWhatsAppUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "wa.me" && /^\/[1-9][0-9]{7,14}$/.test(url.pathname)
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function formatHours(hours: PublicSiteSettings["opening_hours"]): string {
  const validHours = hours.filter((entry) => entry && typeof entry.day === "string" && typeof entry.is_closed === "boolean");
  if (!validHours.length) return "ساعات پاسخ‌گویی اعلام نشده است.";
  return validHours.map((entry) => {
    const day = dayLabels[entry.day] ?? entry.day;
    if (entry.is_closed) return `${day}: تعطیل`;
    if (!entry.opens_at || !entry.closes_at) return null;
    return `${day}: ${entry.opens_at} تا ${entry.closes_at}`;
  }).filter((value): value is string => value !== null).join("، ");
}

export function getSitePresentation(state: PublicSettingsState): SitePresentation {
  if (state.status === "disabled") {
    return {
      name: site.name,
      phone: site.phone,
      phoneHref: site.phoneHref,
      hours: site.hours,
      description: site.description,
      siteTitle: site.name,
      metaDescription: site.description,
      whatsappUrl: null,
      email: null,
      address: null,
      serviceAreas: [],
      socialLinks: [],
    };
  }

  if (state.status === "unavailable") {
    return {
      name: site.name,
      phone: null,
      phoneHref: null,
      hours: "اطلاعات ساعات پاسخ‌گویی در دسترس نیست.",
      description: site.description,
      siteTitle: site.name,
      metaDescription: site.description,
      whatsappUrl: null,
      email: null,
      address: null,
      serviceAreas: [],
      socialLinks: [],
    };
  }

  const data = state.data;
  const phone = typeof data.phone === "string" && data.phone.trim() ? data.phone.trim() : null;
  const openingHours = Array.isArray(data.opening_hours) ? data.opening_hours : [];
  const serviceAreas = Array.isArray(data.service_areas) ? data.service_areas : [];
  const socialLinks = Array.isArray(data.social_links) ? data.social_links : [];
  return {
    name: data.business_name.trim() || site.name,
    phone,
    phoneHref: safePhoneHref(phone),
    hours: formatHours(openingHours),
    description: data.short_description?.trim() || site.description,
    siteTitle: data.site_title?.trim() || data.business_name.trim() || site.name,
    metaDescription: data.default_meta_description?.trim() || data.short_description?.trim() || site.description,
    whatsappUrl: safeWhatsAppUrl(data.whatsapp_url),
    email: data.email?.trim() || null,
    address: data.address?.trim() || null,
    serviceAreas: serviceAreas.filter((area) => typeof area === "string" && area.trim() !== ""),
    socialLinks: socialLinks.filter((link) => {
      try {
        const url = new URL(link.url);
        const hostname = url.hostname.toLowerCase();
        const localHost = hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local") || hostname.endsWith(".internal");
        return url.protocol === "https:" && !url.username && !url.password && !localHost && hostname.includes(".") && Boolean(link.platform.trim());
      } catch {
        return false;
      }
    }),
  };
}

export const navigation = [
  { href: "/", label: "خانه" },
  { href: "/services", label: "خدمات" },
  { href: "/portfolio", label: "نمونه‌کارها" },
  { href: "/blog", label: "دانش و راهنما" },
  { href: "/about", label: "درباره دما گستر" },
  { href: "/contact", label: "تماس" },
] as const;

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";
import {
  getPublicSiteOrigin,
  getSocialImageUrl,
  isPublicIndexingEnabled,
} from "@/lib/site-origin";

const vazirmatn = localFont({
  src: "../../public/fonts/Vazirmatn-Variable.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
  preload: true,
  fallback: ["Tahoma", "sans-serif"],
});

const publicSiteOrigin = getPublicSiteOrigin();
const metadataBase = publicSiteOrigin ?? undefined;
const socialImageUrl = getSocialImageUrl("/brand/dama-gostar-emblem.jpeg");
const indexingEnabled = isPublicIndexingEnabled();

export const metadata: Metadata = {
  metadataBase,
  title: { default: site.name + " | سیستم‌های سرمایش و گرمایش ساختمان، کولر گازی و پکیج", template: "%s | " + site.name },
  description: site.description,
  applicationName: site.name,
  alternates: metadataBase ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: site.name,
    title: site.name + " | سیستم‌های سرمایش و گرمایش ساختمان",
    description: site.description,
    images: socialImageUrl ? [{ url: socialImageUrl, alt: site.name }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name + " | سیستم‌های سرمایش و گرمایش ساختمان",
    description: site.description,
    images: socialImageUrl ? [socialImageUrl] : undefined,
  },
  robots: { index: indexingEnabled, follow: indexingEnabled },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazirmatn.variable}>
        <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

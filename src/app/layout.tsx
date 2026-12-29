import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteFrame } from "@/components/site-frame";
import { getPublicSitePresentation } from "@/lib/public-content";
import {
  getPublicSiteOrigin,
  getSocialImageUrl,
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

export async function generateMetadata(): Promise<Metadata> {
  const siteInfo = await getPublicSitePresentation();
  const title = siteInfo.name + " | سیستم‌های سرمایش و گرمایش ساختمان";
  return {
    metadataBase,
    title: { default: siteInfo.name + (siteInfo.phone ? " | سیستم‌های سرمایش و گرمایش ساختمان، کولر گازی و پکیج" : ""), template: "%s | " + siteInfo.name },
    description: siteInfo.description,
    applicationName: siteInfo.name,
    alternates: metadataBase ? { canonical: "/" } : undefined,
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: siteInfo.name,
      title,
      description: siteInfo.description,
      images: socialImageUrl ? [{ url: socialImageUrl, alt: siteInfo.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: siteInfo.description,
      images: socialImageUrl ? [socialImageUrl] : undefined,
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteInfo = await getPublicSitePresentation();
  return (
    <html lang="fa" dir="rtl">
      <body className={vazirmatn.variable}>
        <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
        <SiteFrame siteInfo={siteInfo}>{children}</SiteFrame>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
const metadataBase = configuredOrigin ? new URL(configuredOrigin) : undefined;
const indexingEnabled = process.env.NODE_ENV === "production" && process.env.PUBLIC_INDEXING_ENABLED === "true";

export const metadata: Metadata = {
  metadataBase,
  title: { default: site.name + " | خدمات تأسیسات ساختمان", template: "%s | " + site.name },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: site.name,
    title: site.name + " | خدمات تأسیسات ساختمان",
    description: site.description,
    images: [{ url: "/brand/dama-gostar-banner.jpeg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name + " | خدمات تأسیسات ساختمان",
    description: site.description,
    images: ["/brand/dama-gostar-banner.jpeg"],
  },
  robots: { index: indexingEnabled, follow: indexingEnabled },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

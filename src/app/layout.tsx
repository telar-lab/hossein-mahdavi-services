import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: site.name, template: "%s | " + site.name },
  description: site.description,
  applicationName: site.name,
  robots: {
    index: process.env.NODE_ENV === "production" && process.env.PUBLIC_INDEXING_ENABLED === "true",
    follow: process.env.NODE_ENV === "production" && process.env.PUBLIC_INDEXING_ENABLED === "true",
  },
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

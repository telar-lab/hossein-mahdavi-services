"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { SitePresentation } from "@/lib/site";

export function SiteFrame({ children, siteInfo }: Readonly<{ children: ReactNode; siteInfo: SitePresentation }>) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  if (isAdmin) return <main id="main-content" className="admin-root">{children}</main>;

  return <><SiteHeader siteInfo={siteInfo} /><main id="main-content">{children}</main><SiteFooter siteInfo={siteInfo} /></>;
}

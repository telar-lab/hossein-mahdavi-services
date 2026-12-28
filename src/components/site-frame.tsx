"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function SiteFrame({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  if (isAdmin) return <main id="main-content" className="admin-root">{children}</main>;

  return <><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></>;
}

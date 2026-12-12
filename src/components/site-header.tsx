"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navigation, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    mobileMenuRef.current?.removeAttribute("open");
  }, [pathname]);

  function closeMobileMenu() {
    mobileMenuRef.current?.removeAttribute("open");
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label={site.name + "، صفحه اصلی"}>
          <Image className="brand-mark" src="/brand/dama-gostar-emblem.jpeg" alt="" width={52} height={52} priority />
          <span className="brand-copy">
            <strong>{site.name}</strong>
            <small>تأسیسات مکانیکی ساختمان</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="ناوبری اصلی">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <details className="mobile-menu" ref={mobileMenuRef}>
          <summary aria-label="باز کردن فهرست صفحات">فهرست</summary>
          <nav className="mobile-menu-panel" aria-label="ناوبری موبایل">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request-service"
              aria-current={pathname === "/request-service" ? "page" : undefined}
              onClick={closeMobileMenu}
            >
              درخواست خدمات
            </Link>
          </nav>
        </details>
        <a className="button button-primary header-cta" href={site.phoneHref}>تماس مستقیم</a>
      </div>
    </header>
  );
}

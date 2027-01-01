"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, type SitePresentation } from "@/lib/site";

export function SiteHeader({ siteInfo }: Readonly<{ siteInfo: SitePresentation }>) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const requestIntakeEnabled = process.env.NEXT_PUBLIC_REQUEST_INTAKE_ENABLED === "true";
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function closeOnHistoryNavigation() {
      setMenuOpen(false);
    }
    window.addEventListener("popstate", closeOnHistoryNavigation);
    return () => window.removeEventListener("popstate", closeOnHistoryNavigation);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label={siteInfo.name + "، سیستم‌های سرمایش و گرمایش ساختمان، صفحه اصلی"}>
          <Image className="brand-mark" src="/brand/dama-gostar-emblem.jpeg" alt="" width={48} height={48} priority />
          <span className="brand-copy">
            <strong>{siteInfo.name}</strong>
            <small>سیستم‌های سرمایش و گرمایش ساختمان</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="ناوبری اصلی">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {requestIntakeEnabled ? <Link className="header-request" href="/request-service">ثبت درخواست خدمات</Link> : null}
          {siteInfo.phoneHref ? <a className="header-call" href={siteInfo.phoneHref} aria-label={"تماس مستقیم با " + siteInfo.name}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5 8.2 4l2 4.5-2.1 1.7a15 15 0 0 0 5.7 5.7l1.7-2.1 4.5 2-.5 3.2a2 2 0 0 1-2.2 1.7A16.5 16.5 0 0 1 3.3 6.7 2 2 0 0 1 5 4.5Z" /></svg>
            <span>تماس</span>
          </a> : null}
          <div className="mobile-menu-wrap">
            <button
              ref={menuToggleRef}
              className="mobile-menu-toggle"
              type="button"
              aria-label={menuOpen ? "بستن منوی صفحات" : "باز کردن منوی صفحات"}
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
            <div className="mobile-menu-panel" id="mobile-primary-navigation" hidden={!menuOpen}>
                <div className="mobile-menu-heading">
                  <span>دسترسی به صفحات</span>
                  <button
                    type="button"
                    className="mobile-menu-close"
                    onClick={() => {
                      setMenuOpen(false);
                      menuToggleRef.current?.focus();
                    }}
                    aria-label="بستن منو"
                  >×</button>
                </div>
                <nav aria-label="ناوبری موبایل">
                  {navigation.map((item) => (
                    <Link
                      href={item.href}
                      key={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span className="mobile-menu-arrow" aria-hidden="true">←</span>
                    </Link>
                  ))}
                </nav>
                <div className="mobile-menu-contact">
                  <span>برای ارتباط مستقیم</span>
                  {siteInfo.phoneHref && siteInfo.phone ? <a href={siteInfo.phoneHref} dir="ltr">{siteInfo.phone}</a> : <span>راه ارتباطی تلفنی در دسترس نیست.</span>}
                </div>
              </div>
          </div>
        </div>
      </div>
    </header>
  );
}

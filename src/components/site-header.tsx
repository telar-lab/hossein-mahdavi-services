import Image from "next/image";
import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function SiteHeader() {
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
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>
        <details className="mobile-menu">
          <summary aria-label="باز کردن فهرست صفحات">فهرست</summary>
          <nav className="mobile-menu-panel" aria-label="ناوبری موبایل">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
            <Link href="/request-service">درخواست خدمات</Link>
          </nav>
        </details>
        <a className="button button-primary header-cta" href={site.phoneHref}>تماس مستقیم</a>
      </div>
    </header>
  );
}

import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label={site.name + "، صفحه اصلی"}>
          <span className="brand-mark" aria-hidden="true">د</span>
          <span className="brand-copy">
            <strong>{site.name}</strong>
            <small>{site.tagline}</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="ناوبری اصلی">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>
        <Link className="button button-primary header-cta" href="/request-service">ثبت درخواست</Link>
      </div>
    </header>
  );
}

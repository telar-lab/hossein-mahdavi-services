import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="footer-brand" href="/">{site.name}</Link>
          <p>{site.tagline}</p>
          <p className="muted">{site.description}</p>
        </div>
        <div>
          <h2>راه‌های ارتباطی</h2>
          <a className="footer-phone" href={site.phoneHref} dir="ltr">{site.phone}</a>
          <p>{site.hours}</p>
        </div>
        <nav aria-label="پیوندهای سریع">
          <h2>دسترسی سریع</h2>
          <ul className="footer-links">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} {site.name}</div>
    </footer>
  );
}

import Link from "next/link";
import { site } from "@/lib/site";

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
          <a href={site.phoneHref} dir="ltr">{site.phone}</a>
          <p>{site.hours}</p>
        </div>
        <div>
          <h2>محدوده خدمات</h2>
          <p>{site.serviceAreas.join("، ")}</p>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} {site.name}</div>
    </footer>
  );
}

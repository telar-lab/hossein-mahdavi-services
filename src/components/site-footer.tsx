import Image from "next/image";
import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <section className="footer-identity" aria-labelledby="footer-brand-title">
          <Link className="footer-brand-lockup" href="/" aria-label={site.name + "، صفحه اصلی"}>
            <Image src="/brand/dama-gostar-emblem.jpeg" alt="" width={48} height={48} />
            <span id="footer-brand-title">{site.name}</span>
          </Link>
          <p>{site.description}</p>
          <a className="footer-primary-contact" href={site.phoneHref}>
            <span>برای هماهنگی و دریافت اطلاعات تماس بگیرید</span>
            <strong dir="ltr">{site.phone}</strong>
            <span className="footer-contact-arrow" aria-hidden="true">←</span>
          </a>
        </section>

        <nav className="footer-navigation" aria-label="دسترسی سریع">
          <h2>دسترسی سریع</h2>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>

        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">ارتباط با دما گستر</h2>
          <a className="footer-phone-link" href={site.phoneHref} dir="ltr">{site.phone}</a>
          <span className="footer-hours-label">ساعات پاسخ‌گویی</span>
          <p>{site.hours}</p>
          <Link className="footer-contact-link" href="/contact">اطلاعات تماس و راه‌های ارتباطی</Link>
        </section>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>سیستم‌های سرمایش و گرمایش ساختمان</span>
        </div>
      </div>
    </footer>
  );
}

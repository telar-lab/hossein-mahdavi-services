import Image from "next/image";
import Link from "next/link";
import { navigation, type SitePresentation } from "@/lib/site";

export function SiteFooter({ siteInfo }: Readonly<{ siteInfo: SitePresentation }>) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <section className="footer-identity" aria-labelledby="footer-brand-title">
          <Link className="footer-brand-lockup" href="/" aria-label={siteInfo.name + "، صفحه اصلی"}>
            <Image src="/brand/dama-gostar-emblem.jpeg" alt="" width={48} height={48} />
            <span id="footer-brand-title">{siteInfo.name}</span>
          </Link>
          <p>{siteInfo.description}</p>
          {siteInfo.phoneHref && siteInfo.phone ? <a className="footer-primary-contact" href={siteInfo.phoneHref}>
            <span>برای هماهنگی و دریافت اطلاعات تماس بگیرید</span>
            <strong dir="ltr">{siteInfo.phone}</strong>
            <span className="footer-contact-arrow" aria-hidden="true">←</span>
          </a> : null}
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
          {siteInfo.phoneHref && siteInfo.phone ? <a className="footer-phone-link" href={siteInfo.phoneHref} dir="ltr">{siteInfo.phone}</a> : <p>راه ارتباطی تلفنی اعلام نشده است.</p>}
          <span className="footer-hours-label">ساعات پاسخ‌گویی</span>
          <p>{siteInfo.hours}</p>
          <Link className="footer-contact-link" href="/contact">اطلاعات تماس و راه‌های ارتباطی</Link>
        </section>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {siteInfo.name}</span>
          <span>سیستم‌های سرمایش و گرمایش ساختمان</span>
        </div>
      </div>
    </footer>
  );
}

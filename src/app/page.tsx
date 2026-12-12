import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-mark" aria-hidden="true">
          <Image
            className="hero-mark-image"
            src="/brand/dama-gostar-emblem.jpeg"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 180px, 420px"
          />
        </div>
        <div className="container hero-content">
          <p className="eyebrow">حوزه تأسیسات مکانیکی ساختمان</p>
          <h1>آسایش پایدار، با رسیدگی اصولی به سیستم‌های سرمایش و گرمایش</h1>
          <p className="hero-description">{site.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
            <Link className="button button-secondary" href="/services">اطلاعات خدمات</Link>
          </div>
          <p className="hero-note">پاسخ‌گویی: {site.hours}</p>
        </div>
      </section>

      <section className="quick-facts" aria-label="اطلاعات تماس و فعالیت">
        <div className="container quick-facts-grid">
          <div className="quick-fact">
            <span className="quick-fact-label">تماس مستقیم</span>
            <a href={site.phoneHref} dir="ltr">{site.phone}</a>
          </div>
          <div className="quick-fact">
            <span className="quick-fact-label">ساعات پاسخ‌گویی</span>
            <strong>{site.hours}</strong>
          </div>
          <div className="quick-fact">
            <span className="quick-fact-label">حوزه فعالیت</span>
            <strong>تأسیسات مکانیکی ساختمان</strong>
            <span>سیستم‌های سرمایشی و گرمایشی</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">حوزه فعالیت</p>
          <h2>تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی</h2>
          <p>برای بررسی نیاز خود و امکان ارائه خدمت با دما گستر تماس بگیرید. فهرست تفصیلی خدمات پس از تأیید نهایی منتشر خواهد شد.</p>
        </div>
        <div className="content-panel">
          <h2>بررسی و هماهنگی خدمت</h2>
          <p>نوع خدمت و امکان ارائه آن پس از بررسی نیاز و هماهنگی مشخص می‌شود.</p>
          <a className="button button-primary" href={site.phoneHref}>تماس مستقیم با دما گستر</a>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">شروع ارتباط</p>
            <h2>برای بررسی نیاز خود و هماهنگی خدمات، مستقیماً با دما گستر تماس بگیرید.</h2>
          </div>
          <a className="button button-light" href={site.phoneHref}>تماس تلفنی با دما گستر</a>
        </div>
      </section>
    </>
  );
}

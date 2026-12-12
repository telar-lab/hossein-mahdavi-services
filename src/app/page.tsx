import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <Image
            className="hero-image"
            src="/brand/dama-gostar-banner.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="container hero-content">
          <p className="eyebrow">خدمات تخصصی تأسیسات ساختمان</p>
          <h1>آسایش پایدار، با رسیدگی اصولی به سیستم‌های سرمایش و گرمایش</h1>
          <p className="hero-description">{site.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
            <Link className="button button-secondary" href="/services">مشاهده خدمات</Link>
          </div>
          <p className="hero-note">پاسخ‌گویی در روزهای کاری، از ساعت ۰۸:۰۰ تا ۲۰:۰۰</p>
        </div>
        <span className="hero-scroll-cue" aria-hidden="true">دما گستر</span>
      </section>

      <section className="quick-facts" aria-label="اطلاعات تماس و فعالیت">
        <div className="container quick-facts-grid">
          <div className="quick-fact">
            <span className="quick-fact-label">تماس مستقیم</span>
            <a href={site.phoneHref} dir="ltr">{site.phone}</a>
          </div>
          <div className="quick-fact">
            <span className="quick-fact-label">ساعات پاسخ‌گویی</span>
            <strong>۰۸:۰۰ تا ۲۰:۰۰</strong>
            <span>روزهای کاری به‌جز تعطیلات</span>
          </div>
          <div className="quick-fact">
            <span className="quick-fact-label">حوزه فعالیت</span>
            <strong>سرمایش، گرمایش و تأسیسات</strong>
            <span>بررسی نوع خدمت بر اساس درخواست</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">حوزه‌های خدمات</p>
            <h2>خدمات دما گستر</h2>
            <p>حوزه‌های اصلی فعالیت را مرور کنید و برای بررسی نیاز خود تماس بگیرید.</p>
          </div>
          <Link className="text-link" href="/services">مشاهده همه خدمات <span aria-hidden="true">←</span></Link>
        </div>
        <div className="card-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.slug}>
              <span className="card-index">۰{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <Link href={`/services/${service.slug}`}>جزئیات خدمات <span aria-hidden="true">←</span></Link>
            </article>
          ))}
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

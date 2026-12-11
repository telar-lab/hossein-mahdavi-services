import Link from "next/link";
import { site } from "@/lib/site";

const serviceGroups = [
  { title: "سیستم‌های سرمایشی", description: "نصب، راه‌اندازی، سرویس و عیب‌یابی تجهیزات سرمایشی." },
  { title: "سیستم‌های گرمایشی", description: "خدمات تخصصی تجهیزات گرمایشی و پکیج." },
  { title: "تأسیسات مکانیکی", description: "خدمات مرتبط با تأسیسات مکانیکی ساختمان." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow">خدمات تخصصی تأسیسات ساختمان</p>
          <h1>آسایش پایدار، با رسیدگی اصولی به سیستم‌های سرمایش و گرمایش</h1>
          <p className="hero-description">{site.description}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/request-service">ثبت درخواست خدمات</Link>
            <Link className="button button-secondary" href="/services">مشاهده خدمات</Link>
          </div>
          <p className="hero-note">پاسخ‌گویی در روزهای کاری، از ساعت ۰۸:۰۰ تا ۲۰:۰۰</p>
        </div>
        <div className="hero-orbit" aria-hidden="true"><span>°C</span></div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">حوزه‌های خدمات</p>
          <h2>خدمات دما گستر</h2>
          <p>برای آشنایی با خدمات و ثبت درخواست، مسیر مناسب را انتخاب کنید.</p>
        </div>
        <div className="card-grid">
          {serviceGroups.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span className="card-index">۰{index + ۱}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href="/services">جزئیات خدمات <span aria-hidden="true">←</span></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-inner">
          <div><p className="eyebrow">شروع ارتباط</p><h2>برای دریافت خدمات، درخواست خود را ثبت کنید.</h2></div>
          <Link className="button button-light" href="/request-service">ثبت درخواست خدمات</Link>
        </div>
      </section>
    </>
  );
}

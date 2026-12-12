import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const activityAreas = [
  { number: "01", title: "تأسیسات مکانیکی ساختمان", description: "حوزه‌ای که فعالیت دما گستر در آن تعریف شده است؛ جزئیات هر درخواست متناسب با نیاز بررسی می‌شود." },
  { number: "02", title: "سیستم‌های سرمایشی", description: "برای بررسی نیازهای مرتبط با سرمایش ساختمان و امکان ارائه خدمت، با مجموعه در ارتباط باشید." },
  { number: "03", title: "سیستم‌های گرمایشی", description: "موضوعات مرتبط با گرمایش نیز در چارچوب حوزه فعالیت مجموعه بررسی و هماهنگ می‌شوند." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">دما گستر · تأسیسات مکانیکی ساختمان</p>
            <h1>آسایش ساختمان، با نگاه دقیق به تأسیسات</h1>
            <p className="hero-description">{site.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={site.phoneHref}>گفت‌وگو با دما گستر</a>
              <Link className="button button-secondary" href="/services">آشنایی با حوزه فعالیت</Link>
            </div>
            <div className="hero-meta" aria-label="اطلاعات تماس">
              <div className="hero-meta-item">
                <span className="hero-meta-label">تماس مستقیم</span>
                <a className="hero-meta-value" href={site.phoneHref} dir="ltr">{site.phone}</a>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">ساعات پاسخ‌گویی</span>
                <span className="hero-meta-value">{site.hours}</span>
              </div>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <span className="hero-visual-ring" />
            <div className="hero-emblem">
              <Image className="hero-emblem-image" src="/brand/dama-gostar-emblem.jpeg" alt="" fill priority sizes="(max-width: 640px) 138px, 250px" />
            </div>
            <span className="hero-visual-caption">مهندسی دمای مطلوب، آسایش پایدار</span>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="section container" aria-labelledby="activity-heading">
        <div className="section-heading">
          <p className="eyebrow">حوزه‌های فعالیت</p>
          <h2 id="activity-heading">تمرکز بر نیازهای سرمایش، گرمایش و تأسیسات ساختمان</h2>
          <p>برای حفظ دقت اطلاعات، در این مرحله فقط حوزه‌های کلی فعالیت معرفی می‌شوند. فهرست خدمات جزئی پس از تأیید نهایی منتشر خواهد شد.</p>
        </div>
        <div className="activity-grid">
          {activityAreas.map((area) => (
            <article className="activity-card" key={area.number}>
              <span className="activity-number">{area.number}</span>
              <span className="activity-mark" aria-hidden="true" />
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="contact-feature">
            <div>
              <p className="eyebrow">شروع ارتباط</p>
              <h2>برای شرح نیاز و بررسی امکان ارائه خدمت، مستقیم با دما گستر در ارتباط باشید.</h2>
              <p>اطلاعات دقیق هر خدمت پس از بررسی نیاز و هماهنگی در اختیار شما قرار می‌گیرد.</p>
            </div>
            <div className="contact-feature-actions">
              <a className="contact-feature-phone" href={site.phoneHref} dir="ltr">{site.phone}</a>
              <a className="button button-light" href={site.phoneHref}>تماس تلفنی</a>
              <Link className="text-link" href="/contact">اطلاعات تماس</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

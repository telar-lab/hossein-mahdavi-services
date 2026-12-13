import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const activityAreas = [
  { number: "01", title: "تأسیسات مکانیکی ساختمان", description: "چارچوب اصلی فعالیت مجموعه؛ موضوع درخواست پس از گفت‌وگو و بررسی نیاز مشخص می‌شود." },
  { number: "02", title: "سیستم‌های سرمایشی", description: "نیازهای مرتبط با سرمایش ساختمان در این حوزه بررسی و درباره امکان ارائه خدمت هماهنگی می‌شود." },
  { number: "03", title: "سیستم‌های گرمایشی", description: "موضوعات مرتبط با گرمایش ساختمان نیز در چارچوب فعالیت مجموعه قرار می‌گیرد." },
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
              <Link className="button button-secondary" href="/services">حوزه‌های فعالیت</Link>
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
            <span className="hero-visual-caption">تأسیسات مکانیکی ساختمان</span>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="section container home-activity" aria-labelledby="activity-heading">
        <div className="home-activity-intro">
          <p className="eyebrow">حوزه‌های فعالیت</p>
          <h2 id="activity-heading">از شناخت نیاز ساختمان تا انتخاب مسیر درست</h2>
          <p>فعالیت دما گستر در سه محور کلی معرفی می‌شود. شرح خدمات جزئی پس از نهایی‌شدن اطلاعات و تأیید مجموعه منتشر خواهد شد.</p>
          <Link className="text-link" href="/services">مرور حوزه‌های فعالیت</Link>
        </div>
        <div className="activity-editorial-list">
          {activityAreas.map((area) => (
            <article className="activity-editorial-row" key={area.number}>
              <span className="activity-editorial-number">{area.number}</span>
              <div className="activity-editorial-copy">
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <span className="activity-editorial-mark" aria-hidden="true">↙</span>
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

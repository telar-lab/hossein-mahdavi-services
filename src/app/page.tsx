import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const activityAreas = [
  { number: "01", tone: "blue", title: "تأسیسات مکانیکی ساختمان", description: "چارچوب اصلی فعالیت مجموعه؛ موضوع درخواست پس از گفت‌وگو و بررسی نیاز مشخص می‌شود." },
  { number: "02", tone: "blue", title: "سیستم‌های سرمایشی", description: "نیازهای مرتبط با سرمایش ساختمان در این حوزه بررسی و درباره امکان ارائه خدمت هماهنگی می‌شود." },
  { number: "03", tone: "orange", title: "سیستم‌های گرمایشی", description: "موضوعات مرتبط با گرمایش ساختمان نیز در چارچوب فعالیت مجموعه قرار می‌گیرد." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero-v2" aria-labelledby="home-hero-title">
        <div className="container hero-v2-grid">
          <div className="hero-v2-copy">
            <p className="hero-v2-kicker">
              <span className="hero-v2-kicker-index">DG / 01</span>
              <span>دما گستر · تأسیسات مکانیکی ساختمان</span>
            </p>
            <h1 id="home-hero-title">آسایش پایدار، از دلِ نگاه مهندسی به ساختمان</h1>
            <p className="hero-v2-description">{site.description}</p>
            <div className="hero-v2-actions">
              <a className="button button-primary" href={site.phoneHref}>گفت‌وگو با دما گستر</a>
              <Link className="hero-v2-secondary" href="/services">شناخت حوزه‌های فعالیت <span aria-hidden="true">←</span></Link>
            </div>
            <div className="hero-v2-domain-line" aria-label="حوزه‌های اصلی">
              <span>تأسیسات مکانیکی</span>
              <span>سرمایش</span>
              <span>گرمایش</span>
            </div>
          </div>

          <div className="hero-v2-stage" aria-hidden="true">
            <div className="hero-v2-stage-meta">
              <span>BUILDING SYSTEMS</span>
              <span>01 — 03</span>
            </div>
            <div className="hero-v2-stage-frame">
              <div className="hero-v2-emblem-plate">
                <Image
                  className="hero-v2-emblem"
                  src="/brand/dama-gostar-emblem.jpeg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 76vw, (max-width: 900px) 68vw, 38vw"
                />
              </div>
              <span className="hero-v2-stage-axis" />
              <span className="hero-v2-stage-vertical">PRECISION · COMFORT · SYSTEMS</span>
              <span className="hero-v2-stage-code">DG—01</span>
            </div>
            <div className="hero-v2-temperature">
              <span className="hero-v2-temperature-blue"><i /> سرمایش</span>
              <span className="hero-v2-temperature-orange"><i /> گرمایش</span>
            </div>
          </div>
        </div>
        <div className="container hero-v2-baseline">
          <span>مهندسی دمای مطلوب، آسایش پایدار</span>
          <span>ساری · ایران</span>
        </div>
      </section>

      <section className="section container home-activity" aria-labelledby="activity-heading">
        <div className="home-activity-intro">
          <p className="eyebrow">حوزه‌های فعالیت <span className="home-section-index">/ 02</span></p>
          <h2 id="activity-heading">سه محور، یک نگاه یکپارچه به آسایش ساختمان</h2>
          <p>فعالیت دما گستر در سه محور کلی معرفی می‌شود. شرح خدمات جزئی پس از نهایی‌شدن اطلاعات و تأیید مجموعه منتشر خواهد شد.</p>
          <Link className="text-link" href="/services">مرور حوزه‌های فعالیت</Link>
        </div>
        <div className="activity-editorial-list">
          {activityAreas.map((area) => (
            <article className={`activity-editorial-row activity-editorial-row-${area.tone}`} key={area.number}>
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

      <section className="section section-muted home-contact-section">
        <div className="container">
          <div className="contact-feature home-contact-feature">
            <div>
              <p className="eyebrow">شروع ارتباط <span className="home-section-index">/ 03</span></p>
              <h2>هر ساختمان، نیاز مشخصی دارد. گفت‌وگو را از همان نیاز آغاز کنیم.</h2>
              <p>برای شرح موضوع و بررسی امکان ارائه خدمت، از مسیر ارتباطی تأییدشده استفاده کنید.</p>
            </div>
            <div className="contact-feature-actions">
              <Link className="button button-light" href="/contact">راه‌های ارتباطی</Link>
              <span className="home-contact-note">دما گستر · تأسیسات مکانیکی ساختمان</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

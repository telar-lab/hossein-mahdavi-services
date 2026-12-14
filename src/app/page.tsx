import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { ScrollReveal } from "@/components/scroll-reveal";

const needs = [
  { number: "01", title: "کولر گازی و سرمایش", text: "نصب، سرویس یا بررسی عملکرد سیستم سرمایش ساختمان.", href: "/services#cooling", tone: "cool" },
  { number: "02", title: "پکیج و گرمایش", text: "رسیدگی به تجهیزات و نیازهای گرمایشی ساختمان.", href: "/services#heating", tone: "warm" },
  { number: "03", title: "لوله‌کشی و تأسیسات", text: "موضوعات مرتبط با لوله‌کشی و تأسیسات داخلی ساختمان.", href: "/services#building-installations", tone: "systems" },
  { number: "04", title: "سرویس و تعمیرات", text: "بررسی مشکل دستگاه و هماهنگی برای سرویس یا تعمیر.", href: "/services#maintenance-repair", tone: "service" },
];

const steps = [
  { number: "01", title: "نیازتان را توضیح دهید", text: "نوع دستگاه، شرایط ساختمان و مسئله‌ای را که با آن روبه‌رو هستید بیان کنید." },
  { number: "02", title: "اطلاعات اولیه بررسی می‌شود", text: "برای شناخت بهتر موضوع، جزئیات لازم درباره دستگاه یا محل مشخص می‌شود." },
  { number: "03", title: "درباره ادامه کار هماهنگ می‌کنیم", text: "در صورت قرارگرفتن درخواست در محدوده خدمات، گام بعدی با شما هماهنگ خواهد شد." },
];

export default function HomePage() {
  return (
    <>
      <section className="dg-cover" aria-labelledby="home-hero-title">
        <div className="dg-cover-glow" aria-hidden="true" />
        <div className="container dg-cover-grid">
          <div className="dg-cover-copy">
            <p className="dg-kicker"><span /> خدمات تأسیسات ساختمانی</p>
            <h1 id="home-hero-title">آسایش خانه، از عملکرد درست سیستم‌های آن آغاز می‌شود.</h1>
            <p className="dg-cover-description">{site.description}</p>
            <div className="dg-cover-actions">
              <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر <span aria-hidden="true">←</span></a>
              <a className="dg-text-link" href="#choose-need">پیدا کردن خدمت موردنیاز</a>
            </div>
            <div className="dg-cover-proof">
              <span>سرمایش و تهویه</span><i />
              <span>گرمایش و پکیج</span><i />
              <span>تأسیسات ساختمان</span>
            </div>
          </div>
          <div className="dg-cover-art">
            <div className="dg-art-orbit dg-art-orbit-one" aria-hidden="true" />
            <div className="dg-art-orbit dg-art-orbit-two" aria-hidden="true" />
            <div className="dg-art-image">
              <Image src="/images/dg-home-systems.svg" alt="تصویر مفهومی از یک ساختمان مسکونی و تجهیزات سرمایش و گرمایش آن" fill priority sizes="(max-width: 760px) 92vw, 44vw" />
            </div>
            <span className="dg-art-index">BUILDING COMFORT / 01</span>
          </div>
        </div>
        <div className="dg-cover-bottom"><span>راهکارهای سرمایش و گرمایش ساختمان</span><span>۰۸:۰۰ — ۲۰:۰۰</span></div>
      </section>

      <ScrollReveal>
        <section className="dg-need-section" id="choose-need" aria-labelledby="need-title">
          <div className="container">
            <div className="dg-section-heading">
              <div><p className="eyebrow">از نیاز شما شروع می‌کنیم <span>/ 01</span></p><h2 id="need-title">برای چه موضوعی دنبال راهکار هستید؟</h2></div>
              <p>مسیر مناسب را انتخاب کنید تا اطلاعات مرتبط با همان نیاز را ببینید. اگر مطمئن نیستید، می‌توانید مستقیم تماس بگیرید.</p>
            </div>
            <div className="dg-need-grid">
              {needs.map((item) => (
                <Link className={`dg-need-card dg-need-${item.tone}`} href={item.href} key={item.number}>
                  <span className="dg-need-number">{item.number}</span>
                  <span className="dg-need-icon" aria-hidden="true">{item.tone === "cool" ? "❄" : item.tone === "warm" ? "◉" : item.tone === "systems" ? "⌁" : "↻"}</span>
                  <strong>{item.title}</strong>
                  <span className="dg-need-description">{item.text}</span>
                  <span className="dg-need-arrow" aria-hidden="true">←</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-feature dg-feature-cooling" aria-labelledby="cooling-title">
          <div className="dg-feature-visual dg-visual-cooling">
            <Image src="/images/dg-cooling-home.svg" alt="تصویر مفهومی از کولر گازی دیواری در فضای مسکونی" fill sizes="(max-width: 700px) 100vw, 54vw" />
          </div>
          <div className="dg-feature-copy">
            <p className="dg-feature-index">01 / COOLING</p>
            <p className="eyebrow">سرمایش ساختمان</p>
            <h2 id="cooling-title">هوای مطبوع، با شناخت درست از فضا شروع می‌شود.</h2>
            <p>برای نصب یا رسیدگی به کولر گازی، فقط نام دستگاه مهم نیست. نوع فضا، شرایط نصب و وضعیت عملکرد تجهیزات هم در شناخت نیاز نقش دارند.</p>
            <ul><li>نصب و راه‌اندازی کولر گازی</li><li>سرویس و بررسی عملکرد دستگاه</li><li>عیب‌یابی و تعمیرات مرتبط</li></ul>
            <Link className="button button-primary" href="/services#cooling">اطلاعات خدمات سرمایش <span aria-hidden="true">←</span></Link>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-feature dg-feature-heating" aria-labelledby="heating-title">
          <div className="dg-feature-visual dg-visual-heating">
            <Image src="/images/dg-heating-home.svg" alt="تصویر مفهومی از پکیج گرمایشی و لوله‌کشی مرتبط در ساختمان" fill sizes="(max-width: 700px) 100vw, 54vw" />
          </div>
          <div className="dg-feature-copy">
            <p className="dg-feature-index">02 / HEATING</p>
            <p className="eyebrow">گرمایش ساختمان</p>
            <h2 id="heating-title">گرمایش مناسب، باید با شرایط ساختمان هماهنگ باشد.</h2>
            <p>پکیج و تجهیزات گرمایشی برای عملکرد مناسب به نصب اصولی، نگهداری و رسیدگی متناسب با وضعیت دستگاه نیاز دارند.</p>
            <ul><li>نصب و راه‌اندازی پکیج</li><li>سرویس و نگهداری تجهیزات</li><li>بررسی ایرادها و تعمیرات مرتبط</li></ul>
            <Link className="button button-primary" href="/services#heating">اطلاعات خدمات گرمایش <span aria-hidden="true">←</span></Link>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-building-section" aria-labelledby="building-title">
          <div className="container dg-building-grid">
            <div className="dg-building-visual">
              <Image src="/images/dg-plumbing-building.svg" alt="تصویر مفهومی از مسیرهای لوله‌کشی و تأسیسات داخل ساختمان" fill sizes="(max-width: 700px) 100vw, 50vw" />
              <div className="dg-building-label">لوله‌کشی و تأسیسات ساختمان</div>
            </div>
            <div className="dg-building-copy">
              <p className="eyebrow">تأسیسات و لوله‌کشی ساختمان <span>/ 03</span></p>
              <h2 id="building-title">جزئیات فنی ساختمان، در آسایش روزمره آن نقش دارند.</h2>
              <p>لوله‌کشی و تأسیسات ساختمانی باید با شرایط بنا و نیاز استفاده‌کنندگان هماهنگ باشند. شرح دقیق موضوع کمک می‌کند دامنه کار و امکان ارائه خدمت مشخص شود.</p>
              <Link className="dg-text-link" href="/services#building-installations">آشنایی با خدمات تأسیسات <span aria-hidden="true">←</span></Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-process-section" aria-labelledby="process-title">
          <div className="container">
            <div className="dg-section-heading">
              <div><p className="eyebrow">مسیر شروع همکاری <span>/ 04</span></p><h2 id="process-title">شروع کار، با یک گفت‌وگوی روشن</h2></div>
              <p>سه گام ساده برای اینکه موضوع شما بهتر شناخته شود و درباره ادامه کار تصمیم بگیریم.</p>
            </div>
            <div className="dg-process-grid">
              {steps.map((step) => <article className="dg-process-step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-prepare-section">
          <div className="container dg-prepare-grid">
            <div><p className="eyebrow">پیش از تماس <span>/ 05</span></p><h2>این چند نکته، شروع گفت‌وگو را ساده‌تر می‌کند.</h2><p>برای اینکه موضوع سریع‌تر روشن شود، اگر امکان دارد این اطلاعات را آماده داشته باشید.</p></div>
            <ul><li>شهر و محدوده ساختمان</li><li>نوع دستگاه یا سیستم موجود</li><li>شرح کوتاه مشکل یا نیاز</li><li>زمان مناسب برای تماس</li></ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-symptom-section" aria-labelledby="symptom-title">
          <div className="container dg-symptom-grid">
            <div className="dg-symptom-copy">
              <p className="eyebrow">سرویس و بررسی تجهیزات <span>/ 06</span></p>
              <h2 id="symptom-title">گاهی یک نشانه کوچک، شروع یک بررسی دقیق‌تر است.</h2>
              <p>اگر عملکرد دستگاه مثل قبل نیست، شرح چیزی که مشاهده می‌کنید می‌تواند گفت‌وگوی اولیه را روشن‌تر کند. از روی یک نشانه به‌تنهایی نمی‌توان علت خرابی را مشخص کرد؛ بررسی دستگاه و شرایط آن اهمیت دارد.</p>
              <a className="button button-primary" href={site.phoneHref}>برای بررسی موضوع تماس بگیرید <span aria-hidden="true">←</span></a>
            </div>
            <div className="dg-symptom-list" aria-label="نمونه نشانه‌هایی که می‌توانید هنگام تماس توضیح دهید">
              <div><span>01</span><strong>کاهش سرمایش یا گرمایش</strong><small>از چه زمانی و در چه شرایطی متوجه آن شده‌اید؟</small></div>
              <div><span>02</span><strong>صدای متفاوت دستگاه</strong><small>صدا هنگام روشن‌شدن است یا در زمان کارکرد؟</small></div>
              <div><span>03</span><strong>روشن نشدن یا توقف عملکرد</strong><small>دستگاه چه واکنشی نشان می‌دهد؟</small></div>
              <div><span>04</span><strong>مشاهده رطوبت یا نشتی</strong><small>محل مشاهده‌شده را تا حد امکان دقیق توصیف کنید.</small></div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="dg-contact-close" aria-labelledby="contact-close-title">
          <div className="container dg-contact-close-inner">
            <div><p className="eyebrow">ارتباط مستقیم <span>/ 07</span></p><h2 id="contact-close-title">برای نیاز سرمایش، گرمایش یا تأسیسات ساختمان، با ما صحبت کنید.</h2><p>موضوعتان را مطرح کنید تا درباره امکان ارائه خدمت و گام بعدی هماهنگ کنیم.</p></div>
            <div className="dg-contact-close-action"><a className="button button-light" href={site.phoneHref}>تماس با دما گستر <span aria-hidden="true">←</span></a><strong dir="ltr">{site.phone}</strong><small>{site.hours}</small></div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}

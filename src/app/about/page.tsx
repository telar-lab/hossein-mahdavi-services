import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl } from "@/lib/site-origin";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "درباره دما گستر",
  alternates: getCanonicalUrl("/about") ? { canonical: getCanonicalUrl("/about") } : undefined,
  robots: { index: false, follow: true },
};

const principles = [
  { n: "01", title: "شناخت دقیق نیاز", text: "گفت‌وگو از مسئله واقعی ساختمان آغاز می‌شود؛ نه از یک پیشنهاد از پیش‌ساخته." },
  { n: "02", title: "شفافیت در اطلاعات", text: "شرح خدمات و محدوده همکاری باید روشن، قابل بررسی و متناسب با درخواست باشد." },
  { n: "03", title: "نگاه یکپارچه", text: "سرمایش، گرمایش و تأسیسات مکانیکی در ارتباط با یکدیگر دیده می‌شوند." },
];

export default function AboutPage() {
  return (
    <main className="container page-wrap about-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]} />
      <header className="about-cover-v2">
        <p className="eyebrow">DAMA GOSTAR <span>/ 03 — ABOUT</span></p>
        <h1>آسایش ساختمان، فقط یک دستگاه نیست؛ یک سیستم است.</h1>
        <div className="about-cover-aside">
          <span className="about-aside-rule" />
          <p>دما گستر در حوزه تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی فعالیت می‌کند.</p>
        </div>
      </header>

      <section className="about-story-v2">
        <div className="about-story-index"><span>THE APPROACH</span><strong>01—03</strong></div>
        <div className="about-story-copy">
          <p className="eyebrow">رویکرد مجموعه</p>
          <h2>ابتدا مسئله را بشناسیم؛ سپس درباره راه‌حل صحبت کنیم.</h2>
          <p>این معرفی بر اطلاعات تأییدشده فعلی تکیه دارد. سوابق اجرایی، تاریخچه، اعضای تیم، مجوزها و جزئیات پروژه‌ها تا زمان دریافت و تأیید مستندات به این صفحه اضافه نمی‌شوند.</p>
        </div>
      </section>

      <section className="about-principles-v2" aria-label="اصول ارتباط و بررسی درخواست">
        {principles.map((item) => (
          <article key={item.n}>
            <span>{item.n}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="about-confirmation-v2">
        <div>
          <p className="eyebrow">اطلاعات رسمی مجموعه</p>
          <h2>این صفحه با دریافت اطلاعات تأییدشده کامل‌تر می‌شود.</h2>
        </div>
        <p>برای انتشار روایت دقیق‌تر از دما گستر، اطلاعات رسمی درباره شکل فعالیت، دامنه خدمات و سابقه مجموعه باید توسط مالک کسب‌وکار تأیید شود.</p>
        <Link className="button button-primary" href="/contact">ارتباط با مجموعه</Link>
      </section>
    </main>
  );
}

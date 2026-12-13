import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "درباره دما گستر",
  description: "آشنایی با دما گستر و خدمات آن در زمینه تأسیسات ساختمانی، کولر گازی، پکیج و سیستم‌های سرمایشی و گرمایشی.",
  alternates: getCanonicalUrl("/about") ? { canonical: getCanonicalUrl("/about") } : undefined,
  robots: { index: false, follow: true },
};

const principles = [
  { n: "01", title: "دقت در اجرا", text: "توجه به شرایط ساختمان و وضعیت تجهیزات، بخشی از انجام درست هر کار فنی است." },
  { n: "02", title: "راهکار متناسب", text: "نوع دستگاه، نیاز استفاده‌کننده و شرایط محل باید در انتخاب مسیر کار در نظر گرفته شوند." },
  { n: "03", title: "رضایت مشتری", text: "ارتباط روشن و توجه به نیاز واقعی مشتری، از اصول مهم فعالیت دما گستر است." },
];

export default function AboutPage() {
  return (
    <div className="container page-wrap about-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره دما گستر" }]} />
      <header className="about-cover-v2">
        <p className="eyebrow">دما گستر <span>/ درباره ما</span></p>
        <h1>مهندسی دمای مطلوب، آسایش پایدار.</h1>
        <div className="about-cover-aside">
          <span className="about-aside-rule" />
          <p>خدمات تأسیسات ساختمانی و سیستم‌های سرمایشی و گرمایشی؛ با توجه به نیاز و شرایط هر ساختمان.</p>
        </div>
      </header>

      <section className="about-story-v2">
        <div className="about-story-index"><span>درباره فعالیت ما</span><strong>01—03</strong></div>
        <div className="about-story-copy">
          <p className="eyebrow">حوزه فعالیت</p>
          <h2>رسیدگی به سیستم‌هایی که آسایش ساختمان به آن‌ها وابسته است.</h2>
          <p>دما گستر با تمرکز بر تأسیسات ساختمانی و سیستم‌های تهویه مطبوع فعالیت می‌کند. حوزه کار شامل نصب و راه‌اندازی تجهیزات سرمایشی و گرمایشی، سرویس و نگهداری، عیب‌یابی و تعمیر کولرهای گازی، پکیج‌های گرمایشی و تجهیزات مرتبط است.</p>
          <p>لوله‌کشی و تأسیسات مکانیکی ساختمان نیز از موضوعات مرتبط با فعالیت دما گستر است. در هر درخواست، شناخت وضعیت ساختمان و دستگاه، دقت در اجرا و انتخاب راهکار متناسب با نیاز اهمیت دارد.</p>
          <p>نگاه دما گستر فراتر از انجام یک کار فنی است؛ هدف، کمک به ایجاد آسایش و ارائه راهکارهای اصولی و ماندگار برای ساختمان است.</p>
        </div>
      </section>

      <section className="about-principles-v2" aria-label="اصول فعالیت دما گستر">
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
          <p className="eyebrow">ارتباط با دما گستر</p>
          <h2>برای بررسی نیاز ساختمان، گفت‌وگو را آغاز کنید.</h2>
        </div>
        <p>نوع دستگاه یا سیستم، شرایط ساختمان و مسئله‌ای را که با آن روبه‌رو هستید توضیح دهید تا درباره امکان ارائه خدمت هماهنگ کنیم.</p>
        <Link className="button button-primary" href="/contact">تماس با دما گستر</Link>
      </section>
    </div>
  );
}

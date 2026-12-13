import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "حوزه فعالیت",
  alternates: getCanonicalUrl("/services") ? { canonical: getCanonicalUrl("/services") } : undefined,
  robots: { index: false, follow: true },
};

const areas = [
  { number: "01", code: "BUILDING SYSTEMS", tone: "blue", title: "تأسیسات مکانیکی ساختمان", note: "چارچوب اصلی فعالیت اعلام‌شده مجموعه؛ جزئیات هر درخواست بر اساس شرایط پروژه بررسی می‌شود." },
  { number: "02", code: "COOLING", tone: "blue", title: "سیستم‌های سرمایشی", note: "موضوعات مرتبط با سرمایش ساختمان در این حوزه مطرح و برای بررسی اولیه هماهنگ می‌شود." },
  { number: "03", code: "HEATING", tone: "orange", title: "سیستم‌های گرمایشی", note: "نیازهای مرتبط با گرمایش ساختمان نیز در چارچوب فعالیت مجموعه قرار می‌گیرد." },
];

export default function ServicesPage() {
  return (
    <main className="container page-wrap services-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "حوزه فعالیت" }]} />
      <header className="services-cover">
        <div className="services-cover-copy">
          <p className="eyebrow">DAMA GOSTAR <span>/ 02 — EXPERTISE</span></p>
          <h1>سیستم‌های ساختمان، با نگاهی یکپارچه به آسایش</h1>
          <p>حوزه فعالیت دما گستر بر تأسیسات مکانیکی ساختمان و دو قلمرو اصلی سرمایش و گرمایش متمرکز است. شرح دقیق خدمات پس از بررسی نیاز و هماهنگی مشخص می‌شود.</p>
        </div>
        <div className="services-cover-index" aria-hidden="true">
          <span>DG</span><strong>03</strong><small>AREAS OF ACTIVITY</small>
        </div>
      </header>

      <section className="services-catalogue-v2" aria-label="محورهای فعالیت مجموعه">
        {areas.map((area) => (
          <article className={`services-v2-row services-v2-row-${area.tone}`} key={area.number}>
            <span className="services-v2-number">{area.number}</span>
            <div className="services-v2-main">
              <p>{area.code}</p>
              <h2>{area.title}</h2>
            </div>
            <p className="services-v2-note">{area.note}</p>
            <span className="services-v2-axis" aria-hidden="true" />
          </article>
        ))}
      </section>

      <section className="services-process-note">
        <div>
          <p className="eyebrow">شفافیت در معرفی خدمات</p>
          <h2>هر درخواست، ابتدا نیازسنجی می‌شود.</h2>
        </div>
        <p>فهرست جزئی خدمات، محدوده پوشش، شرایط اجرا و تعهدات هنوز نیازمند تأیید نهایی مجموعه است. برای جلوگیری از ارائه اطلاعات نادرست، جزئیات تأییدنشده در این صفحه درج نشده‌اند.</p>
      </section>
      <div className="services-page-cta">
        <span>برای مطرح‌کردن موضوع پروژه</span>
        <Link className="button button-primary" href="/contact">راه‌های ارتباطی</Link>
      </div>
    </main>
  );
}

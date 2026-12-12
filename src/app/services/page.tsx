import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "حوزه فعالیت",
  alternates: getCanonicalUrl("/services") ? { canonical: getCanonicalUrl("/services") } : undefined,
  robots: { index: false, follow: true },
};

const areas = [
  { number: "01", title: "تأسیسات مکانیکی ساختمان", note: "چارچوب اصلی فعالیت اعلام‌شده مجموعه" },
  { number: "02", title: "سیستم‌های سرمایشی", note: "بررسی نیاز و امکان ارائه خدمت با هماهنگی" },
  { number: "03", title: "سیستم‌های گرمایشی", note: "بررسی نیاز و امکان ارائه خدمت با هماهنگی" },
];

export default function ServicesPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "حوزه فعالیت" }]} />
      <PageIntro
        eyebrow="دما گستر"
        title="حوزه فعالیت"
        description="دما گستر در زمینه تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی فعالیت می‌کند. جزئیات خدمات قابل ارائه پس از بررسی نیاز و هماهنگی مشخص می‌شود."
      />
      <section className="services-editorial" aria-label="محورهای فعالیت مجموعه">
        {areas.map((area) => (
          <article className="services-editorial-row" key={area.number}>
            <span className="services-editorial-number">{area.number}</span>
            <h2>{area.title}</h2>
            <p>{area.note}</p>
          </article>
        ))}
      </section>
      <section className="notice-panel services-notice" aria-labelledby="services-pending-title">
        <span className="notice-label">اطلاعات در حال تکمیل</span>
        <h2 id="services-pending-title">فهرست تفصیلی خدمات هنوز منتشر نشده است</h2>
        <p>برای جلوگیری از نمایش اطلاعات تأییدنشده، شرح خدمات و صفحات جزئی تا نهایی‌شدن فهرست و تأیید مالک کسب‌وکار منتشر نمی‌شوند.</p>
        <a className="button button-primary" href={site.phoneHref}>تماس برای بررسی نیاز</a>
      </section>
    </div>
  );
}

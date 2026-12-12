import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "درباره ما" };

export default function AboutPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]} />
      <PageIntro eyebrow="دما گستر" title="درباره ما" description={site.description} />
      <section className="content-panel">
        <h2>حوزه فعالیت</h2>
        <p>فعالیت دما گستر در زمینه تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی است؛ از جمله نصب و راه‌اندازی، سرویس و نگهداری، عیب‌یابی و تعمیر تخصصی کولر گازی، پکیج و تجهیزات مرتبط.</p>
        <h2>محدوده ارائه خدمات</h2>
        <p>{site.serviceAreas.join("، ")}</p>
      </section>
    </div>
  );
}

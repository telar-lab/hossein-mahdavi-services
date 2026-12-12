import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = { title: "درباره ما", alternates: getCanonicalUrl("/about") ? { canonical: getCanonicalUrl("/about") } : undefined, robots: { index: false, follow: true } };

export default function AboutPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]} />
      <PageIntro eyebrow="دما گستر" title="درباره ما" description={site.description} />
      <section className="content-panel">
        <h2>حوزه فعالیت</h2>
        <p>فعالیت دما گستر در زمینه تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی است؛ از جمله نصب و راه‌اندازی، سرویس و نگهداری، عیب‌یابی و تعمیر تخصصی کولر گازی، پکیج و تجهیزات مرتبط.</p>
      </section>
    </div>
  );
}

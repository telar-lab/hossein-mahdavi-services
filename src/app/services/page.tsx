import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { getCanonicalUrl } from "@/lib/site-origin";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "خدمات",
  alternates: getCanonicalUrl("/services") ? { canonical: getCanonicalUrl("/services") } : undefined,
  robots: { index: false, follow: true },
};

export default function ServicesPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات" }]} />
      <PageIntro
        eyebrow="دما گستر"
        title="اطلاعات خدمات"
        description="حوزه فعالیت دما گستر تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی است."
      />
      <section className="empty-state" aria-labelledby="services-pending-title">
        <span aria-hidden="true">⌁</span>
        <h2 id="services-pending-title">فهرست خدمات در حال تکمیل است</h2>
        <p>فهرست نهایی خدمات و توضیحات آن‌ها هنوز برای انتشار عمومی تأیید نشده است.</p>
        <p>برای بررسی نیاز خود و امکان ارائه خدمت، مستقیماً تماس بگیرید.</p>
        <div className="empty-state-actions">
          <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "مقالات", robots: { index: false, follow: true }, alternates: { canonical: "/blog" } };

export default function BlogPage() {
  return (
    <>
      <div className="container page-wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "مقالات" }]} />
        <PageIntro
          eyebrow="دانش و راهنما"
          title="مقالات"
          description="مطالب آموزشی و راهنماهای مرتبط با نگهداری و استفاده از تجهیزات سرمایشی و گرمایشی در این بخش منتشر خواهند شد."
        />
        <div className="empty-state">
          <span aria-hidden="true">▤</span>
          <h2>مقاله‌ای منتشر نشده است</h2>
          <p>مطالب پس از آماده‌سازی و بررسی محتوایی در این بخش قرار می‌گیرند.</p>
          <div className="empty-state-actions">
            <Link className="button button-primary" href="/services">مشاهده خدمات</Link>
            <Link className="button button-secondary" href="/request-service">ثبت درخواست</Link>
          </div>
        </div>
      </div>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">راهنمایی تخصصی</p>
            <h2>برای بررسی نیاز خود درباره خدمات سرمایش و گرمایش با ما در ارتباط باشید.</h2>
          </div>
          <Link className="button button-light" href="/request-service">ثبت درخواست خدمات</Link>
        </div>
      </section>
    </>
  );
}

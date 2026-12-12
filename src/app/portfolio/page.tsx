import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "نمونه‌کارها", robots: { index: false, follow: true }, alternates: { canonical: "/portfolio" } };

export default function PortfolioPage() {
  return (
    <>
      <div className="container page-wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "نمونه‌کارها" }]} />
        <PageIntro
          eyebrow="سوابق اجرایی"
          title="نمونه‌کارها"
          description="نمونه‌کارها پس از دریافت اطلاعات و مجوز انتشار هر پروژه در این بخش نمایش داده می‌شوند."
        />
        <div className="empty-state">
          <span aria-hidden="true">◈</span>
          <h2>محتوای نمونه‌کار در حال آماده‌سازی است</h2>
          <p>در حال حاضر پروژه‌ای برای نمایش عمومی تأیید و منتشر نشده است.</p>
          <div className="empty-state-actions">
            <Link className="button button-primary" href="/services">مشاهده خدمات</Link>
            <Link className="button button-secondary" href="/request-service">ثبت درخواست</Link>
          </div>
        </div>
      </div>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">شروع همکاری</p>
            <h2>برای بررسی نیاز خود و دریافت راهنمایی، درخواست خدمات ثبت کنید.</h2>
          </div>
          <Link className="button button-light" href="/request-service">ثبت درخواست خدمات</Link>
        </div>
      </section>
    </>
  );
}

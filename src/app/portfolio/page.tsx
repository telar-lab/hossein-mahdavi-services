import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "نمونه‌کارها",
  robots: { index: false, follow: true },
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <div className="container page-wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "نمونه‌کارها" }]} />
        <PageIntro
          eyebrow="پروژه‌های منتخب"
          title="نمونه‌کارها"
          description="این بخش برای نمایش تجربه‌های اجرایی مستند و قابل انتشار طراحی شده است؛ هر پروژه تنها با اطلاعات دقیق و مجوز انتشار معرفی خواهد شد."
        />
        <section className="empty-state" aria-labelledby="portfolio-empty-title">
          <span className="empty-state-mark" aria-hidden="true">پ</span>
          <p className="eyebrow">آرشیو پروژه‌ها</p>
          <h2 id="portfolio-empty-title">نمونه‌کار تأییدشده‌ای برای نمایش وجود ندارد</h2>
          <p>برای حفظ شفافیت، تصویر، نام کارفرما، جزئیات اجرا یا نتیجه‌ای که مستند و مجاز به انتشار نباشد در این بخش قرار نمی‌گیرد.</p>
          <div className="empty-state-actions">
            <Link className="button button-primary" href="/services">حوزه‌های فعالیت</Link>
            <Link className="button button-secondary" href="/contact">تماس با دما گستر</Link>
          </div>
        </section>
      </div>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">شروع گفت‌وگو</p>
            <h2>برای مطرح‌کردن نیاز پروژه خود و بررسی امکان ارائه خدمت، با مجموعه تماس بگیرید.</h2>
          </div>
          <Link className="button button-light" href="/contact">راه‌های ارتباطی</Link>
        </div>
      </section>
    </>
  );
}

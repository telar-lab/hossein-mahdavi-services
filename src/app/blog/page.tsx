import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "دانش و راهنما",
  robots: { index: false, follow: true },
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <div className="container page-wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "دانش و راهنما" }]} />
        <PageIntro
          eyebrow="دانش فنی"
          title="دانش و راهنما"
          description="این بخش برای انتشار مطالب آموزشی و راهنماهای مرتبط با تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی در نظر گرفته شده است."
        />
        <section className="empty-state" aria-labelledby="blog-empty-title">
          <span className="empty-state-mark" aria-hidden="true">م</span>
          <p className="eyebrow">کتابخانه محتوایی</p>
          <h2 id="blog-empty-title">مطالب این بخش در حال آماده‌سازی است</h2>
          <p>در حال حاضر مقاله‌ای برای انتشار عمومی تأیید نشده است. مطالب پس از بررسی محتوایی و تأیید نهایی در این صفحه قرار می‌گیرند.</p>
          <div className="empty-state-actions">
            <Link className="button button-primary" href="/services">حوزه‌های فعالیت</Link>
            <Link className="button button-secondary" href="/contact">ارتباط با مجموعه</Link>
          </div>
        </section>
      </div>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">ارتباط با دما گستر</p>
            <h2>برای بررسی نیاز خود در زمینه سرمایش، گرمایش و تأسیسات ساختمان تماس بگیرید.</h2>
          </div>
          <Link className="button button-light" href="/contact">اطلاعات تماس</Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "دانش و راهنما",
  robots: { index: false, follow: true },
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <main className="container page-wrap journal-page-v2">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "دانش و راهنما" }]} />
        <header className="journal-cover-v2">
          <div><p className="eyebrow">DAMA GOSTAR <span>/ 06 — KNOWLEDGE</span></p><h1>دانش فنی، برای تصمیم‌های روشن‌تر.</h1><p>کتابخانه‌ای برای راهنماها و مطالب مرتبط با تأسیسات مکانیکی ساختمان، سرمایش و گرمایش.</p></div>
          <div className="journal-cover-side"><span>FIELD NOTES</span><strong>06</strong><small>KNOWLEDGE / JOURNAL</small></div>
        </header>
        <section className="journal-empty-v2">
          <div className="journal-empty-meta"><span>EDITORIAL DESK</span><span>NO PUBLISHED ARTICLES</span></div>
          <div className="journal-empty-body"><p className="eyebrow">کتابخانه محتوایی</p><h2>مطالب در حال آماده‌سازی هستند.</h2><p>در حال حاضر مقاله‌ای برای انتشار عمومی تأیید نشده است. مطالب پس از بررسی محتوایی و تأیید نهایی منتشر می‌شوند؛ در این فاصله عنوان، نویسنده یا تاریخ ساختگی نمایش داده نمی‌شود.</p></div>
          <div className="journal-empty-foot"><span>01 — 00</span><span>COMING AFTER REVIEW</span></div>
        </section>
      </main>
      <section className="journal-footer-band"><div className="container"><div><p className="eyebrow">NEED MORE INFORMATION?</p><h2>برای مطرح‌کردن پرسش یا نیاز فنی خود با مجموعه تماس بگیرید.</h2></div><Link className="button button-light" href="/contact">ارتباط با دما گستر</Link></div></section>
    </>
  );
}

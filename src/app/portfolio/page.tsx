import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "نمونه‌کارها",
  robots: { index: false, follow: true },
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <main className="container page-wrap portfolio-page-v2">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "نمونه‌کارها" }]} />
        <header className="portfolio-cover-v2">
          <div><p className="eyebrow">DAMA GOSTAR <span>/ 05 — SELECTED WORK</span></p><h1>هر پروژه، یک روایت مستند.</h1><p>این بخش برای نمایش تجربه‌های اجرایی واقعی و دارای مجوز انتشار طراحی شده است.</p></div>
          <div className="portfolio-cover-index"><span>ARCHIVE</span><strong>00</strong><small>VERIFIED CASES</small></div>
        </header>
        <section className="portfolio-empty-v2">
          <div className="portfolio-empty-visual" aria-hidden="true"><span>DG</span><i /><b>PROJECT ARCHIVE</b></div>
          <div className="portfolio-empty-copy">
            <p className="eyebrow">آرشیو پروژه‌ها / در انتظار مستندات</p>
            <h2>هنوز پروژه‌ای برای انتشار تأیید نشده است.</h2>
            <p>برای حفظ شفافیت، تصویر، نام کارفرما، جزئیات اجرا یا نتیجه‌ای که مستند و مجاز به انتشار نباشد در این بخش قرار نمی‌گیرد. پس از تأیید اطلاعات و مجوز انتشار، هر پروژه به‌صورت یک روایت مستقل معرفی خواهد شد.</p>
            <div className="empty-state-actions"><Link className="button button-primary" href="/services">حوزه‌های فعالیت</Link><Link className="button button-secondary" href="/contact">ارتباط با مجموعه</Link></div>
          </div>
        </section>
      </main>
      <section className="portfolio-footer-band"><div className="container"><p className="eyebrow">PROJECT INQUIRY / 06</p><h2>برای بررسی نیاز پروژه خود، گفت‌وگو را آغاز کنید.</h2><Link className="button button-light" href="/contact">راه‌های ارتباطی</Link></div></section>
    </>
  );
}

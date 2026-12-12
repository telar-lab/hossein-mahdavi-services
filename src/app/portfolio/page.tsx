import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "نمونه‌کارها" };

export default function PortfolioPage() {
  return <div className="container page-wrap">
    <PageIntro eyebrow="سوابق اجرایی" title="نمونه‌کارها" description="نمونه‌کارها پس از دریافت اطلاعات و مجوز انتشار هر پروژه در این بخش نمایش داده می‌شوند." />
    <div className="empty-state"><span aria-hidden="true">◈</span><h2>محتوای نمونه‌کار در حال آماده‌سازی است</h2><p>در حال حاضر پروژه‌ای برای نمایش عمومی تأیید و منتشر نشده است.</p></div>
  </div>;
}

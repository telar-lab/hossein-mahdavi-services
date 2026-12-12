import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "مقالات" };

export default function BlogPage() {
  return <div className="container page-wrap">
    <PageIntro eyebrow="دانش و راهنما" title="مقالات" description="مطالب آموزشی و راهنماهای مرتبط با نگهداری و استفاده از تجهیزات سرمایشی و گرمایشی در این بخش منتشر خواهند شد." />
    <div className="empty-state"><span aria-hidden="true">▤</span><h2>مقاله‌ای منتشر نشده است</h2><p>مطالب پس از آماده‌سازی و بررسی محتوایی در این بخش قرار می‌گیرند.</p></div>
  </div>;
}

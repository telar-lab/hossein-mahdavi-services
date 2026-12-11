import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "خدمات" };

const services = [
  ["نصب و راه‌اندازی", "نصب و راه‌اندازی سیستم‌های سرمایشی و گرمایشی و تجهیزات مرتبط."],
  ["سرویس و نگهداری", "رسیدگی دوره‌ای و سرویس تجهیزات برای حفظ عملکرد مناسب."],
  ["عیب‌یابی و تعمیر", "بررسی ایرادها و تعمیر تخصصی کولر گازی، پکیج و تجهیزات مرتبط."],
  ["تأسیسات مکانیکی ساختمان", "خدمات مرتبط با سیستم‌ها و تجهیزات مکانیکی ساختمان."],
];

export default function ServicesPage() {
  return <div className="container page-wrap">
    <PageIntro eyebrow="خدمات دما گستر" title="خدمات تخصصی سرمایش و گرمایش" description="حوزه‌های اصلی فعالیت دما گستر را در این صفحه مرور کنید. جزئیات هر خدمت در ادامه تکمیل می‌شود." />
    <div className="card-grid">
      {services.map(([title, description], i) => <article className="service-card" key={title}>
        <span className="card-index">۰{i + ۱}</span><h2>{title}</h2><p>{description}</p>
        <Link href="/request-service">ثبت درخواست مرتبط <span aria-hidden="true">←</span></Link>
      </article>)}
    </div>
  </div>;
}

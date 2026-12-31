import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl } from "@/lib/site-origin";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = getCanonicalUrl("/about");
  return {
    title: "درباره دما گستر",
    description: "معرفی دما گستر پس از تأیید نهایی اطلاعات رسمی مجموعه تکمیل خواهد شد.",
    alternates: canonical ? { canonical } : undefined,
    robots: { index: false, follow: false },
  };
}

export default function AboutPage() {
  return (
    <div className="container page-wrap about-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره دما گستر" }]} />
      <header className="about-cover-v2">
        <p className="eyebrow">دما گستر <span>/ درباره ما</span></p>
        <h1>اطلاعات معرفی مجموعه در حال تکمیل است.</h1>
        <div className="about-cover-aside">
          <span className="about-aside-rule" />
          <p>شرح رسمی فعالیت، سوابق و اطلاعات تکمیلی پس از دریافت و تأیید نهایی از سوی مجموعه منتشر می‌شود.</p>
        </div>
      </header>
      <section className="about-confirmation-v2">
        <div>
          <p className="eyebrow">ارتباط با دما گستر</p>
          <h2>برای آشنایی با حوزه فعالیت، از صفحه خدمات بازدید کنید.</h2>
        </div>
        <p>این صفحه تا زمان تأیید متن معرفی و اطلاعات رسمی مجموعه، جزئیات تأییدنشده‌ای درباره سابقه، تیم، مجوزها یا توان اجرایی منتشر نمی‌کند.</p>
        <Link className="button button-primary" href="/contact">اطلاعات تماس</Link>
      </section>
    </div>
  );
}

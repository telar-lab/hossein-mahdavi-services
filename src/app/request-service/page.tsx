import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getPublicSitePresentation } from "@/lib/public-content";
import { RequestServiceForm } from "@/components/request-service-form";

export const metadata: Metadata = {
  title: "درخواست خدمات",
  robots: { index: false, follow: true },
  alternates: { canonical: "/request-service" },
};

export default async function RequestServicePage() {
  const siteInfo = await getPublicSitePresentation();
  const intakeEnabled = process.env.NEXT_PUBLIC_REQUEST_INTAKE_ENABLED === "true";
  return (
    <div className="container page-wrap request-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درخواست خدمات" }]} />
      <header className="request-cover-v2">
        <div><p className="eyebrow">DAMA GOSTAR <span>/ 07 — SERVICE REQUEST</span></p><h1>درخواست خود را با ما مطرح کنید.</h1><p>مسیر ثبت آنلاین پس از تکمیل زیرساخت امن دریافت، اعتبارسنجی و نگهداری اطلاعات فعال خواهد شد.</p></div>
        <div className="request-cover-code"><span>INTAKE</span><strong>07</strong><small>SECURE REQUEST</small></div>
      </header>
      {intakeEnabled ? <RequestServiceForm /> : <section className="request-status-v2" aria-labelledby="request-status-title">
        <div className="request-status-mark" aria-hidden="true"><span>!</span></div>
        <div className="request-status-copy"><p className="eyebrow">وضعیت ثبت آنلاین</p><h2 id="request-status-title">فرم دریافت اطلاعات هنوز فعال نیست.</h2><p>در حال حاضر هیچ اطلاعاتی از طریق این صفحه دریافت یا ذخیره نمی‌شود. برای حفظ امنیت و امکان پیگیری درخواست، فرم تا زمان تکمیل قرارداد API، قواعد اعتبارسنجی، نگهداری و امنیت بارگذاری فایل فعال نخواهد شد.</p></div>
        <div className="request-status-action">{siteInfo.phoneHref ? <a className="button button-primary" href={siteInfo.phoneHref}>تماس مستقیم</a> : null}<Link className="text-link" href="/contact">اطلاعات تماس</Link></div>
      </section>}
      <section className="request-next-v2"><span>BEFORE CONTACT</span><p>برای گفت‌وگوی اولیه، نوع سیستم، شرح کوتاه مسئله و شرایط کلی ساختمان را آماده کنید. از ارسال اطلاعات شخصی یا فایل از مسیرهای تأییدنشده خودداری کنید.</p></section>
    </div>
  );
}

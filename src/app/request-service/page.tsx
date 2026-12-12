import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "ثبت درخواست خدمات", robots: { index: false, follow: true }, alternates: { canonical: "/request-service" } };

export default function RequestServicePage() {
  return <div className="container page-wrap">
    <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "ثبت درخواست خدمات" }]} />
    <PageIntro eyebrow="درخواست خدمات" title="ثبت درخواست خدمات" description="فرم نهایی پس از تکمیل قرارداد API، قواعد اعتبارسنجی، نگهداری اطلاعات و مسیر امن ارسال فعال خواهد شد." />
    <section className="notice-panel" role="status">
      <h2>فرم در مرحله آماده‌سازی است</h2>
      <p>برای جلوگیری از ثبت ناقص یا ارسال اطلاعات بدون مسیر امن و قابل پیگیری، ارسال درخواست هنوز فعال نشده است.</p>
      <p>در حال حاضر می‌توانید از طریق تماس تلفنی با دما گستر ارتباط بگیرید:</p>
      <a className="button button-primary" href={site.phoneHref} dir="ltr">{site.phone}</a>
    </section>
  </div>;
}

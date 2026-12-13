import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "درخواست خدمات",
  robots: { index: false, follow: true },
  alternates: { canonical: "/request-service" },
};

export default function RequestServicePage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درخواست خدمات" }]} />
      <PageIntro
        eyebrow="درخواست خدمات"
        title="نیاز خود را با ما مطرح کنید"
        description="مسیر ثبت آنلاین درخواست پس از تکمیل قرارداد API، قواعد اعتبارسنجی، نگهداری اطلاعات و ارسال امن فعال خواهد شد."
      />
      <section className="notice-panel" aria-labelledby="request-status-title">
        <span className="notice-label">ثبت آنلاین هنوز فعال نیست</span>
        <h2 id="request-status-title">برای حفظ امنیت و پیگیری درخواست، این بخش در حال آماده‌سازی است</h2>
        <p>در حال حاضر اطلاعاتی از طریق این صفحه دریافت یا ذخیره نمی‌شود. تا زمان تکمیل زیرساخت امن ثبت درخواست، می‌توانید مستقیماً تماس بگیرید.</p>
        <a className="button button-primary" href={site.phoneHref} dir="ltr">{site.phone}</a>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { getCanonicalUrl } from "@/lib/site-origin";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "درباره دما گستر",
  alternates: getCanonicalUrl("/about") ? { canonical: getCanonicalUrl("/about") } : undefined,
  robots: { index: false, follow: true },
};

export default function AboutPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]} />
      <PageIntro
        eyebrow={site.name}
        title="درباره دما گستر"
        description="این صفحه برای معرفی دقیق مجموعه در نظر گرفته شده است. متن نهایی پس از تأیید اطلاعات و روایت رسمی کسب‌وکار منتشر می‌شود."
      />
      <section className="empty-state" aria-labelledby="about-pending-title">
        <span className="empty-state-mark" aria-hidden="true">د</span>
        <p className="eyebrow">معرفی مجموعه</p>
        <h2 id="about-pending-title">روایت دما گستر در حال تکمیل است</h2>
        <p>برای انتشار یک معرفی قابل اتکا، اطلاعات این بخش باید با تأیید نهایی مالک کسب‌وکار ثبت شود. تا آن زمان، از درج سوابق، مدارک، سال‌های فعالیت یا ادعاهای تأییدنشده خودداری می‌کنیم.</p>
        <div className="empty-state-actions">
          <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
        </div>
      </section>
    </div>
  );
}

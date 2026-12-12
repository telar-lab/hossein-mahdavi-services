import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { getCanonicalUrl } from "@/lib/site-origin";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "درباره ما",
  alternates: getCanonicalUrl("/about") ? { canonical: getCanonicalUrl("/about") } : undefined,
  robots: { index: false, follow: true },
};

export default function AboutPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]} />
      <PageIntro eyebrow={site.name} title="درباره ما" description="اطلاعات معرفی مجموعه پس از تأیید نهایی منتشر خواهد شد." />
      <section className="empty-state" aria-labelledby="about-pending-title">
        <span aria-hidden="true">⌁</span>
        <h2 id="about-pending-title">متن معرفی در حال تکمیل است</h2>
        <p>متن نهایی معرفی دما گستر هنوز برای انتشار عمومی تأیید نشده است.</p>
        <div className="empty-state-actions">
          <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
        </div>
      </section>
    </div>
  );
}

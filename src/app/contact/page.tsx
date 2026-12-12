import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "تماس با دما گستر",
  alternates: getCanonicalUrl("/contact") ? { canonical: getCanonicalUrl("/contact") } : undefined,
};

export default function ContactPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "تماس با ما" }]} />
      <PageIntro
        eyebrow="ارتباط مستقیم"
        title="با دما گستر در ارتباط باشید"
        description="برای شرح نیاز، دریافت اطلاعات بیشتر و بررسی امکان ارائه خدمت، از راه ارتباطی تأییدشده زیر استفاده کنید."
      />
      <div className="contact-grid">
        <section className="content-panel">
          <p className="eyebrow">تماس تلفنی</p>
          <h2 className="contact-value" dir="ltr">{site.phone}</h2>
          <p>برای شروع گفت‌وگو و مطرح‌کردن نیاز خود تماس بگیرید.</p>
          <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
        </section>
        <section className="content-panel">
          <p className="eyebrow">ساعات پاسخ‌گویی</p>
          <h2>{site.hours}</h2>
          <p>زمان پاسخ‌گویی بر اساس روزهای کاری و به‌جز تعطیلات اعلام‌شده است.</p>
        </section>
      </div>
      <div className="inline-cta">
        <div>
          <p className="eyebrow">پیش از تماس</p>
          <p>شرح کوتاهی از موضوع موردنظر خود آماده کنید تا گفت‌وگو هدفمندتر پیش برود.</p>
        </div>
        <a className="button button-primary" href={site.phoneHref}>شروع تماس</a>
      </div>
    </div>
  );
}

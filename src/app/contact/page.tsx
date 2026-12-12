import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = { title: "تماس با ما", alternates: getCanonicalUrl("/contact") ? { canonical: getCanonicalUrl("/contact") } : undefined };

export default function ContactPage() {
  return <div className="container page-wrap">
    <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "تماس با ما" }]} />
    <PageIntro eyebrow="ارتباط با دما گستر" title="تماس با ما" description="برای تماس مستقیم با دما گستر، از اطلاعات زیر استفاده کنید." />
    <div className="contact-grid">
      <section className="content-panel"><p className="eyebrow">تماس تلفنی</p><h2 dir="ltr">{site.phone}</h2><a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a></section>
      <section className="content-panel"><p className="eyebrow">ساعات کاری</p><h2>{site.hours}</h2></section>
    </div>
    <div className="inline-cta"><div><p className="eyebrow">ارتباط مستقیم</p><p>برای مطرح‌کردن نیاز خود و بررسی امکان ارائه خدمت، تماس بگیرید.</p></div><a className="button button-primary" href={site.phoneHref}>تماس تلفنی</a></div>
  </div>;
}

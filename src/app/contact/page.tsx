import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = { title: "تماس با ما" };

export default function ContactPage() {
  return <div className="container page-wrap">
    <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "تماس با ما" }]} />
    <PageIntro eyebrow="ارتباط با دما گستر" title="تماس با ما" description="برای ارتباط مستقیم یا ثبت درخواست خدمات از راه‌های زیر استفاده کنید." />
    <div className="contact-grid">
      <section className="content-panel"><p className="eyebrow">تماس تلفنی</p><h2 dir="ltr">{site.phone}</h2><a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a></section>
      <section className="content-panel"><p className="eyebrow">ساعات کاری</p><h2>۰۸:۰۰ تا ۲۰:۰۰</h2><p>روزهای کاری به‌جز تعطیلات</p></section>
      <section className="content-panel"><p className="eyebrow">محدوده خدمات</p><h2>شهرهای تحت پوشش</h2><p>{site.serviceAreas.join("، ")}</p></section>
    </div>
    <div className="inline-cta"><p>برای ثبت و پیگیری درخواست خدمات از مسیر وب‌سایت استفاده کنید.</p><Link className="button button-primary" href="/request-service">ثبت درخواست خدمات</Link></div>
  </div>;
}

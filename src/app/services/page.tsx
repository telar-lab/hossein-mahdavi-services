import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/lib/services";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = { title: "خدمات", alternates: getCanonicalUrl("/services") ? { canonical: getCanonicalUrl("/services") } : undefined, robots: { index: false, follow: true } };

export default function ServicesPage() {
  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات" }]} />
      <PageIntro eyebrow="خدمات دما گستر" title="خدمات تخصصی سرمایش و گرمایش" description="حوزه‌های اصلی فعالیت دما گستر را مرور کنید. دامنه نهایی خدمت پس از بررسی مشخصات درخواست تأیید می‌شود." />
      <div className="card-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.slug}>
            <span className="card-index">۰{index + 1}</span>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
            <Link href={`/services/${service.slug}`}>مشاهده جزئیات <span aria-hidden="true">←</span></Link>
          </article>
        ))}
      </div>
    </div>
  );
}

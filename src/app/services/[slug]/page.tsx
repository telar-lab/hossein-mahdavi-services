import type { Metadata } from "next";
import { site } from "@/lib/site";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/lib/services";
import { getCanonicalUrl } from "@/lib/site-origin";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.summary, alternates: getCanonicalUrl(`/services/${service.slug}`) ? { canonical: getCanonicalUrl(`/services/${service.slug}`) } : undefined, robots: { index: false, follow: true } } : { title: "خدمت پیدا نشد", robots: { index: false, follow: true } };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <div className="container page-wrap">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات", href: "/services" }, { label: service.title }]} />
      <PageIntro eyebrow="خدمات دما گستر" title={service.title} description={service.summary} />
      <section className="content-panel service-detail">
        <h2>دامنه خدمات</h2>
        <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <p>نوع خدمت و امکان ارائه آن پس از بررسی مشخصات درخواست و محدوده جغرافیایی تأیید می‌شود.</p>
        <a className="button button-primary" href={site.phoneHref}>تماس برای بررسی خدمت</a>
      </section>
    </div>
  );
}

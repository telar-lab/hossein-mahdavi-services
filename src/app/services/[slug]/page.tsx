import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.summary } : { title: "خدمت پیدا نشد" };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <div className="container page-wrap">
      <nav className="breadcrumbs" aria-label="مسیر صفحه">
        <Link href="/">خانه</Link><span aria-hidden="true">/</span><Link href="/services">خدمات</Link><span aria-hidden="true">/</span><span aria-current="page">{service.title}</span>
      </nav>
      <PageIntro eyebrow="خدمات دما گستر" title={service.title} description={service.summary} />
      <section className="content-panel service-detail">
        <h2>دامنه خدمات</h2>
        <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <p>نوع خدمت و امکان ارائه آن پس از بررسی مشخصات درخواست و محدوده جغرافیایی تأیید می‌شود.</p>
        <Link className="button button-primary" href="/request-service">ثبت درخواست خدمات</Link>
      </section>
    </div>
  );
}

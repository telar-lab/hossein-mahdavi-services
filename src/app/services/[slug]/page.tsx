import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import { getPublicService, plainText } from "@/lib/public-content";
import { getPublicSitePresentation } from "@/lib/public-content";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [service, siteInfo] = await Promise.all([getPublicService(slug), getPublicSitePresentation()]);
  if (!service) return { title: "خدمت پیدا نشد", robots: { index: false, follow: false } };
  const canonical = getCanonicalUrl("/services/" + service.slug);
  const indexing = isPublicIndexingEnabled();
  return {
    title: service.seo_title || service.title,
    description: service.seo_description || plainText(service.summary || service.description).slice(0, 160),
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexing, follow: indexing },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [service, siteInfo] = await Promise.all([getPublicService(slug), getPublicSitePresentation()]);
  if (!service) notFound();

  return (
    <div className="container page-wrap dg-services-page">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات", href: "/services" }, { label: service.title }]} />
      <header className="dg-services-intro">
        <p className="eyebrow">{service.category?.name ?? "خدمات دما گستر"}</p>
        <h1>{service.title}</h1>
        {service.summary ? <p>{service.summary}</p> : null}
        <div className="dg-services-intro-actions">
          {siteInfo.phoneHref ? <a className="button button-primary" href={siteInfo.phoneHref}>تماس برای هماهنگی</a> : null}
          <Link className="dg-services-text-link" href="/services">بازگشت به فهرست خدمات</Link>
        </div>
      </header>
      {service.description ? (
        <article className="article-body dg-service-detail-content">
          <div className="article-section"><h2>درباره این خدمت</h2><p>{plainText(service.description)}</p></div>
        </article>
      ) : null}
      <section className="dg-services-disclaimer" aria-labelledby="service-detail-contact-title">
        <p className="eyebrow">بررسی درخواست</p>
        <h2 id="service-detail-contact-title">شرایط هر درخواست جداگانه بررسی می‌شود.</h2>
        <p>انتشار این معرفی به معنی تضمین امکان ارائه خدمت در هر محل یا برای هر مدل دستگاه نیست. برای هماهنگی اولیه تماس بگیرید.</p>
        <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
      </section>
    </div>
  );
}

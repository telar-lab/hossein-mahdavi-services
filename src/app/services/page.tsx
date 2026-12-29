import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleArtwork } from "@/components/article-artwork";
import { getPublicSitePresentation } from "@/lib/public-content";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import { getPublicServices, plainText } from "@/lib/public-content";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const publishedServices = await getPublicServices();
  const indexing = isPublicIndexingEnabled() && publishedServices.length > 0;
  const canonical = getCanonicalUrl("/services");
  return {
    title: "خدمات دما گستر",
    description: "خدمات منتشرشده و تأییدشده دما گستر در حوزه سیستم‌های مکانیکی ساختمان.",
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexing, follow: indexing },
  };
}

const preparation = [
  "نوع دستگاه یا سیستم و در صورت امکان مدل آن",
  "شرح کوتاه نشانه یا کاری که مدنظر دارید",
  "شهر و محدوده ساختمان",
];

export default async function ServicesPage() {
  const [services, siteInfo] = await Promise.all([getPublicServices(), getPublicSitePresentation()]);

  return (
    <div className="container page-wrap dg-services-page">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات" }]} />
      <header className="dg-services-intro">
        <p className="eyebrow">دما گستر / سیستم‌های مکانیکی ساختمان</p>
        <h1>برای آسایش ساختمان، از کجا شروع کنیم؟</h1>
        <p>حوزه فعالیت دما گستر بر سیستم‌های سرمایش و گرمایش ساختمان و تجهیزات مکانیکی مرتبط متمرکز است. مسیر مناسب به نوع دستگاه، شرایط ساختمان و نیاز واقعی شما بستگی دارد.</p>
        <div className="dg-services-intro-actions">
          {siteInfo.phoneHref ? <a className="button button-primary" href={siteInfo.phoneHref}>تماس برای هماهنگی</a> : null}
          <a className="dg-services-text-link" href="#service-paths">مشاهده خدمات منتشرشده <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      {services.length > 0 ? (
        <>
          <nav className="dg-services-index" aria-label="دسترسی سریع به خدمات">
            <span>خدمات منتشرشده</span>
            {services.map((service, index) => (
              <a href={`#service-${service.slug}`} key={service.slug}>{String(index + 1).padStart(2, "0")} / {service.title}</a>
            ))}
          </nav>
          <div className="dg-services-editorial-list" id="service-paths">
            {services.map((service, index) => (
              <section className={`dg-services-feature dg-services-feature-${index % 2 === 0 ? "cool" : "warm"}`} id={`service-${service.slug}`} key={service.slug} aria-labelledby={`service-title-${service.slug}`}>
                <ArticleArtwork tone="maintenance" index={String(index + 1).padStart(2, "0")} compact />
                <div className="dg-services-feature-copy">
                  {service.category ? <p className="eyebrow">{service.category.name}</p> : null}
                  <h2 id={`service-title-${service.slug}`}>{service.title}</h2>
                  <p>{plainText(service.summary || service.description)}</p>
                  <Link className="dg-service-contact" href={`/services/${service.slug}`}>مشاهده جزئیات خدمت <span aria-hidden="true">←</span></Link>
                </div>
              </section>
            ))}
          </div>
        </>
      ) : (
        <section className="dg-services-disclaimer" id="service-paths" aria-labelledby="services-empty-title">
          <p className="eyebrow">فهرست خدمات</p>
          <h2 id="services-empty-title">جزئیات خدمات در حال آماده‌سازی است.</h2>
          <p>در حال حاضر جزئیات خدمات برای نمایش در دسترس نیست. برای بررسی اولیه موضوع و اطلاع از امکان ارائه خدمت، با مجموعه تماس بگیرید.</p>
          {siteInfo.phoneHref ? <a className="button button-primary" href={siteInfo.phoneHref}>تماس با دما گستر</a> : null}
        </section>
      )}

      <section className="dg-services-process" aria-labelledby="services-process-title">
        <div>
          <p className="eyebrow">پیش از تماس</p>
          <h2 id="services-process-title">چه اطلاعاتی گفت‌وگو را دقیق‌تر می‌کند؟</h2>
          <p>لازم نیست از قبل علت مشکل را بدانید. همین اطلاعات اولیه برای شروع گفت‌وگو کافی است.</p>
        </div>
        <ol>{preparation.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
      <section className="dg-services-disclaimer" aria-labelledby="services-disclaimer-title">
        <p className="eyebrow">شفافیت در ارائه خدمت</p>
        <h2 id="services-disclaimer-title">انتشار محتوا به معنی پذیرش قطعی هر درخواست نیست.</h2>
        <p>امکان ارائه خدمت، شرایط پذیرش و محدوده پوشش هر درخواست پس از بررسی اطلاعات واقعی ساختمان مشخص می‌شود.</p>
        {siteInfo.phoneHref ? <a className="button button-primary" href={siteInfo.phoneHref}>تماس با دما گستر</a> : null}
      </section>
    </div>
  );
}

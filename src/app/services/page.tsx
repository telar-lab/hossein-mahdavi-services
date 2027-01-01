import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleArtwork } from "@/components/article-artwork";
import { getPublicSitePresentation, getPublicServices, plainText } from "@/lib/public-content";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const published = await getPublicServices();
  const indexing = isPublicIndexingEnabled() && published.length > 0;
  const canonical = getCanonicalUrl("/services");

  return {
    title: "خدمات دما گستر",
    description: "حوزه‌های خدمات دما گستر در زمینه سیستم‌های سرمایشی، گرمایشی و تأسیسات مکانیکی ساختمان.",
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
  const [items, site] = await Promise.all([getPublicServices(), getPublicSitePresentation()]);

  return (
    <div className="container page-wrap dg-services-page">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات" }]} />
      <header className="dg-services-intro">
        <p className="eyebrow">دما گستر / سیستم‌های مکانیکی ساختمان</p>
        <h1>برای آسایش ساختمان، از کجا شروع کنیم؟</h1>
        <p>حوزه فعالیت دما گستر بر سیستم‌های سرمایش و گرمایش ساختمان و تجهیزات مکانیکی مرتبط متمرکز است. مسیر مناسب به نوع دستگاه، شرایط ساختمان و نیاز واقعی شما بستگی دارد. لازم نیست از قبل علت مشکل را بدانید؛ شرح نشانه‌ها برای شروع گفت‌وگو کافی است.</p>
        <div className="dg-services-intro-actions">
          {site.phoneHref ? <a className="button button-primary" href={site.phoneHref}>تماس برای هماهنگی</a> : null}
          <a className="dg-services-text-link" href="#service-paths">مشاهده خدمات منتشرشده <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      {items.length ? (
        <>
          <nav className="dg-services-index" aria-label="دسترسی سریع به خدمات">
            <span>خدمات منتشرشده</span>
            {items.map((item, index) => (
              <a href={"#service-" + item.slug} key={item.slug}>{String(index + 1).padStart(2, "0")} / {item.title}</a>
            ))}
          </nav>
          <div className="dg-services-editorial-list" id="service-paths">
            {items.map((item, index) => (
              <section className={`dg-services-feature dg-services-feature-${index % 2 === 0 ? "cool" : "warm"}`} id={"service-" + item.slug} key={item.slug}>
                <ArticleArtwork tone="maintenance" index={String(index + 1).padStart(2, "0")} compact />
                <div className="dg-services-feature-copy">
                  <p className="eyebrow">{item.category?.name ?? "خدمات دما گستر"}</p>
                  <h2>{item.title}</h2>
                  <p>{plainText(item.summary || item.description)}</p>
                  <Link className="dg-service-contact" href={"/services/" + item.slug}>مشاهده جزئیات خدمت <span aria-hidden="true">←</span></Link>
                </div>
              </section>
            ))}
          </div>
        </>
      ) : (
        <section className="dg-services-disclaimer" id="service-paths">
          <p className="eyebrow">فهرست خدمات</p>
          <h2>جزئیات خدمات در حال آماده‌سازی است.</h2>
          <p>در حال حاضر جزئیات خدمات برای نمایش در دسترس نیست. برای بررسی اولیه موضوع و اطلاع از امکان ارائه خدمت، با مجموعه تماس بگیرید.</p>
          {site.phoneHref ? <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a> : null}
        </section>
      )}
      <section className="dg-services-process">
        <div>
          <p className="eyebrow">پیش از تماس</p>
          <h2>چه اطلاعاتی گفت‌وگو را دقیق‌تر می‌کند؟</h2>
          <p>لازم نیست از قبل علت مشکل را بدانید. همین اطلاعات اولیه برای شروع گفت‌وگو کافی است.</p>
        </div>
        <ol>{preparation.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
      <section className="dg-services-disclaimer" aria-labelledby="services-disclaimer-title">
        <p className="eyebrow">شفافیت در ارائه خدمت</p>
        <h2 id="services-disclaimer-title">شرایط هر درخواست جداگانه بررسی می‌شود.</h2>
        <p>انتشار این معرفی به معنی تضمین امکان ارائه خدمت در هر محل یا برای هر مدل دستگاه نیست. دامنه و امکان اجرا پس از بررسی اطلاعات واقعی مشخص می‌شود.</p>
        {site.phoneHref ? <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a> : null}
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getPublicPortfolio, plainText } from "@/lib/public-content";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const projects = await getPublicPortfolio();
  const canonical = getCanonicalUrl("/portfolio");
  const indexing = isPublicIndexingEnabled() && projects.length > 0;
  return {
    title: "نمونه‌کارهای تأییدشده | دما گستر",
    description: "نمونه‌کارهای واقعی و مجاز به انتشار دما گستر.",
    robots: { index: indexing, follow: indexing },
    alternates: canonical ? { canonical } : undefined,
  };
}

export default async function PortfolioPage() {
  const projects = await getPublicPortfolio();
  return (
    <>
      <div className="container page-wrap portfolio-page-v2">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "نمونه‌کارها" }]} />
        <header className="portfolio-cover-v2">
          <div><p className="eyebrow">DAMA GOSTAR <span>/ 05 — SELECTED WORK</span></p><h1>هر پروژه، یک روایت مستند.</h1><p>این بخش فقط پروژه‌های واقعی و دارای مجوز انتشار را نمایش می‌دهد.</p></div>
          <div className="portfolio-cover-index"><span>ARCHIVE</span><strong>{String(projects.length).padStart(2, "0")}</strong><small>VERIFIED CASES</small></div>
        </header>
        {projects.length > 0 ? (
          <section className="journal-article-grid" aria-label="پروژه‌های منتشرشده">
            {projects.map((project) => (
              <article className="journal-article-card" key={project.slug}>
                <Link className="journal-article-link" href={"/portfolio/" + project.slug}>
                  <div className="article-artwork article-artwork-compact" aria-hidden="true"><span>DG</span></div>
                  <div className="journal-article-copy">
                    <div className="journal-article-meta"><span>{project.service?.title ?? "پروژه دما گستر"}</span></div>
                    <h2>{project.title}</h2><p>{project.summary}</p>
                    <div className="journal-article-footer"><span>{project.project_date ?? ""}</span><span aria-hidden="true">←</span></div>
                  </div>
                </Link>
              </article>
            ))}
          </section>
        ) : (
          <section className="portfolio-empty-v2">
            <div className="portfolio-empty-visual" aria-hidden="true"><span>DG</span><i /><b>PROJECT ARCHIVE</b></div>
            <div className="portfolio-empty-copy">
              <p className="eyebrow">آرشیو پروژه‌ها / در انتظار مستندات</p>
              <h2>هنوز پروژه‌ای برای انتشار تأیید نشده است.</h2>
              <p>برای حفظ شفافیت، تصویر، نام کارفرما، جزئیات اجرا یا نتیجه‌ای که مستند و مجاز به انتشار نباشد در این بخش قرار نمی‌گیرد.</p>
              <div className="empty-state-actions"><Link className="button button-primary" href="/services">حوزه‌های فعالیت</Link><Link className="button button-secondary" href="/contact">ارتباط با مجموعه</Link></div>
            </div>
          </section>
        )}
      </div>
      <section className="portfolio-footer-band"><div className="container"><p className="eyebrow">PROJECT INQUIRY / 06</p><h2>برای بررسی نیاز پروژه خود، گفت‌وگو را آغاز کنید.</h2><Link className="button button-light" href="/contact">راه‌های ارتباطی</Link></div></section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleArtwork } from "@/components/article-artwork";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import { estimateReadingMinutes, formatPublishedDate, getPublicArticles } from "@/lib/public-content";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const articles = await getPublicArticles();
  const canonical = getCanonicalUrl("/blog");
  const indexing = isPublicIndexingEnabled() && articles.length > 0;

  return {
    title: "دانش و راهنمای تأسیسات ساختمان",
    description: "راهنماهای کاربردی برای شناخت بهتر عملکرد تجهیزات، نگهداری مسئولانه و انتخاب مسیر درست پیش از هر اقدام فنی.",
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexing, follow: indexing },
    openGraph: {
      type: "website",
      title: "دانش و راهنمای تأسیسات ساختمان | دما گستر",
      description: "راهنماهای کاربردی برای شناخت بهتر سیستم‌های سرمایش، گرمایش و تأسیسات ساختمان.",
    },
  };
}

export default async function BlogPage() {
  const articles = await getPublicArticles();
  const count = articles.length;

  return (
    <>
      <div className="container page-wrap journal-page-v2">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "دانش و راهنما" }]} />
        <header className="journal-cover-v2">
          <div>
            <p className="eyebrow">DAMA GOSTAR <span>/ 06 — KNOWLEDGE</span></p>
            <h1>دانش فنی، برای تصمیم‌های روشن‌تر.</h1>
            <p>راهنماهایی برای فهم بهتر عملکرد تجهیزات، نگهداری مسئولانه و انتخاب مسیر درست پیش از هر اقدام فنی.</p>
          </div>
          <div className="journal-cover-side">
            <span>FIELD NOTES</span>
            <strong>{String(count).padStart(2, "0")}</strong>
            <small>KNOWLEDGE / JOURNAL</small>
          </div>
        </header>
        <section className="journal-library">
          <div className="journal-library-heading">
            <div>
              <p className="eyebrow">کتابخانه محتوایی / راهنماهای کاربردی</p>
              <h2>از نشانه‌ها تا تصمیم بهتر</h2>
            </div>
            <p>{count.toLocaleString("fa-IR")} مقاله منتشرشده</p>
          </div>
          {articles.length ? (
            <div className="journal-article-grid">
              {articles.map((article, index) => (
                <article className="journal-article-card" key={article.slug}>
                  <Link className="journal-article-link" href={"/blog/" + article.slug}>
                    <ArticleArtwork
                      tone={article.category?.slug?.includes("cool") ? "cooling" : article.category?.slug?.includes("heat") ? "heating" : article.category?.slug?.includes("vent") ? "ventilation" : "maintenance"}
                      index={String(index + 1).padStart(2, "0")}
                      compact
                    />
                    <div className="journal-article-copy">
                      <div className="journal-article-meta">
                        <span>{article.category?.name ?? "راهنمای فنی"}</span>
                        <span>{estimateReadingMinutes(article.content).toLocaleString("fa-IR")} دقیقه مطالعه</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p>{article.summary}</p>
                      <div className="journal-article-footer">
                        <time dateTime={article.published_at ?? undefined}>{formatPublishedDate(article.published_at)}</time>
                        <span aria-hidden="true">←</span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="portfolio-empty-v2">
              <div className="portfolio-empty-visual" aria-hidden="true"><span>DG</span><i /><b>EDITORIAL / REVIEW</b></div>
              <div className="portfolio-empty-copy">
                <p className="eyebrow">کتابخانه محتوایی / در انتظار انتشار</p>
                <h2>در حال حاضر مقاله‌ای برای نمایش در دسترس نیست.</h2>
                <p>مقاله‌ها پس از بررسی فنی، بازبینی تحریریه و تأیید محتوای نهایی در این بخش نمایش داده می‌شوند.</p>
                <Link className="button button-secondary" href="/contact">ارتباط با دما گستر</Link>
              </div>
            </div>
          )}
          <p className="journal-editorial-note">مطالب آموزشی جایگزین بازدید تخصصی، دستورالعمل سازنده یا الزامات ایمنی نیستند.</p>
        </section>
      </div>
      <section className="journal-footer-band">
        <div className="container">
          <div>
            <p className="eyebrow">NEED MORE INFORMATION?</p>
            <h2>اگر درباره وضعیت سیستم ساختمان خود پرسشی دارید، جزئیات را با ما در میان بگذارید.</h2>
          </div>
          <Link className="button button-light" href="/contact">ارتباط با دما گستر</Link>
        </div>
      </section>
    </>
  );
}

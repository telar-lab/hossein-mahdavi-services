import type { Metadata } from "next";
import Link from "next/link";
import { ArticleArtwork } from "@/components/article-artwork";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { articles } from "@/lib/articles";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";

const canonical = getCanonicalUrl("/blog");
const indexingEnabled = isPublicIndexingEnabled();

export const metadata: Metadata = {
  title: "دانش و راهنمای تأسیسات ساختمان",
  description: "راهنماهای کاربردی درباره نگهداری تأسیسات، سرمایش، گرمایش، تهویه و بهره‌وری انرژی ساختمان؛ با تأکید بر تصمیم‌گیری آگاهانه و ایمنی.",
  alternates: canonical ? { canonical } : undefined,
  robots: { index: indexingEnabled, follow: indexingEnabled },
  openGraph: {
    type: "website",
    title: "دانش و راهنمای تأسیسات ساختمان | دما گستر",
    description: "مجموعه‌ای از راهنماهای کاربردی برای شناخت بهتر سیستم‌های سرمایش، گرمایش و تأسیسات ساختمان.",
  },
};

export default function BlogPage() {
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
          <div className="journal-cover-side"><span>FIELD NOTES</span><strong>{String(articles.length).padStart(2, "0")}</strong><small>KNOWLEDGE / JOURNAL</small></div>
        </header>

        <section className="journal-library" aria-labelledby="journal-library-title">
          <div className="journal-library-heading">
            <div>
              <p className="eyebrow">کتابخانه محتوایی / راهنماهای کاربردی</p>
              <h2 id="journal-library-title">از نشانه‌ها تا تصمیم بهتر</h2>
            </div>
            <p>{articles.length.toLocaleString("fa-IR")} مقاله برای شروع یک بررسی آگاهانه</p>
          </div>
          <div className="journal-article-grid">
            {articles.map((article, index) => (
              <article className="journal-article-card" key={article.slug}>
                <Link className="journal-article-link" href={"/blog/" + article.slug} aria-label={"مطالعه مقاله: " + article.title}>
                  <ArticleArtwork tone={article.artwork} index={String(index + 1).padStart(2, "0")} compact />
                  <div className="journal-article-copy">
                    <div className="journal-article-meta">
                      <span>{article.category}</span>
                      <span>{article.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</span>
                    </div>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <div className="journal-article-footer">
                      <time dateTime={article.publishedAtISO}>{article.publishedAt}</time>
                      <span aria-hidden="true">←</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <p className="journal-editorial-note">این راهنماها برای آشنایی عمومی تدوین شده‌اند؛ شرایط هر ساختمان و هر دستگاه باید با مشخصات سازنده و بررسی تخصصی همان مورد تطبیق داده شود.</p>
        </section>
      </div>
      <section className="journal-footer-band">
        <div className="container">
          <div><p className="eyebrow">NEED MORE INFORMATION?</p><h2>اگر درباره وضعیت سیستم ساختمان خود پرسشی دارید، جزئیات را با ما در میان بگذارید.</h2></div>
          <Link className="button button-light" href="/contact">ارتباط با دما گستر</Link>
        </div>
      </section>
    </>
  );
}

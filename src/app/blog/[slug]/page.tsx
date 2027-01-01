import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import { estimateReadingMinutes, formatPublishedDate, getPublicArticle, getPublicArticles } from "@/lib/public-content";
import { getPublicSitePresentation } from "@/lib/public-content";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicArticle(slug);
  if (!article || "redirect_to" in article) return { title: "مطلب پیدا نشد", robots: { index: false, follow: false } };
  const canonical = getCanonicalUrl("/blog/" + article.slug);
  const indexing = isPublicIndexingEnabled();
  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.summary,
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexing, follow: indexing },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      publishedTime: article.published_at ? new Date(article.published_at).toISOString() : undefined,
      siteName: (await getPublicSitePresentation()).name,
      locale: "fa_IR",
    },
    twitter: { card: "summary", title: article.title, description: article.summary },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const [article, allArticles, siteInfo] = await Promise.all([getPublicArticle(slug), getPublicArticles(), getPublicSitePresentation()]);
  if (!article) notFound();
  if ("redirect_to" in article) redirect("/blog/" + article.redirect_to);
  const related = allArticles.filter((item) => item.slug !== article.slug).slice(0, 3);
  const readingMinutes = estimateReadingMinutes(article.content);
  const publishedDate = formatPublishedDate(article.published_at);

  return (
    <>
      <div className="container page-wrap article-page">
        <Breadcrumbs items={[
          { label: "خانه", href: "/" },
          { label: "دانش و راهنما", href: "/blog" },
          { label: article.title },
        ]} />
        <header className="article-cover">
          <div className="article-cover-copy">
            <p className="eyebrow">DAMA GOSTAR / FIELD GUIDE</p>
            <span className="article-category">{article.category?.name ?? "راهنمای فنی"}</span>
            <h1>{article.title}</h1>
            <p className="article-lead">{article.summary}</p>
            <div className="article-byline">
              {publishedDate ? <time dateTime={article.published_at ?? undefined}>{publishedDate}</time> : null}
              <span aria-hidden="true">•</span>
              <span>{readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</span>
              <span aria-hidden="true">•</span>
              <span>راهنمای آموزشی</span>
            </div>
          </div>
          <div className="article-artwork" aria-hidden="true"><span>DG</span></div>
        </header>
        <div className="article-reading-layout">
          <aside className="article-takeaways" aria-labelledby="article-summary-title">
            <p className="eyebrow">خلاصه مقاله</p>
            <h2 id="article-summary-title">درباره این راهنما</h2>
            <p>{article.summary}</p>
            <Link href="/contact" className="article-aside-link">پرسش درباره خدمات <span aria-hidden="true">←</span></Link>
          </aside>
          <article className="article-body">
            {/* The Laravel API sanitizes CMS rich text against its explicit allowlist before persistence and again on writes. */}
            <div className="article-section article-cms-content" dangerouslySetInnerHTML={{ __html: article.content }} />
          </article>
        </div>
        {related.length > 0 ? (
          <section className="article-related" aria-labelledby="article-related-title">
            <div className="article-related-heading">
              <div><p className="eyebrow">CONTINUE READING</p><h2 id="article-related-title">راهنماهای مرتبط</h2></div>
              <Link href="/blog">همه مقاله‌ها <span aria-hidden="true">←</span></Link>
            </div>
            <div className="article-related-grid">
              {related.map((item) => (
                <Link className="article-related-card" href={"/blog/" + item.slug} key={item.slug}>
                  <span>{item.category?.name ?? "راهنمای فنی"}</span><h3>{item.title}</h3>
                  <small>{estimateReadingMinutes(item.content).toLocaleString("fa-IR")} دقیقه مطالعه</small>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
      <section className="article-contact-band">
        <div className="container">
          <div><p className="eyebrow">A QUESTION ABOUT YOUR BUILDING?</p><h2>برای بررسی نیاز ساختمان، گفت‌وگو را از اطلاعات واقعی شروع کنید.</h2><p>شرح نشانه‌ها و نوع سیستم، به شروع یک گفت‌وگوی دقیق‌تر کمک می‌کند.</p></div>
          {siteInfo.phoneHref ? <a className="button button-light" href={siteInfo.phoneHref}>تماس با دما گستر</a> : null}
        </div>
      </section>
    </>
  );
}

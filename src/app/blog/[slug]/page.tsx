import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import {
  estimateReadingMinutes,
  formatPublishedDate,
  getPublicArticle,
  getPublicArticles,
  getPublicSitePresentation,
} from "@/lib/public-content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublicArticle(slug);

  if (!item || "redirect_to" in item) {
    return { title: "مطلب پیدا نشد", robots: { index: false, follow: false } };
  }

  const canonical = getCanonicalUrl("/blog/" + item.slug);
  const indexing = isPublicIndexingEnabled();

  return {
    title: item.seo_title || item.title,
    description: item.seo_description || item.summary,
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexing, follow: indexing },
    openGraph: {
      type: "article",
      title: item.title,
      description: item.summary,
      publishedTime: item.published_at ? new Date(item.published_at).toISOString() : undefined,
      siteName: (await getPublicSitePresentation()).name,
      locale: "fa_IR",
    },
    twitter: { card: "summary", title: item.title, description: item.summary },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const [item, all, site] = await Promise.all([
    getPublicArticle(slug),
    getPublicArticles(),
    getPublicSitePresentation(),
  ]);

  if (!item) notFound();
  if ("redirect_to" in item) redirect("/blog/" + item.redirect_to);

  const related = all.filter((article) => article.slug !== item.slug).slice(0, 3);
  const minutes = estimateReadingMinutes(item.content);
  const date = formatPublishedDate(item.published_at);

  return (
    <>
      <div className="container page-wrap article-page">
        <Breadcrumbs items={[
          { label: "خانه", href: "/" },
          { label: "دانش و راهنما", href: "/blog" },
          { label: item.title },
        ]} />
        <header className="article-cover">
          <div className="article-cover-copy">
            <p className="eyebrow">DAMA GOSTAR / FIELD GUIDE</p>
            <span className="article-category">{item.category?.name ?? "راهنمای فنی"}</span>
            <h1>{item.title}</h1>
            <p className="article-lead">{item.summary}</p>
            <div className="article-byline">
              {date ? <time dateTime={item.published_at ?? undefined}>{date}</time> : null}
              <span aria-hidden="true">•</span>
              <span>{minutes.toLocaleString("fa-IR")} دقیقه مطالعه</span>
              <span aria-hidden="true">•</span>
              <span>راهنمای آموزشی</span>
            </div>
          </div>
          <div className="article-artwork" aria-hidden="true"><span>DG</span></div>
        </header>
        <div className="article-reading-layout">
          <aside className="article-takeaways">
            <p className="eyebrow">خلاصه مقاله</p>
            <h2>درباره این راهنما</h2>
            <p>{item.summary}</p>
            <Link href="/contact" className="article-aside-link">پرسش درباره خدمات <span aria-hidden="true">←</span></Link>
          </aside>
          <article className="article-body">
            <div className="article-section article-cms-content" dangerouslySetInnerHTML={{ __html: item.content }} />
          </article>
        </div>
        {related.length ? (
          <section className="article-related">
            <div className="article-related-heading">
              <div><p className="eyebrow">CONTINUE READING</p><h2>راهنماهای مرتبط</h2></div>
              <Link href="/blog">همه مقاله‌ها</Link>
            </div>
            <div className="article-related-grid">
              {related.map((article) => (
                <Link className="article-related-card" href={"/blog/" + article.slug} key={article.slug}>
                  <span>{article.category?.name ?? "راهنمای فنی"}</span>
                  <h3>{article.title}</h3>
                  <small>{estimateReadingMinutes(article.content).toLocaleString("fa-IR")} دقیقه مطالعه</small>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
      <section className="article-contact-band">
        <div className="container">
          <div>
            <p className="eyebrow">A QUESTION ABOUT YOUR BUILDING?</p>
            <h2>برای بررسی نیاز ساختمان، گفت‌وگو را از اطلاعات واقعی شروع کنید.</h2>
            <p>شرح نشانه‌ها و نوع سیستم، به شروع یک گفت‌وگوی دقیق‌تر کمک می‌کند.</p>
          </div>
          {site.phoneHref ? <a className="button button-light" href={site.phoneHref}>تماس با دما گستر</a> : null}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleArtwork } from "@/components/article-artwork";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { articles, getArticleBySlug } from "@/lib/articles";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "مطلب پیدا نشد", robots: { index: false, follow: false } };

  const canonical = getCanonicalUrl("/blog/" + article.slug);
  const indexingEnabled = isPublicIndexingEnabled();
  return {
    title: article.title,
    description: article.excerpt,
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexingEnabled, follow: indexingEnabled },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: new Date(article.publishedAtISO).toISOString(),
      siteName: site.name,
      locale: "fa_IR",
    },
    twitter: { card: "summary", title: article.title, description: article.excerpt },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const index = articles.findIndex((item) => item.slug === article.slug);
  const related = articles.filter((item) => item.slug !== article.slug).slice(index > 4 ? 0 : 1, index > 4 ? 3 : 4);

  return (
    <>
      <div className="container page-wrap article-page">
        <Breadcrumbs items={[
          { label: "خانه", href: "/" },
          { label: "دانش و راهنما", href: "/blog" },
          { label: article.title }
        ]} />
        <header className="article-cover">
          <div className="article-cover-copy">
            <p className="eyebrow">DAMA GOSTAR / FIELD GUIDE</p>
            <span className="article-category">{article.category}</span>
            <h1>{article.title}</h1>
            <p className="article-lead">{article.lead}</p>
            <div className="article-byline">
              <time dateTime={article.publishedAtISO}>{article.publishedAt}</time>
              <span aria-hidden="true">•</span>
              <span>{article.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</span>
              <span aria-hidden="true">•</span>
              <span>راهنمای آموزشی</span>
            </div>
          </div>
          <ArticleArtwork tone={article.artwork} index={String(index + 1).padStart(2, "0")} />
        </header>

        <div className="article-reading-layout">
          <aside className="article-takeaways" aria-labelledby="article-takeaways-title">
            <p className="eyebrow">خلاصه کاربردی</p>
            <h2 id="article-takeaways-title">آنچه بهتر است بدانید</h2>
            <ul>{article.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
            <Link href="/contact" className="article-aside-link">پرسش درباره خدمات <span aria-hidden="true">←</span></Link>
          </aside>

          <article className="article-body">
            {article.sections.map((section) => (
              <section className="article-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets ? <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul> : null}
                {section.callout ? <blockquote className="article-callout">{section.callout}</blockquote> : null}
              </section>
            ))}
            <section className="article-sources" aria-labelledby="article-sources-title">
              <p className="eyebrow">مطالعه بیشتر</p>
              <h2 id="article-sources-title">منابع و مراجع فنی</h2>
              <p>برای تدوین این راهنما از منابع عمومی فنی زیر استفاده شده است. جزئیات اجرایی و الزامات هر پروژه باید با مشخصات سازنده و مقررات محل اجرا تطبیق داده شوند.</p>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">{source.label} <span>— {source.organization}</span></a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>

        <section className="article-related" aria-labelledby="article-related-title">
          <div className="article-related-heading">
            <div><p className="eyebrow">CONTINUE READING</p><h2 id="article-related-title">راهنماهای مرتبط</h2></div>
            <Link href="/blog">همه مقاله‌ها <span aria-hidden="true">←</span></Link>
          </div>
          <div className="article-related-grid">
            {related.map((item) => (
              <Link className="article-related-card" href={"/blog/" + item.slug} key={item.slug}>
                <span>{item.category}</span><h3>{item.title}</h3><small>{item.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</small>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <section className="article-contact-band">
        <div className="container">
          <div><p className="eyebrow">A QUESTION ABOUT YOUR BUILDING?</p><h2>برای بررسی نیاز ساختمان، گفت‌وگو را از اطلاعات واقعی شروع کنید.</h2><p>شرح نشانه‌ها و نوع سیستم، به شروع یک گفت‌وگوی دقیق‌تر کمک می‌کند.</p></div>
          <a className="button button-light" href={site.phoneHref}>تماس با دما گستر</a>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";
import { getPublicPortfolioItem, plainText } from "@/lib/public-content";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicPortfolioItem(slug);
  if (!project || "redirect_to" in project) return { title: "پروژه پیدا نشد", robots: { index: false, follow: false } };
  const canonical = getCanonicalUrl("/portfolio/" + project.slug);
  const indexing = isPublicIndexingEnabled();
  return {
    title: project.seo_title || project.title,
    description: project.seo_description || project.summary,
    alternates: canonical ? { canonical } : undefined,
    robots: { index: indexing, follow: indexing },
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getPublicPortfolioItem(slug);
  if (!project) notFound();
  if ("redirect_to" in project) permanentRedirect("/portfolio/" + project.redirect_to);

  return (
    <div className="container page-wrap portfolio-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "نمونه‌کارها", href: "/portfolio" }, { label: project.title }]} />
      <header className="portfolio-cover-v2">
        <div>
          <p className="eyebrow">DAMA GOSTAR / VERIFIED PROJECT</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          {project.project_date ? <small>{project.project_date}</small> : null}
        </div>
        <div className="portfolio-cover-index"><span>PROJECT</span><strong>DG</strong><small>{project.service?.title ?? "BUILDING SYSTEMS"}</small></div>
      </header>
      <article className="article-body">
        <section className="article-section"><h2>شرح پروژه</h2><p>{plainText(project.description)}</p></section>
      </article>
      <div className="empty-state-actions"><Link className="button button-secondary" href="/portfolio">بازگشت به نمونه‌کارها</Link></div>
    </div>
  );
}

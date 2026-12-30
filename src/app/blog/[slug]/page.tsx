import type {Metadata} from "next";
import Link from "next/link";
import {notFound,redirect} from "next/navigation";
import {Breadcrumbs} from "@/components/breadcrumbs";
import {getCanonicalUrl,isPublicIndexingEnabled} from "@/lib/site-origin";
import {estimateReadingMinutes,formatPublishedDate,getPublicArticle,getPublicArticles} from "@/lib/public-content";
import {getPublicSitePresentation} from "@/lib/public-content";
import {articles} from "@/lib/articles";
export const dynamic = "force-dynamic";
type Props={params:Promise<{slug:string}>;searchParams:Promise<{review?:string}>};
export async function generateMetadata({params,searchParams}:Props):Promise<Metadata>{
 const [{slug},q]=await Promise.all([params,searchParams]); const review=q.review==="1"; const draft=review?articles.find(x=>x.slug===slug):null; const item=review?null:await getPublicArticle(slug);
 if(review&&!draft)return {title:"مقاله پیدا نشد",robots:{index:false,follow:false}};
 if(!review&&(!item||"redirect_to" in item))return {title:"مطلب پیدا نشد",robots:{index:false,follow:false}};
 const canonical=getCanonicalUrl("/blog/"+slug);
 if(draft)return {title:draft.title,description:draft.excerpt,alternates:canonical?{canonical}:undefined,robots:{index:false,follow:false}};
 const indexing=isPublicIndexingEnabled();
 return {title:item!.seo_title||item!.title,description:item!.seo_description||item!.summary,alternates:canonical?{canonical}:undefined,robots:{index:indexing,follow:indexing},openGraph:{type:"article",title:item!.title,description:item!.summary,publishedTime:item!.published_at?new Date(item!.published_at).toISOString():undefined,siteName:(await getPublicSitePresentation()).name,locale:"fa_IR"},twitter:{card:"summary",title:item!.title,description:item!.summary}};
}
export default async function ArticleDetailPage({params,searchParams}:Props){
 const [{slug},q]=await Promise.all([params,searchParams]); const review=q.review==="1";
 if(review){
  const draft=articles.find(x=>x.slug===slug); if(!draft)notFound();
  return <div className="container page-wrap article-page"><Breadcrumbs items={[{label:"خانه",href:"/"},{label:"دانش و راهنما",href:"/blog?review=1"},{label:draft.title}]}/>
   <div className="content-review-banner" role="note"><strong>پیش‌نویس مقاله برای بررسی</strong><span>تاریخ انتشار یا تأیید فنی برای این نسخه ثبت نشده است.</span></div>
   <header className="article-cover"><div className="article-cover-copy"><p className="eyebrow">DAMA GOSTAR / EDITORIAL DRAFT</p><span className="article-category">{draft.category}</span><h1>{draft.title}</h1><p className="article-lead">{draft.excerpt}</p><div className="article-byline"><span>پیش‌نویس پیشنهادی</span><span aria-hidden="true">•</span><span>{draft.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</span></div></div><div className="article-artwork" aria-hidden="true"><span>DG</span></div></header>
   <div className="article-reading-layout"><aside className="article-takeaways"><p className="eyebrow">نکات کلیدی</p><h2>در این راهنما می‌خوانید</h2><ul>{draft.takeaways.map(x=><li key={x}>{x}</li>)}</ul><Link href="/services?review=1" className="article-aside-link">مشاهده خدمات پیشنهادی <span aria-hidden="true">←</span></Link></aside>
    <article className="article-body">{draft.sections.map(section=><section className="article-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map(p=><p key={p}>{p}</p>)}{section.bullets?.length?<ul>{section.bullets.map(x=><li key={x}>{x}</li>)}</ul>:null}{section.callout?<blockquote>{section.callout}</blockquote>:null}</section>)}
     <section className="article-section article-sources"><h2>منابع و مطالعه بیشتر</h2><ul>{draft.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} — {source.organization}</a></li>)}</ul></section>
    </article></div><div className="empty-state-actions"><Link className="button button-secondary" href="/blog?review=1">بازگشت به همه پیش‌نویس‌ها</Link></div>
  </div>;
 }
 const [item,all,site]=await Promise.all([getPublicArticle(slug),getPublicArticles(),getPublicSitePresentation()]);
 if(!item)notFound(); if("redirect_to" in item)redirect("/blog/"+item.redirect_to);
 const related=all.filter(x=>x.slug!==item.slug).slice(0,3); const mins=estimateReadingMinutes(item.content); const date=formatPublishedDate(item.published_at);
 return <><div className="container page-wrap article-page"><Breadcrumbs items={[{label:"خانه",href:"/"},{label:"دانش و راهنما",href:"/blog"},{label:item.title}]}/>
  <header className="article-cover"><div className="article-cover-copy"><p className="eyebrow">DAMA GOSTAR / FIELD GUIDE</p><span className="article-category">{item.category?.name??"راهنمای فنی"}</span><h1>{item.title}</h1><p className="article-lead">{item.summary}</p><div className="article-byline">{date?<time dateTime={item.published_at??undefined}>{date}</time>:null}<span aria-hidden="true">•</span><span>{mins.toLocaleString("fa-IR")} دقیقه مطالعه</span><span aria-hidden="true">•</span><span>راهنمای آموزشی</span></div></div><div className="article-artwork" aria-hidden="true"><span>DG</span></div></header>
  <div className="article-reading-layout"><aside className="article-takeaways"><p className="eyebrow">خلاصه مقاله</p><h2>درباره این راهنما</h2><p>{item.summary}</p><Link href="/contact" className="article-aside-link">پرسش درباره خدمات <span aria-hidden="true">←</span></Link></aside><article className="article-body"><div className="article-section article-cms-content" dangerouslySetInnerHTML={{__html:item.content}}/></article></div>
  {related.length?<section className="article-related"><div className="article-related-heading"><div><p className="eyebrow">CONTINUE READING</p><h2>راهنماهای مرتبط</h2></div><Link href="/blog">همه مقاله‌ها</Link></div><div className="article-related-grid">{related.map(x=><Link className="article-related-card" href={"/blog/"+x.slug} key={x.slug}><span>{x.category?.name??"راهنمای فنی"}</span><h3>{x.title}</h3><small>{estimateReadingMinutes(x.content).toLocaleString("fa-IR")} دقیقه مطالعه</small></Link>)}</div></section>:null}
 </div><section className="article-contact-band"><div className="container"><div><p className="eyebrow">A QUESTION ABOUT YOUR BUILDING?</p><h2>برای بررسی نیاز ساختمان، گفت‌وگو را از اطلاعات واقعی شروع کنید.</h2><p>شرح نشانه‌ها و نوع سیستم، به شروع یک گفت‌وگوی دقیق‌تر کمک می‌کند.</p></div>{site.phoneHref?<a className="button button-light" href={site.phoneHref}>تماس با دما گستر</a>:null}</div></section></>;
}

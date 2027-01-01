import type {Metadata} from "next";
import Link from "next/link";
import {notFound,permanentRedirect} from "next/navigation";
import {Breadcrumbs} from "@/components/breadcrumbs";
import {getCanonicalUrl,isPublicIndexingEnabled} from "@/lib/site-origin";
import {getPublicService,getPublicSitePresentation,plainText} from "@/lib/public-content";
import {serviceDrafts,type ServiceDraft} from "@/lib/services";
import {isEditorialReviewPreviewEnabled} from "@/lib/editorial-preview";
import type {PublicService} from "@/lib/public-content";
function isServiceDraft(value:ServiceDraft|PublicService):value is ServiceDraft{return "seoTitle" in value;}
export const dynamic = "force-dynamic";
type Props={params:Promise<{slug:string}>;searchParams:Promise<{review?:string}>};
export async function generateMetadata({params,searchParams}:Props):Promise<Metadata>{
 const [{slug},q]=await Promise.all([params,searchParams]); const reviewRequested=q.review==="1"; const review=reviewRequested&&isEditorialReviewPreviewEnabled();
 if(reviewRequested&&!review)return {title:"خدمت پیدا نشد",robots:{index:false,follow:false}};
 const service=review?serviceDrafts.find(x=>x.slug===slug):await getPublicService(slug);
 if(!service||"redirect_to" in service)return {title:"خدمت پیدا نشد",robots:{index:false,follow:false}};
 const canonical=getCanonicalUrl("/services/"+slug);
 const indexing=!review&&isPublicIndexingEnabled();
 return {title:isServiceDraft(service)?service.seoTitle:service.seo_title||service.title,description:isServiceDraft(service)?service.seoDescription:service.seo_description||plainText(service.summary||service.description).slice(0,160),alternates:canonical?{canonical}:undefined,robots:{index:indexing,follow:indexing}};
}
export default async function ServiceDetailPage({params,searchParams}:Props){
 const [{slug},q]=await Promise.all([params,searchParams]); const reviewRequested=q.review==="1"; const review=reviewRequested&&isEditorialReviewPreviewEnabled();
 if(reviewRequested&&!review)notFound();
 const [service,site]=await Promise.all([review?Promise.resolve(serviceDrafts.find(x=>x.slug===slug)??null):getPublicService(slug),getPublicSitePresentation()]);
 if(!service)notFound();
 if("redirect_to" in service)permanentRedirect("/services/"+service.redirect_to);
 const isDraft=isServiceDraft(service);
 return <div className="container page-wrap dg-services-page">
  <Breadcrumbs items={[{label:"خانه",href:"/"},{label:"خدمات",href:review?"/services?review=1":"/services"},{label:service.title}]}/>
  {isDraft?<div className="content-review-banner" role="note"><strong>پیش‌نویس پیشنهادی خدمت</strong><span>متن و دامنه این خدمت نیازمند بررسی و تأیید مالک و مشتری است.</span></div>:null}
  <header className="dg-services-intro"><p className="eyebrow">{typeof service.category==="string"?service.category:service.category?.name??"خدمات دما گستر"}</p><h1>{service.title}</h1><p>{service.summary}</p><div className="dg-services-intro-actions">{site.phoneHref?<a className="button button-primary" href={site.phoneHref}>تماس برای هماهنگی</a>:null}<Link className="dg-services-text-link" href={review?"/services?review=1":"/services"}>بازگشت به فهرست خدمات</Link></div></header>
  {isDraft?<><article className="article-body dg-service-detail-content">
   <section className="article-section"><h2>شرح خدمت</h2><p>{service.intro}</p></section>
   <section className="article-section"><h2>این خدمت برای چه نیازهایی مطرح می‌شود؟</h2><ul>{service.suitableFor.map(x=><li key={x}>{x}</li>)}</ul></section>
   <section className="article-section"><h2>دامنه پیشنهادی</h2><ul>{service.proposedScope.map(x=><li key={x}>{x}</li>)}</ul></section>
   <section className="article-section"><h2>محدودیت‌ها و ملاحظات</h2><ul>{service.boundaries.map(x=><li key={x}>{x}</li>)}</ul></section>
   <section className="article-section"><h2>برای شروع گفت‌وگو چه اطلاعاتی آماده کنیم؟</h2><ul>{service.preparation.map(x=><li key={x}>{x}</li>)}</ul></section>
   <section className="article-section"><h2>پرسش‌های متداول</h2>{service.faqs.map(x=><div className="dg-service-faq" key={x.question}><h3>{x.question}</h3><p>{x.answer}</p></div>)}</section>
  </article><section className="dg-services-disclaimer"><p className="eyebrow">پیشنهاد تحریریه</p><h2>این متن پس از تأیید دامنه واقعی خدمت نهایی می‌شود.</h2><p>هیچ قیمت، زمان پاسخ، ضمانت، برند یا محدوده جغرافیایی تأییدنشده‌ای در این معرفی فرض نشده است.</p></section></>:service.description?<article className="article-body dg-service-detail-content"><div className="article-section"><h2>درباره این خدمت</h2><p>{plainText(service.description)}</p></div></article>:null}
  {!isDraft?<section className="dg-services-disclaimer"><p className="eyebrow">بررسی درخواست</p><h2>شرایط هر درخواست جداگانه بررسی می‌شود.</h2><p>انتشار این معرفی به معنی تضمین امکان ارائه خدمت در هر محل یا برای هر مدل دستگاه نیست. برای هماهنگی اولیه تماس بگیرید.</p>{site.phoneHref?<a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>:null}</section>:null}
 </div>;
}

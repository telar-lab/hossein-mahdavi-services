import type { Metadata } from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {isEditorialReviewPreviewEnabled} from "@/lib/editorial-preview";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCanonicalUrl } from "@/lib/site-origin";
type Props={searchParams:Promise<{review?:string}>};
export async function generateMetadata():Promise<Metadata>{
 const canonical=getCanonicalUrl("/about");
 return {title:"درباره دما گستر",description:"معرفی پیشنهادی دما گستر در حوزه تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی.",alternates:canonical?{canonical}:undefined,robots:{index:false,follow:false}};
}
export default async function AboutPage({searchParams}:Props){
 const reviewRequested=(await searchParams).review==="1"; const review=reviewRequested&&isEditorialReviewPreviewEnabled();
 if(reviewRequested&&!review)notFound();
 return <div className="container page-wrap about-page-v2">
  <Breadcrumbs items={[{label:"خانه",href:"/"},{label:"درباره دما گستر"}]}/>
  {review?<>
   <div className="content-review-banner" role="note"><strong>پیش‌نویس پیشنهادی برای بررسی مالک و مشتری</strong><span>این متن هنوز تأیید نهایی و مجوز انتشار عمومی ندارد.</span></div>
   <header className="about-cover-v2"><p className="eyebrow">دما گستر <span>/ درباره ما</span></p><h1>مهندسی دمای مطلوب، آسایش پایدار.</h1><div className="about-cover-aside"><span className="about-aside-rule"/><p>دما گستر در حوزه تأسیسات ساختمانی و سیستم‌های سرمایشی و گرمایشی فعالیت می‌کند و بر ارائه خدمات اجرایی و فنی متناسب با نیاز واقعی ساختمان تمرکز دارد.</p></div></header>
   <section className="about-confirmation-v2"><div><p className="eyebrow">رویکرد کاری</p><h2>شناخت مسئله، پیش از انتخاب راهکار</h2></div><p>نوع ساختمان، شرایط محل، تجهیزات موجود و شیوه استفاده در انتخاب مسیر مناسب اهمیت دارند. به همین دلیل، بررسی نیاز و روشن‌کردن دامنه کار پیش از هر اقدام فنی در اولویت قرار می‌گیرد.</p></section>
   <section className="about-confirmation-v2"><div><p className="eyebrow">حوزه فعالیت</p><h2>سرمایش، گرمایش و تأسیسات مکانیکی ساختمان</h2></div><p>حوزه‌های پیشنهادی برای معرفی عمومی شامل نصب، سرویس و تعمیر کولرهای گازی اسپلیت و پنجره‌ای، سرویس کولرهای آبی، بررسی سیستم‌های گرمایشی و پکیج‌ها و بخش‌هایی از تأسیسات مکانیکی و لوله‌کشی ساختمان است. دامنه دقیق هر خدمت باید پیش از انتشار با مجموعه تأیید شود.</p></section>
   <section className="about-confirmation-v2"><div><p className="eyebrow">اصل شفافیت</p><h2>تعهد روشن، بدون ادعای اثبات‌نشده</h2></div><p>در معرفی دما گستر از درج سوابق، تعداد پروژه‌ها، گواهی‌نامه‌ها، نمایندگی برندها، ضمانت‌ها یا نتایج کمی تأییدنشده خودداری می‌شود. امکان ارائه هر خدمت با توجه به نوع درخواست و شرایط واقعی محل بررسی خواهد شد.</p><Link className="button button-primary" href="/contact">اطلاعات تماس</Link></section>
  </>:<>
   <header className="about-cover-v2"><p className="eyebrow">دما گستر <span>/ درباره ما</span></p><h1>اطلاعات معرفی مجموعه در حال تکمیل است.</h1><div className="about-cover-aside"><span className="about-aside-rule"/><p>شرح رسمی فعالیت، سوابق و اطلاعات تکمیلی پس از دریافت و تأیید نهایی از سوی مجموعه منتشر می‌شود.</p></div></header>
   <section className="about-confirmation-v2"><div><p className="eyebrow">ارتباط با دما گستر</p><h2>برای آشنایی با حوزه فعالیت، از صفحه خدمات بازدید کنید.</h2></div><p>این صفحه تا زمان تأیید متن معرفی و اطلاعات رسمی مجموعه، جزئیات تأییدنشده‌ای درباره سابقه، تیم، مجوزها یا توان اجرایی منتشر نمی‌کند.</p><Link className="button button-primary" href="/contact">اطلاعات تماس</Link></section>
  </>}
 </div>;
}

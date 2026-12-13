import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "خدمات تأسیسات ساختمانی، سرمایش و گرمایش",
  description: "آشنایی با خدمات دما گستر در زمینه نصب، سرویس و تعمیر کولر گازی، پکیج و تجهیزات سرمایشی و گرمایشی و تأسیسات ساختمانی.",
  alternates: getCanonicalUrl("/services") ? { canonical: getCanonicalUrl("/services") } : undefined,
  robots: { index: false, follow: true },
};

const services = [
  { id: "cooling", number: "01", label: "سرمایش ساختمان", title: "نصب، سرویس و تعمیر کولر گازی", description: "برای رسیدگی به کولر گازی و سیستم‌های سرمایشی، شرایط فضا، وضعیت نصب و نشانه‌های عملکرد دستگاه باید در نظر گرفته شود.", items: ["نصب و راه‌اندازی تجهیزات سرمایشی", "سرویس و نگهداری کولر گازی", "عیب‌یابی و تعمیرات مرتبط"], tone: "cool" },
  { id: "heating", number: "02", label: "گرمایش ساختمان", title: "نصب و رسیدگی به پکیج و تجهیزات گرمایشی", description: "تجهیزات گرمایشی متناسب با نوع ساختمان و شرایط استفاده انتخاب و نگهداری می‌شوند. نوع دستگاه و وضعیت فعلی آن، نقطه شروع بررسی است.", items: ["نصب و راه‌اندازی پکیج گرمایشی", "سرویس و نگهداری تجهیزات", "بررسی ایرادها و تعمیرات مرتبط"], tone: "warm" },
  { id: "building-installations", number: "03", label: "تأسیسات ساختمان", title: "لوله‌کشی و تأسیسات ساختمانی", description: "موضوعات مرتبط با لوله‌کشی و تأسیسات داخلی ساختمان با توجه به نوع بنا و نیاز مطرح‌شده بررسی می‌شوند.", items: ["لوله‌کشی ساختمان", "تأسیسات مکانیکی مرتبط با ساختمان", "بررسی نیاز و هماهنگی درباره دامنه کار"], tone: "systems" },
  { id: "maintenance-repair", number: "04", label: "سرویس و تعمیرات", title: "سرویس، عیب‌یابی و تعمیر تجهیزات", description: "شرح نشانه‌های مشکل، نوع دستگاه و شرایط استفاده کمک می‌کند موضوع اولیه روشن شود و درباره امکان ارائه خدمت هماهنگی انجام گیرد.", items: ["سرویس و نگهداری دوره‌ای", "عیب‌یابی تجهیزات سرمایشی و گرمایشی", "تعمیرات مرتبط با دستگاه‌های مورد پشتیبانی"], tone: "service" },
];

export default function ServicesPage() {
  return (
    <div className="container page-wrap dg-services-page">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات" }]} />
      <header className="dg-services-intro">
        <p className="eyebrow">دما گستر / خدمات ساختمانی</p>
        <h1>خدمات سرمایش، گرمایش و تأسیسات ساختمان</h1>
        <p>دما گستر در زمینه نصب، سرویس و تعمیر تجهیزات سرمایشی و گرمایشی و خدمات مرتبط با تأسیسات ساختمانی فعالیت می‌کند. برای بررسی هر درخواست، نوع دستگاه و شرایط ساختمان اهمیت دارد.</p>
        <a className="button button-primary" href={site.phoneHref}>برای هماهنگی تماس بگیرید</a>
      </header>

      <div className="dg-services-list">
        {services.map((service) => (
          <section className={`dg-service-row dg-service-${service.tone}`} id={service.id} key={service.id} aria-labelledby={`${service.id}-title`}>
            <div className="dg-service-row-meta"><span>{service.number}</span><small>{service.label}</small></div>
            <div className="dg-service-row-main">
              <h2 id={`${service.id}-title`}>{service.title}</h2>
              <p>{service.description}</p>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <a className="dg-service-contact" href={site.phoneHref}>تماس برای هماهنگی <span aria-hidden="true">←</span></a>
          </section>
        ))}
      </div>

      <section className="dg-services-note">
        <div><p className="eyebrow">شروع گفت‌وگو</p><h2>برای شناخت بهتر نیازتان، چند جزئیات ساده کافی است.</h2></div>
        <p>نوع دستگاه یا سیستم، شهر و محدوده ساختمان و شرح کوتاه مسئله را آماده کنید. درباره امکان ارائه خدمت و گام بعدی از طریق تماس هماهنگ می‌کنیم.</p>
      </section>
    </div>
  );
}

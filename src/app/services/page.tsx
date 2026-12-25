import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { site } from "@/lib/site";
import { getCanonicalUrl } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "خدمات سرمایش، گرمایش و تأسیسات ساختمانی | دما گستر",
  description: "آشنایی با حوزه‌های خدمات دما گستر در زمینه کولر گازی، تجهیزات گرمایشی، لوله‌کشی و تأسیسات ساختمان.",
  alternates: getCanonicalUrl("/services") ? { canonical: getCanonicalUrl("/services") } : undefined,
  robots: { index: false, follow: true },
};

const services = [
  {
    id: "cooling",
    number: "01",
    label: "سرمایش ساختمان",
    title: "کولر گازی و سیستم‌های سرمایشی",
    description: "حوزه سرمایش ساختمان در اطلاعات اولیه مجموعه ثبت شده است. شرح دقیق خدمات و شرایط پذیرش پس از تأیید فهرست نهایی منتشر می‌شود.",
    image: "/images/dg-cooling-home.svg",
    alt: "تصویر مفهومی از تجهیزات سرمایش یک فضای مسکونی",
    tone: "cool",
  },
  {
    id: "heating",
    number: "02",
    label: "گرمایش ساختمان",
    title: "پکیج و تجهیزات گرمایشی",
    description: "حوزه گرمایش ساختمان در اطلاعات اولیه مجموعه ثبت شده است. شرح دقیق خدمات و شرایط پذیرش پس از تأیید فهرست نهایی منتشر می‌شود.",
    image: "/images/dg-heating-home.svg",
    alt: "تصویر مفهومی از سیستم گرمایش یک ساختمان مسکونی",
    tone: "warm",
  },
  {
    id: "building-installations",
    number: "03",
    label: "تأسیسات ساختمان",
    title: "لوله‌کشی و تأسیسات ساختمانی",
    description: "حوزه تأسیسات ساختمانی در اطلاعات اولیه مجموعه ثبت شده است. شرح دقیق کارها و شرایط پذیرش پس از تأیید نهایی منتشر می‌شود.",
    image: "/images/dg-plumbing-building.svg",
    alt: "تصویر مفهومی از مسیر لوله‌کشی و تأسیسات داخلی ساختمان",
    tone: "systems",
  },
  {
    id: "maintenance-repair",
    number: "04",
    label: "سرویس و تعمیر",
    title: "رسیدگی به عملکرد تجهیزات",
    description: "حوزه سرویس و تعمیر تجهیزات در اطلاعات اولیه مجموعه ثبت شده است. دامنه دقیق خدمات پس از تأیید فهرست نهایی مشخص و منتشر می‌شود.",
    image: "/images/dg-home-systems.svg",
    alt: "نمای مفهومی از ارتباط تجهیزات سرمایش و گرمایش در ساختمان",
    tone: "service",
  },
];

const preparation = [
  "نوع دستگاه یا سیستم و در صورت امکان مدل آن",
  "شرح کوتاه نشانه یا کاری که مدنظر دارید",
  "شهر و محدوده ساختمان",
];

export default function ServicesPage() {
  return (
    <div className="container page-wrap dg-services-page">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "خدمات" }]} />

      <header className="dg-services-intro">
        <p className="eyebrow">دما گستر / خدمات ساختمانی</p>
        <h1>برای آسایش ساختمان، از کجا شروع کنیم؟</h1>
        <p>حوزه فعالیت دما گستر شامل خدمات مرتبط با سرمایش، گرمایش و تأسیسات ساختمانی است. مسیر مناسب به نوع دستگاه، شرایط ساختمان و نیاز واقعی شما بستگی دارد.</p>
        <div className="dg-services-intro-actions">
          <a className="button button-primary" href={site.phoneHref}>تماس برای هماهنگی</a>
          <a className="dg-services-text-link" href="#service-paths">مشاهده حوزه‌های خدمات <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <nav className="dg-services-index" aria-label="دسترسی سریع به حوزه‌های خدمات">
        <span>انتخاب موضوع</span>
        {services.map((service) => (
          <a href={`#${service.id}`} key={service.id}>{service.number} / {service.label}</a>
        ))}
      </nav>

      <div className="dg-services-editorial-list" id="service-paths">
        {services.map((service) => (
          <section className={`dg-services-feature dg-services-feature-${service.tone}`} id={service.id} key={service.id} aria-labelledby={`${service.id}-title`}>
            <div className="dg-services-feature-visual">
              <Image src={service.image} alt={service.alt} fill sizes="(max-width: 760px) 90vw, 42vw" />
              <span>{service.number} / BUILDING SERVICES</span>
            </div>
            <div className="dg-services-feature-copy">
              <p className="eyebrow">{service.label}</p>
              <h2 id={`${service.id}-title`}>{service.title}</h2>
              <p>{service.description}</p>
              <a className="dg-service-contact" href={site.phoneHref}>برای این موضوع تماس بگیرید <span aria-hidden="true">←</span></a>
            </div>
          </section>
        ))}
      </div>

      <section className="dg-services-process" aria-labelledby="services-process-title">
        <div>
          <p className="eyebrow">پیش از تماس</p>
          <h2 id="services-process-title">چه اطلاعاتی گفت‌وگو را دقیق‌تر می‌کند؟</h2>
          <p>لازم نیست از قبل علت مشکل را بدانید. همین اطلاعات اولیه برای شروع گفت‌وگو کافی است.</p>
        </div>
        <ol>{preparation.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>

      <section className="dg-services-disclaimer" aria-labelledby="services-disclaimer-title">
        <p className="eyebrow">شفافیت در ارائه خدمت</p>
        <h2 id="services-disclaimer-title">این صفحه، حوزه‌های کلی فعالیت را معرفی می‌کند.</h2>
        <p>فهرست دقیق خدمات، شرایط پذیرش، محدوده پوشش و جزئیات اجرایی تا زمان تأیید نهایی مجموعه منتشر نمی‌شوند. این صفحه به‌تنهایی به معنی پذیرش قطعی هر درخواست یا امکان ارائه خدمت در هر محل نیست.</p>
        <a className="button button-primary" href={site.phoneHref}>تماس با دما گستر</a>
      </section>
    </div>
  );
}

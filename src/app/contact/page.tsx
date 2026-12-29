import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getPublicSitePresentation } from "@/lib/public-content";
import { getCanonicalUrl, isPublicIndexingEnabled } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "تماس با دما گستر",
  alternates: getCanonicalUrl("/contact") ? { canonical: getCanonicalUrl("/contact") } : undefined,
  robots: { index: isPublicIndexingEnabled(), follow: isPublicIndexingEnabled() },
};

export default async function ContactPage() {
  const siteInfo = await getPublicSitePresentation();
  const intakeEnabled = process.env.NEXT_PUBLIC_REQUEST_INTAKE_ENABLED === "true";
  return (
    <div className="container page-wrap contact-page-v2">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "تماس با ما" }]} />
      <header className="contact-cover-v2">
        <div>
          <p className="eyebrow">DAMA GOSTAR <span>/ 04 — CONTACT</span></p>
          <h1>از نیاز ساختمان‌تان بگویید.</h1>
          <p>برای دریافت اطلاعات و بررسی اولیه موضوع، از راه ارتباطی تأییدشده زیر با مجموعه تماس بگیرید.</p>
        </div>
        <div className="contact-cover-stamp" aria-hidden="true"><span>DG</span><strong>04</strong><small>LET’S TALK</small></div>
      </header>

      <section className="contact-direct-v2" aria-label="اطلاعات تماس">
        <div className="contact-direct-label"><span>01</span><p>ارتباط تلفنی</p></div>
        <div className="contact-direct-main">
          <p>برای شروع گفت‌وگو و مطرح‌کردن نیاز خود تماس بگیرید.</p>
          {siteInfo.phoneHref && siteInfo.phone ? <a href={siteInfo.phoneHref} dir="ltr">{siteInfo.phone}</a> : <p>راه ارتباطی تلفنی در حال حاضر اعلام نشده است.</p>}
        </div>
        {siteInfo.phoneHref ? <a className="contact-direct-action" href={siteInfo.phoneHref} aria-label="تماس تلفنی با دما گستر">تماس <span aria-hidden="true">↗</span></a> : null}
      </section>

      <section className="contact-details-v2">
        <article>
          <span className="contact-detail-index">02 / AVAILABILITY</span>
          <h2>ساعات پاسخ‌گویی</h2>
          <p>{siteInfo.hours}</p>
          <small>زمان پاسخ‌گویی بر اساس روزهای کاری و به‌جز تعطیلات اعلام‌شده است.</small>
        </article>
        <article>
          <span className="contact-detail-index">03 / BEFORE CALL</span>
          <h2>پیش از تماس</h2>
          <p>شرح کوتاهی از موضوع، نوع سیستم و شرایط کلی ساختمان را آماده کنید.</p>
          <small>اطلاعات اولیه کمک می‌کند گفت‌وگو دقیق‌تر و هدفمندتر پیش برود.</small>
        </article>
      </section>

      {(siteInfo.email || siteInfo.address || siteInfo.whatsappUrl || siteInfo.serviceAreas.length || siteInfo.socialLinks.length) ? (
        <section className="contact-details-v2" aria-label="سایر اطلاعات عمومی مجموعه">
          {siteInfo.email ? <article><span className="contact-detail-index">04 / EMAIL</span><h2>ایمیل</h2><a href={"mailto:" + siteInfo.email}>{siteInfo.email}</a></article> : null}
          {siteInfo.address ? <article><span className="contact-detail-index">05 / ADDRESS</span><h2>نشانی عمومی</h2><p>{siteInfo.address}</p></article> : null}
          {siteInfo.whatsappUrl ? <article><span className="contact-detail-index">06 / WHATSAPP</span><h2>واتساپ</h2><a href={siteInfo.whatsappUrl} rel="noopener noreferrer">ارتباط در واتساپ</a></article> : null}
          {siteInfo.serviceAreas.length ? <article><span className="contact-detail-index">07 / SERVICE AREAS</span><h2>محدوده‌های اعلام‌شده</h2><p>{siteInfo.serviceAreas.join("، ")}</p></article> : null}
          {siteInfo.socialLinks.length ? <article><span className="contact-detail-index">08 / SOCIAL</span><h2>شبکه‌های اجتماعی</h2>{siteInfo.socialLinks.map((item) => <p key={item.platform}><a href={item.url} rel="noopener noreferrer">{item.platform}</a></p>)}</article> : null}
        </section>
      ) : null}

      <section className="contact-request-v2">
        <div><p className="eyebrow">درخواست خدمات</p><h2>ترجیح می‌دهید موضوع را مکتوب مطرح کنید؟</h2></div>
        <p>{intakeEnabled ? "می‌توانید اطلاعات اولیه درخواست را از طریق فرم امن ثبت کنید." : "ثبت آنلاین درخواست تا تکمیل زیرساخت امن دریافت و نگهداری اطلاعات فعال نیست."}</p>
        <Link className="button button-secondary" href="/request-service">{intakeEnabled ? "ثبت درخواست خدمات" : "اطلاع از وضعیت فعال‌سازی فرم"}</Link>
      </section>
    </div>
  );
}

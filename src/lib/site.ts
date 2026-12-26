export const site = {
  name: "دما گستر",
  phone: "09054945338",
  phoneHref: "tel:09054945338",
  hours: "۰۸:۰۰ تا ۲۰:۰۰، روزهای کاری به‌جز تعطیلات",
  description:
    "دما گستر بر سیستم‌های سرمایش و گرمایش ساختمان و تجهیزات مکانیکی مرتبط تمرکز دارد. برای اطلاع از امکان ارائه خدمت، با مجموعه تماس بگیرید.",
} as const;

export const navigation = [
  { href: "/", label: "خانه" },
  { href: "/services", label: "خدمات" },
  { href: "/portfolio", label: "نمونه‌کارها" },
  { href: "/blog", label: "دانش و راهنما" },
  { href: "/about", label: "درباره دما گستر" },
  { href: "/contact", label: "تماس" },
] as const;

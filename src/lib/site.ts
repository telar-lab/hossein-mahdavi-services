export const site = {
  name: "دما گستر",
  tagline: "مهندسی دمای مطلوب، آسایش پایدار.",
  phone: "09054945338",
  phoneHref: "tel:09054945338",
  hours: "۰۸:۰۰ تا ۲۰:۰۰، روزهای کاری به‌جز تعطیلات",
  serviceAreas: ["ساری", "قائم‌شهر", "نکا", "بهشهر", "بابل", "جویبار", "مناطق نزدیک ساری"],
  description:
    "خدمات تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی؛ نصب، راه‌اندازی، سرویس، عیب‌یابی و تعمیر تخصصی تجهیزات مرتبط.",
} as const;

export const navigation = [
  { href: "/", label: "خانه" },
  { href: "/services", label: "خدمات" },
  { href: "/portfolio", label: "نمونه‌کارها" },
  { href: "/blog", label: "مقالات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
] as const;

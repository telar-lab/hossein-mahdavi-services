export const site = {
  name: "دما گستر",
  phone: "09054945338",
  phoneHref: "tel:09054945338",
  hours: "۰۸:۰۰ تا ۲۰:۰۰، روزهای کاری به‌جز تعطیلات",
  description:
    "فعالیت دما گستر در حوزه تأسیسات مکانیکی ساختمان و سیستم‌های سرمایشی و گرمایشی است. نوع و امکان ارائه خدمت پس از بررسی نیاز و هماهنگی مشخص می‌شود.",
} as const;

export const navigation = [
  { href: "/", label: "خانه" },
  { href: "/services", label: "خدمات" },
  { href: "/portfolio", label: "نمونه‌کارها" },
  { href: "/blog", label: "مقالات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
] as const;

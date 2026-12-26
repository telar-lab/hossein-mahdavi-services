import Link from "next/link";

export default function NotFound() {
  return <div className="container page-wrap"><div className="empty-state"><h1>صفحه پیدا نشد</h1><p>نشانی واردشده معتبر نیست یا صفحه جابه‌جا شده است.</p><Link className="button button-primary" href="/">بازگشت به خانه</Link></div></div>;
}

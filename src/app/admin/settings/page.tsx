"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type Settings = {
  business_name: string;
  short_description: string | null;
  primary_phone: string | null;
  business_email: string | null;
  address: string | null;
  address_city: string | null;
  address_is_public: boolean;
  whatsapp_enabled: boolean;
  whatsapp_phone: string | null;
};
const initial: Settings = {
  business_name: "Dama Gostar", short_description: "", primary_phone: "",
  business_email: "", address: "", address_city: "", address_is_public: false,
  whatsapp_enabled: false, whatsapp_phone: "",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState<Settings>(initial);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi<{ data: Settings }>("/admin/settings")
      .then((response) => setForm({ ...initial, ...response.data }))
      .catch((reason) => setError(errorMessage(reason)));
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setSuccess("");
    try {
      const response = await adminApi<{ data: Settings }>("/admin/settings", {
        method: "PATCH", body: JSON.stringify(form),
      });
      setForm({ ...initial, ...response.data });
      setSuccess("تنظیمات ذخیره شد.");
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }

  return <>
    <header className="admin-page-head"><div><h1>تنظیمات کسب‌وکار</h1><p>اطلاعات عمومی و کانال‌های تماس قابل انتشار.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
    <section className="admin-card"><form className="admin-form" onSubmit={save}>
      <div className="admin-field"><label htmlFor="business-name">نام کسب‌وکار</label><input id="business-name" className="admin-input" value={form.business_name ?? ""} onChange={(e) => setForm({ ...form, business_name: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="business-phone">تلفن عمومی</label><input id="business-phone" className="admin-input" dir="ltr" value={form.primary_phone ?? ""} onChange={(e) => setForm({ ...form, primary_phone: e.target.value })} /></div>
      <div className="admin-field"><label htmlFor="business-email">ایمیل عمومی</label><input id="business-email" className="admin-input" type="email" dir="ltr" value={form.business_email ?? ""} onChange={(e) => setForm({ ...form, business_email: e.target.value })} /></div>
      <div className="admin-field"><label htmlFor="business-short">معرفی کوتاه</label><input id="business-short" className="admin-input" value={form.short_description ?? ""} onChange={(e) => setForm({ ...form, short_description: e.target.value })} /></div>
      <div className="admin-field admin-field-full"><label htmlFor="business-address">نشانی</label><input id="business-address" className="admin-input" value={form.address ?? ""} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
      <div className="admin-field"><label htmlFor="business-city">شهر</label><input id="business-city" className="admin-input" value={form.address_city ?? ""} onChange={(e) => setForm({ ...form, address_city: e.target.value })} /></div>
      <div className="admin-field"><label htmlFor="whatsapp-phone">شماره واتساپ (E.164)</label><input id="whatsapp-phone" className="admin-input" dir="ltr" value={form.whatsapp_phone ?? ""} onChange={(e) => setForm({ ...form, whatsapp_phone: e.target.value })} /></div>
      <div className="admin-field admin-field-full"><label><input type="checkbox" checked={form.address_is_public} onChange={(e) => setForm({ ...form, address_is_public: e.target.checked })} /> نشانی برای عموم قابل مشاهده باشد</label></div>
      <div className="admin-field admin-field-full"><label><input type="checkbox" checked={form.whatsapp_enabled} onChange={(e) => setForm({ ...form, whatsapp_enabled: e.target.checked })} /> لینک واتساپ فعال باشد</label></div>
      <div className="admin-field-full"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : "ذخیره تنظیمات"}</button></div>
    </form></section>
    <p className="admin-muted" style={{ marginTop: 12 }}>نشانی فقط با فعال‌سازی صریح نمایش داده می‌شود. رسانه و لوگو تا تکمیل زیرساخت ذخیره‌سازی خصوصی قابل تنظیم نیست.</p>
  </>;
}

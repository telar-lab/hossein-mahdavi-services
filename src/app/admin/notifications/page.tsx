"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type NotificationSettings = { provider: string | null; connection_state: string; global_enabled: boolean; environment: string; event_rules: unknown[] };
type Recipient = { id: string; label: string; masked_phone: string; verified: boolean; enabled: boolean; event_keys: string[] };
type Notice = { id: string; event_key: string; request_reference: string; recipient_masked: string; status: string; attempt_count: number; created_at: string };

export default function AdminNotificationsPage() {
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [label, setLabel] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const load = useCallback(async () => {
    try {
      const results = await Promise.all([
        adminApi<{ data: NotificationSettings }>("/admin/notification-settings"),
        adminApi<{ data: Recipient[] }>("/admin/notification-recipients"),
        adminApi<{ data: Notice[] }>("/admin/notifications?per_page=20"),
      ]);
      setSettings(results[0].data);
      setRecipients(results[1].data);
      setNotices(results[2].data);
      setError("");
    } catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function addRecipient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setStatus("");
    try {
      await adminApi("/admin/notification-recipients", { method: "POST", body: JSON.stringify({ label, phone }) });
      setLabel(""); setPhone("");
      setStatus("گیرنده به‌صورت تأییدنشده ثبت شد؛ تا اتصال ارائه‌دهنده، پیام تأیید ارسال نمی‌شود.");
      await load();
    } catch (reason) { setError(errorMessage(reason)); }
  }

  async function testConnection() {
    try {
      const response = await adminApi<{ data: { connected: boolean } }>("/admin/notification-settings/test-connection", { method: "POST" });
      setStatus(response.data.connected ? "اتصال برقرار است." : "ارائه‌دهنده هنوز پیکربندی نشده است.");
    } catch (reason) { setError(errorMessage(reason)); }
  }

  return <>
    <header className="admin-page-head"><div><h1>اعلان‌ها و پیامک</h1><p>وضعیت پیکربندی، گیرندگان داخلی و تاریخچه اعلان‌های تراکنشی.</p></div><button className="admin-button admin-button-secondary" onClick={() => void load()}>به‌روزرسانی</button></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {status ? <div className="admin-alert" role="status">{status}</div> : null}
    <div className="admin-grid">
      <div className="admin-stat"><span>ارائه‌دهنده</span><strong style={{ fontSize: 18 }}>{settings?.provider ?? "انتخاب نشده"}</strong></div>
      <div className="admin-stat"><span>وضعیت اتصال</span><strong style={{ fontSize: 18 }}>{settings?.connection_state ?? "—"}</strong></div>
      <div className="admin-stat"><span>ارسال سراسری</span><strong style={{ fontSize: 18 }}>{settings?.global_enabled ? "فعال" : "متوقف"}</strong></div>
      <div className="admin-stat"><span>محیط</span><strong style={{ fontSize: 18 }}>{settings?.environment ?? "—"}</strong></div>
    </div>
    <section className="admin-card">
      <div className="admin-page-head"><div><h2>کنترل اتصال</h2><p>آزمون وضعیت پیکربندی؛ این عملیات پیامک ارسال نمی‌کند.</p></div><button className="admin-button" onClick={() => void testConnection()}>بررسی اتصال</button></div>
      <div className="admin-alert">ارسال واقعی، تأیید شماره، Retry و Resend تا ثبت حساب، خط، قالب و تأیید زیرساخت در وضعیت توقف امن باقی می‌مانند.</div>
    </section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>گیرندگان هشدار داخلی</h2>
      <form className="admin-form" onSubmit={addRecipient}>
        <div className="admin-field"><label htmlFor="recipient-label">عنوان گیرنده</label><input id="recipient-label" className="admin-input" value={label} onChange={(e) => setLabel(e.target.value)} required /></div>
        <div className="admin-field"><label htmlFor="recipient-phone">شماره تلفن</label><input id="recipient-phone" className="admin-input" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} required /></div>
        <div className="admin-field-full"><button className="admin-button">ثبت گیرنده (بدون ارسال تأیید)</button></div>
      </form>
      <div className="admin-table-wrap" style={{ marginTop: 18 }}><table className="admin-table"><thead><tr><th>عنوان</th><th>شماره پوشانده‌شده</th><th>تأیید</th><th>فعال</th><th>رویدادها</th></tr></thead><tbody>
        {recipients.map((item) => <tr key={item.id}><td>{item.label}</td><td dir="ltr">{item.masked_phone}</td><td>{item.verified ? "تأییدشده" : "در انتظار"}</td><td>{item.enabled ? "بله" : "خیر"}</td><td>{item.event_keys.join("، ") || "—"}</td></tr>)}
      </tbody></table>{recipients.length === 0 ? <div className="admin-empty">گیرنده‌ای ثبت نشده است.</div> : null}</div>
    </section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>تاریخچه اعلان‌ها</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>رویداد</th><th>کد درخواست</th><th>گیرنده</th><th>وضعیت</th><th>تلاش</th></tr></thead><tbody>
      {notices.map((item) => <tr key={item.id}><td>{item.event_key}</td><td dir="ltr">{item.request_reference}</td><td dir="ltr">{item.recipient_masked}</td><td>{item.status}</td><td>{item.attempt_count}</td></tr>)}
    </tbody></table>{notices.length === 0 ? <div className="admin-empty">هنوز اعلانی ثبت نشده است.</div> : null}</div></section>
  </>;
}

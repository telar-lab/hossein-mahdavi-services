"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ServiceItem = { id: string; title: string; slug: string; summary: string | null; status: string; is_active: boolean };
type ServiceDetail = ServiceItem & { description: string };
const empty = { title: "", slug: "", summary: "", description: "" };

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: ServiceItem[] }>("/admin/services?per_page=50"); setItems(response.data); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function edit(id: string) {
    setError(""); setSuccess("");
    try {
      const response = await adminApi<{ data: ServiceDetail }>("/admin/services/" + id);
      setEditingId(id);
      setForm({ title: response.data.title, slug: response.data.slug, summary: response.data.summary ?? "", description: response.data.description });
    } catch (reason) { setError(errorMessage(reason)); }
  }
  function cancelEdit() {
    setEditingId(null); setForm(empty); setError(""); setSuccess("");
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setSuccess("");
    try {
      const path = editingId ? "/admin/services/" + editingId : "/admin/services";
      await adminApi(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(form) });
      setForm(empty); setEditingId(null);
      setSuccess(editingId ? "تغییرات خدمت ذخیره شد." : "خدمت به‌صورت پیش‌نویس ایجاد شد.");
      await load();
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }
  async function publish(id: string) {
    try { await adminApi("/admin/services/" + id + "/publish", { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  async function lifecycle(id: string, action: "unpublish" | "archive") {
    const message = action === "archive" ? "این مورد بایگانی شود؟" : "این مورد از انتشار خارج شود؟";
    if (!window.confirm(message)) return;
    try { await adminApi("/admin/services/" + id + "/" + action, { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  async function activate(item: ServiceItem) {
    try { await adminApi("/admin/services/" + item.id + "/activation", { method: "PATCH", body: JSON.stringify({ is_active: !item.is_active }) }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }

  return <>
    <header className="admin-page-head"><div><h1>مدیریت خدمات</h1><p>ایجاد، ویرایش، انتشار و فعال‌سازی مستقل خدمات.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
    <section className="admin-card admin-stack">
      <h2>{editingId ? "ویرایش خدمت" : "افزودن خدمت"}</h2>
      <form className="admin-form" onSubmit={save}>
        <div className="admin-field"><label htmlFor="service-title">عنوان</label><input id="service-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="admin-field"><label htmlFor="service-slug">شناسه نشانی (Slug)</label><input id="service-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
        <div className="admin-field admin-field-full"><label htmlFor="service-summary">خلاصه</label><input id="service-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
        <div className="admin-field admin-field-full"><label htmlFor="service-description">توضیحات (HTML محدود و پاک‌سازی‌شده)</label><textarea id="service-description" className="admin-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
        <div className="admin-field-full admin-actions"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : editingId ? "ذخیره تغییرات" : "ذخیره پیش‌نویس"}</button>{editingId ? <button className="admin-button admin-button-secondary" type="button" onClick={cancelEdit}>لغو ویرایش</button> : null}</div>
      </form>
    </section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>فهرست خدمات</h2><div className="admin-table-wrap"><table className="admin-table">
      <thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>فعال</th><th>عملیات</th></tr></thead>
      <tbody>{items.map((item) => <tr key={item.id}><td>{item.title}</td><td dir="ltr">{item.slug}</td><td><span className="admin-badge">{item.status}</span></td><td>{item.is_active ? "بله" : "خیر"}</td><td><div className="admin-actions"><button className="admin-button admin-button-secondary" type="button" onClick={() => void edit(item.id)} aria-label={"ویرایش " + item.title}>ویرایش</button>{item.status !== "published" && item.status !== "archived" ? <button className="admin-button" type="button" onClick={() => void publish(item.id)}>انتشار</button> : null}{item.status === "published" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "unpublish")}>لغو انتشار</button> : null}{item.status !== "archived" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "archive")}>بایگانی</button> : null}{item.status !== "archived" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void activate(item)}>{item.is_active ? "غیرفعال‌سازی" : "فعال‌سازی"}</button> : null}</div></td></tr>)}</tbody>
    </table>{items.length === 0 ? <div className="admin-empty">هنوز خدمتی ثبت نشده است.</div> : null}</div></section>
  </>;
}

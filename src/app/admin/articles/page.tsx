"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ArticleItem = { id: string; title: string; slug: string; status: string; published_at: string | null };
type ArticleDetail = ArticleItem & { summary: string | null; content: string | null };
const empty = { title: "", slug: "", summary: "", content: "" };

export default function AdminArticlesPage() {
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: ArticleItem[] }>("/admin/articles?per_page=50"); setItems(response.data); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);
  async function edit(id: string) {
    setError(""); setSuccess("");
    try {
      const response = await adminApi<{ data: ArticleDetail }>("/admin/articles/" + id);
      setEditingId(id);
      setForm({ title: response.data.title, slug: response.data.slug, summary: response.data.summary ?? "", content: response.data.content ?? "" });
    } catch (reason) { setError(errorMessage(reason)); }
  }
  function cancelEdit() { setEditingId(null); setForm(empty); setError(""); setSuccess(""); }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setSuccess("");
    try {
      const path = editingId ? "/admin/articles/" + editingId : "/admin/articles";
      await adminApi(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(form) });
      setForm(empty); setEditingId(null);
      setSuccess(editingId ? "تغییرات مقاله ذخیره شد." : "مقاله به‌صورت پیش‌نویس ایجاد شد.");
      await load();
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }
  async function publish(id: string) {
    try { await adminApi("/admin/articles/" + id + "/publish", { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  async function lifecycle(id: string, action: "unpublish" | "archive") {
    const message = action === "archive" ? "این مقاله بایگانی شود؟" : "این مقاله از انتشار خارج شود؟";
    if (!window.confirm(message)) return;
    try { await adminApi("/admin/articles/" + id + "/" + action, { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  return <>
    <header className="admin-page-head"><div><h1>مقالات و راهنما</h1><p>مدیریت محتوای آموزشی و چرخه انتشار.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
    <section className="admin-card"><h2>{editingId ? "ویرایش مقاله" : "مقاله جدید"}</h2><form className="admin-form" onSubmit={save}>
      <div className="admin-field"><label htmlFor="article-title">عنوان</label><input id="article-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="article-slug">Slug</label><input id="article-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
      <div className="admin-field admin-field-full"><label htmlFor="article-summary">خلاصه</label><input id="article-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
      <div className="admin-field admin-field-full"><label htmlFor="article-content">متن مقاله (HTML محدود و پاک‌سازی‌شده)</label><textarea id="article-content" className="admin-textarea" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
      <div className="admin-field-full admin-actions"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : editingId ? "ذخیره تغییرات" : "ذخیره پیش‌نویس"}</button>{editingId ? <button className="admin-button admin-button-secondary" type="button" onClick={cancelEdit}>لغو ویرایش</button> : null}</div>
    </form></section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>فهرست مقالات</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>
      {items.map((item) => <tr key={item.id}><td>{item.title}</td><td dir="ltr">{item.slug}</td><td><span className="admin-badge">{item.status}</span></td><td><div className="admin-actions"><button className="admin-button admin-button-secondary" type="button" onClick={() => void edit(item.id)} aria-label={"ویرایش " + item.title}>ویرایش</button>{item.status === "draft" ? <button className="admin-button" type="button" onClick={() => void publish(item.id)}>انتشار</button> : null}{item.status === "published" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "unpublish")}>لغو انتشار</button> : null}{item.status !== "archived" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "archive")}>بایگانی</button> : null}</div></td></tr>)}
    </tbody></table>{items.length === 0 ? <div className="admin-empty">مقاله‌ای ثبت نشده است.</div> : null}</div></section>
  </>;
}

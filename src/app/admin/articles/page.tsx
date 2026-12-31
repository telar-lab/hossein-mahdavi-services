"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type PublicationReviewState = {
  revision_hash: string | null;
  technical_approved_for_current_revision: boolean;
  editorial_approved_for_current_revision: boolean;
};

type ArticleItem = {
  id: string;
  title: string;
  slug: string;
  status: string;
  published_at: string | null;
  publication_review?: PublicationReviewState;
};

type ArticleDetail = ArticleItem & { summary: string | null; content: string | null };

type PublicationReview = {
  id: string;
  review_type: "technical" | "editorial";
  reviewer_user_id: string;
  reviewed_revision_hash: string;
  reviewer_qualification: string | null;
  outcome: "approved" | "changes_required" | "rejected" | "withdrawn";
  notes: string | null;
  created_at: string;
};

type AdminIdentity = { id: string };

const empty = { title: "", slug: "", summary: "", content: "" };

function reviewOutcomeLabel(outcome: PublicationReview["outcome"]): string {
  return {
    approved: "تأیید",
    changes_required: "نیازمند اصلاح",
    rejected: "رد شده",
    withdrawn: "پس‌گرفته‌شده",
  }[outcome];
}

function reviewTypeLabel(type: PublicationReview["review_type"]): string {
  return type === "technical" ? "بررسی فنی" : "تأیید تحریریه";
}

function formatReviewDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tehran" }).format(date);
}

export default function AdminArticlesPage() {
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [identity, setIdentity] = useState<AdminIdentity | null>(null);
  const [reviewArticle, setReviewArticle] = useState<ArticleDetail | null>(null);
  const [reviewHistory, setReviewHistory] = useState<PublicationReview[]>([]);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewSaving, setReviewSaving] = useState(false);
  const [technicalQualification, setTechnicalQualification] = useState("");
  const [technicalOutcome, setTechnicalOutcome] = useState<"approved" | "changes_required">("approved");
  const [technicalNotes, setTechnicalNotes] = useState("");
  const [editorialOutcome, setEditorialOutcome] = useState<"approved" | "rejected">("approved");
  const [editorialNotes, setEditorialNotes] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await adminApi<{ data: ArticleItem[] }>("/admin/articles?per_page=50");
      setItems(response.data);
      setError("");
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }, []);

  useEffect(() => { void Promise.resolve().then(load); }, [load]);
  useEffect(() => {
    void Promise.resolve()
      .then(() => adminApi<{ data: AdminIdentity }>("/auth/me"))
      .then((response) => setIdentity(response.data))
      .catch((reason: unknown) => setError(errorMessage(reason)));
  }, []);

  async function openReview(id: string) {
    setReviewLoading(true);
    setError("");
    try {
      const [article, history] = await Promise.all([
        adminApi<{ data: ArticleDetail }>("/admin/articles/" + id),
        adminApi<{ data: PublicationReview[] }>("/admin/articles/" + id + "/publication-reviews"),
      ]);
      setReviewArticle(article.data);
      setReviewHistory(history.data);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewLoading(false);
    }
  }

  async function edit(id: string) {
    setError("");
    setSuccess("");
    try {
      const response = await adminApi<{ data: ArticleDetail }>("/admin/articles/" + id);
      setEditingId(id);
      setForm({
        title: response.data.title,
        slug: response.data.slug,
        summary: response.data.summary ?? "",
        content: response.data.content ?? "",
      });
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(empty);
    setError("");
    setSuccess("");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    const currentId = editingId;
    try {
      const path = editingId ? "/admin/articles/" + editingId : "/admin/articles";
      await adminApi(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(form) });
      setForm(empty);
      setEditingId(null);
      setSuccess(currentId ? "تغییرات ذخیره شد؛ تأییدهای نسخه قبلی دیگر معتبر نیستند." : "مقاله به‌صورت پیش‌نویس ایجاد شد.");
      await load();
      if (currentId && reviewArticle?.id === currentId) await openReview(currentId);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setSaving(false);
    }
  }

  async function publish(id: string) {
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + id + "/publish", { method: "POST" });
      setSuccess("درخواست انتشار ثبت شد.");
      await load();
      if (reviewArticle?.id === id) await openReview(id);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  async function lifecycle(id: string, action: "unpublish" | "archive") {
    const message = action === "archive" ? "این مقاله بایگانی شود؟" : "این مقاله از انتشار خارج شود؟";
    if (!window.confirm(message)) return;
    try {
      await adminApi("/admin/articles/" + id + "/" + action, { method: "POST" });
      await load();
      if (reviewArticle?.id === id) await openReview(id);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  async function submitTechnicalReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reviewArticle) return;
    setReviewSaving(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + reviewArticle.id + "/technical-review", {
        method: "POST",
        body: JSON.stringify({
          outcome: technicalOutcome,
          reviewer_qualification: technicalQualification,
          notes: technicalNotes,
        }),
      });
      setTechnicalQualification("");
      setTechnicalNotes("");
      setSuccess("تصمیم فنی برای نسخه فعلی ثبت شد.");
      await Promise.all([load(), openReview(reviewArticle.id)]);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewSaving(false);
    }
  }

  async function submitEditorialApproval(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reviewArticle) return;
    setReviewSaving(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + reviewArticle.id + "/editorial-approval", {
        method: "POST",
        body: JSON.stringify({ outcome: editorialOutcome, notes: editorialNotes }),
      });
      setEditorialNotes("");
      setSuccess("تصمیم تحریریه برای نسخه فعلی ثبت شد.");
      await Promise.all([load(), openReview(reviewArticle.id)]);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewSaving(false);
    }
  }

  async function withdrawTechnicalReview(review: PublicationReview) {
    if (!reviewArticle) return;
    if (!window.confirm("تأیید فنی خود را برای این نسخه پس می‌گیرید؟")) return;
    setReviewSaving(true);
    setError("");
    try {
      await adminApi("/admin/articles/" + reviewArticle.id + "/technical-review/" + review.id + "/withdraw", {
        method: "POST",
        body: JSON.stringify({ notes: "تأیید توسط صادرکننده پس گرفته شد." }),
      });
      setSuccess("رویداد پس‌گرفتن تأیید ثبت شد.");
      await Promise.all([load(), openReview(reviewArticle.id)]);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewSaving(false);
    }
  }

  function canWithdraw(review: PublicationReview): boolean {
    const latest = reviewHistory.find((item) =>
      item.review_type === "technical" && item.reviewed_revision_hash === review.reviewed_revision_hash
    );
    return review.review_type === "technical"
      && review.outcome === "approved"
      && review.reviewer_user_id === identity?.id
      && latest?.id === review.id;
  }

  return <>
    <header className="admin-page-head">
      <div><h1>مقالات و راهنما</h1><p>مدیریت محتوا با تأیید فنی و تحریریه مستقل برای هر نسخه.</p></div>
    </header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}

    <section className="admin-card">
      <h2>{editingId ? "ویرایش مقاله" : "مقاله جدید"}</h2>
      <form className="admin-form" onSubmit={save}>
        <div className="admin-field"><label htmlFor="article-title">عنوان</label><input id="article-title" className="admin-input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required /></div>
        <div className="admin-field"><label htmlFor="article-slug">Slug</label><input id="article-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} required /></div>
        <div className="admin-field admin-field-full"><label htmlFor="article-summary">خلاصه</label><input id="article-summary" className="admin-input" value={form.summary} onChange={(event) => setForm({ ...form, summary: event.target.value })} /></div>
        <div className="admin-field admin-field-full"><label htmlFor="article-content">متن مقاله (HTML محدود و پاک‌سازی‌شده)</label><textarea id="article-content" className="admin-textarea" value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} /></div>
        <div className="admin-field-full admin-actions">
          <button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : editingId ? "ذخیره تغییرات" : "ذخیره پیش‌نویس"}</button>
          {editingId ? <button className="admin-button admin-button-secondary" type="button" onClick={cancelEdit}>لغو ویرایش</button> : null}
        </div>
      </form>
    </section>

    <section className="admin-card" style={{ marginTop: 18 }}>
      <h2>فهرست مقالات</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت انتشار</th><th>تأییدها</th><th>عملیات</th></tr></thead>
          <tbody>
            {items.map((item) => {
              const technical = item.publication_review?.technical_approved_for_current_revision === true;
              const editorial = item.publication_review?.editorial_approved_for_current_revision === true;
              const canPublish = technical && editorial;
              return <tr key={item.id}>
                <td>{item.title}</td>
                <td dir="ltr">{item.slug}</td>
                <td><span className="admin-badge">{item.status}</span></td>
                <td>
                  <div className="admin-muted">{technical ? "تأیید فنی نسخه جاری" : "در انتظار تأیید فنی"}</div>
                  <div className="admin-muted">{editorial ? "تأیید تحریریه نسخه جاری" : "در انتظار تأیید تحریریه"}</div>
                </td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-button admin-button-secondary" type="button" onClick={() => void edit(item.id)} aria-label={"ویرایش " + item.title}>ویرایش</button>
                    <button className="admin-button admin-button-secondary" type="button" onClick={() => void openReview(item.id)}>کنترل انتشار</button>
                    {item.status === "draft" ? (
                      <button className="admin-button" type="button" onClick={() => void publish(item.id)} disabled={!canPublish} title={!canPublish ? "انتشار پس از تأیید فنی و تحریریه نسخه جاری فعال می‌شود." : undefined}>انتشار</button>
                    ) : null}
                    {item.status === "published" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "unpublish")}>لغو انتشار</button> : null}
                    {item.status !== "archived" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "archive")}>بایگانی</button> : null}
                  </div>
                </td>
              </tr>;
            })}
          </tbody>
        </table>
        {items.length === 0 ? <div className="admin-empty">مقاله‌ای ثبت نشده است.</div> : null}
      </div>
    </section>

    <section className="admin-card" style={{ marginTop: 18 }}>
      <div className="admin-page-head">
        <div><h2>کنترل انتشار و تاریخچه تأیید</h2><p>تأییدها به هش نسخه فعلی مقاله متصل‌اند؛ ویرایش محتوای اصلی تأییدهای قبلی را نامعتبر می‌کند.</p></div>
      </div>
      {reviewArticle ? (
        <>
          <div className="admin-review-summary">
            <strong>{reviewArticle.title}</strong>
            <p dir="ltr">Revision: {reviewArticle.publication_review?.revision_hash?.slice(0, 16) ?? "—"}</p>
            <p>{reviewArticle.publication_review?.technical_approved_for_current_revision ? "تأیید فنی نسخه جاری ثبت شده است." : "تأیید فنی نسخه جاری موجود نیست."}</p>
            <p>{reviewArticle.publication_review?.editorial_approved_for_current_revision ? "تأیید تحریریه نسخه جاری ثبت شده است." : "تأیید تحریریه نسخه جاری موجود نیست."}</p>
          </div>
          <p className="admin-muted">ثبت تصمیم فقط برای شناسه‌های مجازِ تنظیم‌شده در Backend امکان‌پذیر است. اگر سیاست صلاحیت بازبین یا اختیار تحریریه تصویب و پیکربندی نشده باشد، Backend درخواست را رد می‌کند.</p>
          <div className="admin-form" style={{ marginTop: 16 }}>
            <form onSubmit={submitTechnicalReview}>
              <h3>بررسی فنی</h3>
              <div className="admin-field admin-field-full">
                <label htmlFor="technical-qualification">شرح صلاحیت فنی بازبین طبق سیاست مصوب</label>
                <textarea id="technical-qualification" className="admin-textarea" minLength={20} maxLength={2000} required value={technicalQualification} onChange={(event) => setTechnicalQualification(event.target.value)} />
              </div>
              <div className="admin-field">
                <label htmlFor="technical-outcome">نتیجه بررسی فنی</label>
                <select id="technical-outcome" className="admin-input" value={technicalOutcome} onChange={(event) => setTechnicalOutcome(event.target.value as "approved" | "changes_required")}>
                  <option value="approved">تأیید فنی</option>
                  <option value="changes_required">نیازمند اصلاح</option>
                </select>
              </div>
              <div className="admin-field admin-field-full">
                <label htmlFor="technical-notes">یادداشت بررسی</label>
                <textarea id="technical-notes" className="admin-textarea" value={technicalNotes} onChange={(event) => setTechnicalNotes(event.target.value)} />
              </div>
              <button className="admin-button" disabled={reviewSaving || technicalQualification.trim().length < 20}>ثبت تصمیم فنی</button>
            </form>
            <form onSubmit={submitEditorialApproval}>
              <h3>تأیید تحریریه</h3>
              <div className="admin-field">
                <label htmlFor="editorial-outcome">نتیجه بازبینی</label>
                <select id="editorial-outcome" className="admin-input" value={editorialOutcome} onChange={(event) => setEditorialOutcome(event.target.value as "approved" | "rejected")}>
                  <option value="approved">تأیید تحریریه</option>
                  <option value="rejected">رد / نیازمند بازبینی</option>
                </select>
              </div>
              <div className="admin-field admin-field-full">
                <label htmlFor="editorial-notes">یادداشت تحریریه</label>
                <textarea id="editorial-notes" className="admin-textarea" value={editorialNotes} onChange={(event) => setEditorialNotes(event.target.value)} />
              </div>
              <button className="admin-button" disabled={reviewSaving}>ثبت تصمیم تحریریه</button>
            </form>
          </div>
          <div style={{ marginTop: 22 }}>
            <h3>تاریخچه تغییرناپذیر تصمیم‌ها</h3>
            {reviewLoading ? <p className="admin-muted">در حال دریافت تاریخچه…</p> : null}
            {reviewHistory.length ? (
              <ol className="admin-review-history">
                {reviewHistory.map((review) => (
                  <li key={review.id}>
                    <div className="admin-actions">
                      <strong>{reviewTypeLabel(review.review_type)} / {reviewOutcomeLabel(review.outcome)}</strong>
                      <time>{formatReviewDate(review.created_at)}</time>
                    </div>
                    <p className="admin-muted">بازبین/تأییدکننده: {review.reviewer_user_id} · نسخه: <span dir="ltr">{review.reviewed_revision_hash.slice(0, 16)}</span></p>
                    {review.reviewer_qualification ? <p>{review.reviewer_qualification}</p> : null}
                    {review.notes ? <p>{review.notes}</p> : null}
                    {canWithdraw(review) ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void withdrawTechnicalReview(review)} disabled={reviewSaving}>پس‌گرفتن تأیید فنی من</button> : null}
                  </li>
                ))}
              </ol>
            ) : <p className="admin-empty">هنوز رویدادی برای این مقاله ثبت نشده است.</p>}
          </div>
        </>
      ) : (
        <p className="admin-empty">{reviewLoading ? "در حال دریافت مقاله…" : "برای مشاهده وضعیت و تاریخچه، «کنترل انتشار» را در ردیف مقاله انتخاب کنید."}</p>
      )}
    </section>
  </>;
}

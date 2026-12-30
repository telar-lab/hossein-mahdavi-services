"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { adminApi, errorMessage } from "@/lib/admin-api";

type RequestStatus = "new" | "reviewing" | "contact_needed" | "in_progress" | "completed" | "cancelled";
type RequestDetail = {
  id: string; request_reference: string; full_name: string; phone: string; service_id: string;
  service_title: string; city: string; area: string; address: string | null; description: string | null;
  preferred_contact_time: string | null; status: RequestStatus; created_at: string;
};
type HistoryEvent = {
  id: string; old_status: RequestStatus | null; new_status: RequestStatus; actor_type: string;
  actor_user_id: string | null; actor_label_snapshot: string; note: string | null; created_at: string;
};
type Pagination = { page: number; per_page: number; total: number; last_page: number };

const statusLabels: Record<RequestStatus, string> = {
  new: "جدید", reviewing: "در حال بررسی", contact_needed: "نیازمند تماس",
  in_progress: "در حال انجام", completed: "تکمیل‌شده", cancelled: "لغوشده",
};
const allowedTransitions: Record<RequestStatus, RequestStatus[]> = {
  new: ["reviewing", "cancelled"],
  reviewing: ["contact_needed", "in_progress", "cancelled"],
  contact_needed: ["reviewing", "in_progress", "cancelled"],
  in_progress: ["contact_needed", "completed", "cancelled"],
  completed: [], cancelled: [],
};

function formatDate(value: string | null): string {
  if (!value) return "ثبت نشده";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("fa-IR");
}
function statusLabel(status: RequestStatus | null): string {
  return status ? statusLabels[status] : "ثبت اولیه";
}
function preferredTimeLabel(value: string | null): string {
  if (!value) return "ثبت نشده";
  const labels: Record<string, string> = { morning: "صبح", midday: "ظهر", afternoon: "عصر" };
  return labels[value] ?? "ثبت نشده";
}

export default function AdminRequestDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [detail, setDetail] = useState<RequestDetail | null>(null);
  const [history, setHistory] = useState<HistoryEvent[]>([]);
  const [historyPagination, setHistoryPagination] = useState<Pagination>({ page: 1, per_page: 20, total: 0, last_page: 1 });
  const [selectedStatus, setSelectedStatus] = useState<RequestStatus | "">("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [detailError, setDetailError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [historyRetry, setHistoryRetry] = useState<{ page: number; append: boolean } | null>(null);
  const [success, setSuccess] = useState("");

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setDetailError("");
    try {
      const response = await adminApi<{ data: RequestDetail }>("/admin/service-requests/" + encodeURIComponent(id));
      setDetail(response.data);
      setSelectedStatus("");
    } catch (reason) {
      setDetailError(errorMessage(reason));
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadHistory = useCallback(async (page = 1, append = false) => {
    setLoadingHistory(true);
    setHistoryError("");
    setHistoryRetry(null);
    try {
      const response = await adminApi<{ data: HistoryEvent[]; meta: { pagination: Pagination } }>(
        "/admin/service-requests/" + encodeURIComponent(id) + "/history?page=" + page + "&per_page=20",
      );
      setHistory((current) => append ? [...current, ...response.data] : response.data);
      setHistoryPagination(response.meta.pagination);
    } catch (reason) {
      setHistoryError(errorMessage(reason));
      setHistoryRetry({ page, append });
    } finally {
      setLoadingHistory(false);
    }
  }, [id]);

  const load = useCallback(async () => {
    setError("");
    await Promise.all([loadDetail(), loadHistory(1, false)]);
  }, [loadDetail, loadHistory]);

  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function saveStatus() {
    if (!detail || !selectedStatus || !allowedTransitions[detail.status].includes(selectedStatus)) return;
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/service-requests/" + encodeURIComponent(id) + "/status", {
        method: "PATCH", body: JSON.stringify({ status: selectedStatus, note: note.trim() || null }),
      });
      setNote("");
      setSelectedStatus("");
      setSuccess("وضعیت درخواست و رویداد تاریخچه با موفقیت ثبت شد.");
      await Promise.all([loadDetail(), loadHistory(1, false)]);
    } catch (reason) {
      setError(errorMessage(reason));
      await loadDetail().catch(() => undefined);
      await loadHistory(1, false);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <section className="admin-card admin-empty" role="status">در حال دریافت جزئیات درخواست…</section>;
  if (!detail) return (
    <>
      <div className="admin-alert admin-alert-error" role="alert">{detailError || "درخواست موردنظر پیدا نشد یا دسترسی به آن امکان‌پذیر نیست."}</div>
      {detailError ? <button className="admin-button" type="button" onClick={() => void loadDetail()} disabled={loading}>{loading ? "در حال تلاش دوباره…" : "تلاش دوباره برای دریافت جزئیات"}</button> : null}
      <Link className="admin-button admin-button-secondary" href="/admin/requests">بازگشت به فهرست درخواست‌ها</Link>
    </>
  );

  const transitions = allowedTransitions[detail.status];
  return (
    <>
      <header className="admin-page-head">
        <div>
          <p className="admin-request-breadcrumb"><Link href="/admin/requests">درخواست‌های مشتریان</Link> / جزئیات</p>
          <h1>جزئیات درخواست</h1>
          <p dir="ltr" className="admin-request-reference">{detail.request_reference}</p>
        </div>
        <Link className="admin-button admin-button-secondary" href="/admin/requests">بازگشت به فهرست</Link>
      </header>

      {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
      {detailError ? (
        <div className="admin-alert admin-alert-error" role="alert">
          <p>{detailError}</p>
          <button className="admin-button admin-button-secondary" type="button" onClick={() => void loadDetail()} disabled={loading}>
            {loading ? "در حال تلاش دوباره…" : "تلاش دوباره برای دریافت جزئیات"}
          </button>
        </div>
      ) : null}
      {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}

      <section className="admin-card admin-request-detail-card">
        <div className="admin-request-detail-heading">
          <div><h2>{detail.full_name}</h2><p dir="ltr"><bdi>{detail.phone}</bdi></p></div>
          <span className="admin-badge">{statusLabels[detail.status]}</span>
        </div>
        <dl className="admin-request-detail-grid">
          <div><dt>خدمت ثبت‌شده</dt><dd>{detail.service_title}</dd></div>
          <div><dt>شهر</dt><dd>{detail.city || "ثبت نشده"}</dd></div>
          <div><dt>منطقه</dt><dd>{detail.area || "ثبت نشده"}</dd></div>
          <div><dt>تاریخ ثبت</dt><dd>{formatDate(detail.created_at)}</dd></div>
          <div><dt>نشانی دقیق</dt><dd>{detail.address || "ثبت نشده"}</dd></div>
          <div><dt>زمان تماس ترجیحی</dt><dd>{preferredTimeLabel(detail.preferred_contact_time)}</dd></div>
          <div className="admin-request-detail-full"><dt>توضیحات مشتری</dt><dd className="admin-request-description">{detail.description || "توضیحی ثبت نشده است."}</dd></div>
        </dl>
      </section>

      <section className="admin-card admin-request-status-card">
        <h2>به‌روزرسانی وضعیت</h2>
        {transitions.length > 0 ? (
          <div className="admin-request-status-form">
            <div className="admin-field">
              <label htmlFor="request-next-status">وضعیت بعدی</label>
              <select id="request-next-status" className="admin-select" value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value as RequestStatus | "")}>
                <option value="">انتخاب وضعیت مجاز</option>
                {transitions.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
              </select>
            </div>
            <div className="admin-field">
              <label htmlFor="request-status-note">یادداشت این رویداد (اختیاری)</label>
              <textarea id="request-status-note" className="admin-textarea" value={note} onChange={(event) => setNote(event.target.value)} placeholder="فقط به همین تغییر وضعیت پیوست می‌شود." />
            </div>
            <div className="admin-actions"><button className="admin-button" type="button" onClick={() => void saveStatus()} disabled={saving || !selectedStatus}>{saving ? "در حال ثبت…" : "ثبت تغییر وضعیت"}</button></div>
          </div>
        ) : <p className="admin-muted">این وضعیت نهایی است و تغییر وضعیت دیگری برای آن تعریف نشده است.</p>}
      </section>

      <section className="admin-card admin-request-history-card">
        <div className="admin-request-results-head"><h2>تاریخچه تغییر وضعیت</h2><span className="admin-muted">{historyPagination.total} رویداد</span></div>
        {loadingHistory && history.length === 0 ? <div className="admin-empty" role="status">در حال دریافت تاریخچه…</div> : null}
        {historyError ? (
          <div className="admin-alert admin-alert-error" role="alert">
            <p>{historyError}</p>
            <button className="admin-button admin-button-secondary" type="button" onClick={() => historyRetry && void loadHistory(historyRetry.page, historyRetry.append)} disabled={loadingHistory || !historyRetry}>
              {loadingHistory ? "در حال تلاش دوباره…" : "تلاش دوباره برای دریافت تاریخچه"}
            </button>
          </div>
        ) : null}
        {!loadingHistory && !historyError && history.length === 0 ? <div className="admin-empty">رویدادی برای نمایش وجود ندارد.</div> : null}
        {history.length > 0 ? (
          <ol className="admin-request-timeline">
            {history.map((event) => (
              <li key={event.id}>
                <div className="admin-request-timeline-marker" aria-hidden="true" />
                <div className="admin-request-timeline-content">
                  <div className="admin-request-timeline-head">
                    <strong>{statusLabel(event.old_status)} <span aria-hidden="true">←</span> {statusLabel(event.new_status)}</strong>
                    <time dateTime={event.created_at}>{formatDate(event.created_at)}</time>
                  </div>
                  <p>{event.actor_label_snapshot || (event.actor_type === "system" ? "سامانه" : "مدیر")}</p>
                  {event.note ? <blockquote>{event.note}</blockquote> : null}
                </div>
              </li>
            ))}
          </ol>
        ) : null}
        {historyPagination.page < historyPagination.last_page && !historyError ? (
          <button className="admin-button admin-button-secondary" type="button" onClick={() => void loadHistory(historyPagination.page + 1, true)} disabled={loadingHistory}>
            {loadingHistory ? "در حال دریافت…" : "نمایش رویدادهای قدیمی‌تر"}
          </button>
        ) : null}
      </section>
    </>
  );
}

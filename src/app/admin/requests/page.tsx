"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { adminApi, errorMessage } from "@/lib/admin-api";

type RequestStatus = "new" | "reviewing" | "contact_needed" | "in_progress" | "completed" | "cancelled";
type RequestRow = {
  id: string;
  request_reference: string;
  full_name: string;
  phone: string;
  service_id: string;
  service_title: string;
  city: string;
  area: string;
  status: RequestStatus;
  created_at: string;
};
type ServiceOption = { id: string; title: string };
type Pagination = { page: number; per_page: number; total: number; last_page: number };
type Filters = {
  search: string;
  status: string;
  service_id: string;
  created_from: string;
  created_to: string;
  sort_by: "created_at" | "full_name" | "status";
  sort_direction: "asc" | "desc";
};

const statusLabels: Record<RequestStatus, string> = {
  new: "جدید",
  reviewing: "در حال بررسی",
  contact_needed: "نیازمند تماس",
  in_progress: "در حال انجام",
  completed: "تکمیل‌شده",
  cancelled: "لغوشده",
};

const allowedTransitions: Record<RequestStatus, RequestStatus[]> = {
  new: ["reviewing", "cancelled"],
  reviewing: ["contact_needed", "in_progress", "cancelled"],
  contact_needed: ["reviewing", "in_progress", "cancelled"],
  in_progress: ["contact_needed", "completed", "cancelled"],
  completed: [],
  cancelled: [],
};

const initialFilters: Filters = {
  search: "",
  status: "",
  service_id: "",
  created_from: "",
  created_to: "",
  sort_by: "created_at",
  sort_direction: "desc",
};

function normalizeSearchTerm(value: string): string {
  return value.trim()
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
}

function nextDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + 1));
  return date.toISOString().slice(0, 10);
}

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("fa-IR");
}

function apiQuery(filters: Filters, page: number, perPage: number): string {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("per_page", String(perPage));
  if (filters.search.trim()) params.set("search", normalizeSearchTerm(filters.search));
  if (filters.status) params.set("status", filters.status);
  if (filters.service_id) params.set("service_id", filters.service_id);
  if (filters.created_from) params.set("created_from", filters.created_from);
  // API treats created_to as an exclusive boundary; the UI date is inclusive.
  if (filters.created_to) params.set("created_to", nextDate(filters.created_to));
  params.set("sort_by", filters.sort_by);
  params.set("sort_direction", filters.sort_direction);
  return params.toString();
}

function urlQuery(filters: Filters, page: number, perPage: number): string {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.status) params.set("status", filters.status);
  if (filters.service_id) params.set("service_id", filters.service_id);
  if (filters.created_from) params.set("created_from", filters.created_from);
  if (filters.created_to) params.set("created_to", filters.created_to);
  params.set("sort_by", filters.sort_by);
  params.set("sort_direction", filters.sort_direction);
  params.set("page", String(page));
  params.set("per_page", String(perPage));
  return params.toString();
}

function readFilters(params: URLSearchParams): Filters {
  const sortBy = params.get("sort_by");
  const sortDirection = params.get("sort_direction");
  const status = params.get("status") ?? "";
  const serviceId = params.get("service_id") ?? "";
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  return {
    search: params.get("search") ?? "",
    status: ["new", "reviewing", "contact_needed", "in_progress", "completed", "cancelled"].includes(status) ? status : "",
    service_id: /^\d+$/.test(serviceId) ? serviceId : "",
    created_from: datePattern.test(params.get("created_from") ?? "") ? params.get("created_from") ?? "" : "",
    created_to: datePattern.test(params.get("created_to") ?? "") ? params.get("created_to") ?? "" : "",
    sort_by: sortBy === "full_name" || sortBy === "status" ? sortBy : "created_at",
    sort_direction: sortDirection === "asc" ? "asc" : "desc",
  };
}

export default function AdminRequestsPage() {
  const [items, setItems] = useState<RequestRow[]>([]);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [draftFilters, setDraftFilters] = useState<Filters>(initialFilters);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, per_page: 10, total: 0, last_page: 1 });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const historyInitialized = useRef(false);
  const skipHistoryPush = useRef(false);
  const requestVersion = useRef(0);

  useEffect(() => () => {
    requestVersion.current += 1;
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => {
      const params = new URLSearchParams(window.location.search);
      const initial = readFilters(params);
      const initialPage = Math.max(1, Number(params.get("page")) || 1);
      const requestedPerPage = Number(params.get("per_page")) || 10;
      const initialPerPage = [10, 25, 50].includes(requestedPerPage) ? requestedPerPage : 10;
      setFilters(initial);
      setDraftFilters(initial);
      setPage(initialPage);
      setPerPage(initialPerPage);
      setReady(true);
    });
  }, []);

  const load = useCallback(async () => {
    const version = ++requestVersion.current;
    setLoading(true);
    setError("");
    try {
      const response = await adminApi<{ data: RequestRow[]; meta: { pagination: Pagination } }>(
        "/admin/service-requests?" + apiQuery(filters, page, perPage),
      );
      if (version !== requestVersion.current) return;
      setItems(response.data);
      setPagination(response.meta.pagination);
      if (page > response.meta.pagination.last_page && response.meta.pagination.last_page > 0) {
        setPage(response.meta.pagination.last_page);
      }
    } catch (reason) {
      if (version === requestVersion.current) setError(errorMessage(reason));
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, [filters, page, perPage]);

  useEffect(() => {
    if (ready) void Promise.resolve().then(load);
  }, [ready, load]);

  useEffect(() => {
    if (!ready) return;
    const query = urlQuery(filters, page, perPage);
    const nextUrl = window.location.pathname + "?" + query;
    if (!historyInitialized.current || skipHistoryPush.current) {
      window.history.replaceState(null, "", nextUrl);
      historyInitialized.current = true;
      skipHistoryPush.current = false;
      return;
    }
    window.history.pushState(null, "", nextUrl);
  }, [ready, filters, page, perPage]);

  useEffect(() => {
    function restoreFromHistory() {
      const params = new URLSearchParams(window.location.search);
      const restored = readFilters(params);
      const requestedPage = Math.max(1, Number(params.get("page")) || 1);
      const requestedPerPage = Number(params.get("per_page")) || 10;
      skipHistoryPush.current = true;
      setFilters(restored);
      setDraftFilters(restored);
      setPage(requestedPage);
      setPerPage([10, 25, 50].includes(requestedPerPage) ? requestedPerPage : 10);
    }
    window.addEventListener("popstate", restoreFromHistory);
    return () => window.removeEventListener("popstate", restoreFromHistory);
  }, []);

  useEffect(() => {
    adminApi<{ data: ServiceOption[] }>("/admin/services?per_page=100")
      .then((response) => setServices(response.data.map((item) => ({ id: item.id, title: item.title }))))
      .catch((reason) => setServicesError(errorMessage(reason)));
  }, []);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draftFilters.created_from && draftFilters.created_to && draftFilters.created_to < draftFilters.created_from) {
      setError("تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.");
      return;
    }
    setError("");
    setSuccess("");
    setFilters({ ...draftFilters });
    setPage(1);
  }

  function resetFilters() {
    setDraftFilters(initialFilters);
    setFilters(initialFilters);
    setPage(1);
    setPerPage(10);
    setError("");
    setSuccess("");
  }

  async function changeStatus(item: RequestRow, status: RequestStatus) {
    if (!allowedTransitions[item.status].includes(status)) return;
    setBusy(item.id);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/service-requests/" + item.id + "/status", {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setSuccess("وضعیت درخواست با موفقیت به‌روزرسانی شد.");
      await load();
    } catch (reason) {
      setError(errorMessage(reason));
      await load();
    } finally {
      setBusy(null);
    }
  }

  const firstItem = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.per_page + 1;
  const lastItem = Math.min(pagination.page * pagination.per_page, pagination.total);

  return (
    <>
      <header className="admin-page-head">
        <div>
          <h1>درخواست‌های مشتریان</h1>
          <p>جست‌وجو، فیلتر، بررسی جزئیات و پیگیری تاریخچه درخواست‌ها.</p>
        </div>
        <button className="admin-button admin-button-secondary" type="button" onClick={() => void load()} disabled={loading}>
          {loading ? "در حال دریافت…" : "به‌روزرسانی"}
        </button>
      </header>

      {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
      {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
      {servicesError ? <div className="admin-alert" role="status">فهرست خدمات برای فیلتر در دسترس نیست؛ می‌توانید سایر فیلترها را استفاده کنید.</div> : null}

      <section className="admin-card admin-request-filters">
        <form className="admin-form" onSubmit={applyFilters}>
          <div className="admin-field admin-field-full">
            <label htmlFor="request-search">جست‌وجوی نام یا شماره تلفن</label>
            <input id="request-search" className="admin-input" value={draftFilters.search} onChange={(event) => setDraftFilters({ ...draftFilters, search: event.target.value })} placeholder="نام مشتری یا شماره تلفن" />
          </div>
          <div className="admin-field">
            <label htmlFor="request-status-filter">وضعیت</label>
            <select id="request-status-filter" className="admin-select" value={draftFilters.status} onChange={(event) => setDraftFilters({ ...draftFilters, status: event.target.value })}>
              <option value="">همه وضعیت‌ها</option>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="request-service-filter">خدمت</label>
            <select id="request-service-filter" className="admin-select" value={draftFilters.service_id} onChange={(event) => setDraftFilters({ ...draftFilters, service_id: event.target.value })}>
              <option value="">همه خدمات</option>
              {services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="request-date-from">از تاریخ</label>
            <input id="request-date-from" className="admin-input" type="date" dir="ltr" value={draftFilters.created_from} onChange={(event) => setDraftFilters({ ...draftFilters, created_from: event.target.value })} />
          </div>
          <div className="admin-field">
            <label htmlFor="request-date-to">تا تاریخ (شامل)</label>
            <input id="request-date-to" className="admin-input" type="date" dir="ltr" value={draftFilters.created_to} onChange={(event) => setDraftFilters({ ...draftFilters, created_to: event.target.value })} />
          </div>
          <div className="admin-field">
            <label htmlFor="request-sort">مرتب‌سازی</label>
            <select id="request-sort" className="admin-select" value={draftFilters.sort_by} onChange={(event) => setDraftFilters({ ...draftFilters, sort_by: event.target.value as Filters["sort_by"] })}>
              <option value="created_at">تاریخ ثبت</option>
              <option value="full_name">نام مشتری</option>
              <option value="status">وضعیت</option>
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="request-sort-direction">ترتیب</label>
            <select id="request-sort-direction" className="admin-select" value={draftFilters.sort_direction} onChange={(event) => setDraftFilters({ ...draftFilters, sort_direction: event.target.value as Filters["sort_direction"] })}>
              <option value="desc">نزولی</option>
              <option value="asc">صعودی</option>
            </select>
          </div>
          <div className="admin-field-full admin-actions">
            <button className="admin-button" type="submit" disabled={loading}>اعمال فیلترها</button>
            <button className="admin-button admin-button-secondary" type="button" onClick={resetFilters} disabled={loading}>پاک‌کردن فیلترها</button>
          </div>
        </form>
      </section>

      <section className="admin-card admin-request-results">
        <div className="admin-request-results-head">
          <h2>فهرست درخواست‌ها</h2>
          <label className="admin-request-page-size">
            <span>تعداد در صفحه</span>
            <select className="admin-select" value={perPage} onChange={(event) => { setPerPage(Number(event.target.value)); setPage(1); }}>
              <option value={10}>۱۰</option>
              <option value={25}>۲۵</option>
              <option value={50}>۵۰</option>
            </select>
          </label>
        </div>

        {loading ? <div className="admin-empty" role="status">در حال دریافت درخواست‌ها…</div> : null}
        {!loading && items.length === 0 ? <div className="admin-empty">درخواستی با این مشخصات پیدا نشد.</div> : null}

        {!loading && items.length > 0 ? (
          <>
            <div className="admin-table-wrap admin-request-table">
              <table className="admin-table">
                <thead><tr><th>کد پیگیری</th><th>نام مشتری</th><th>تلفن</th><th>خدمت</th><th>شهر / منطقه</th><th>وضعیت</th><th>تاریخ</th><th>جزئیات</th></tr></thead>
                <tbody>
                  {items.map((item) => {
                    const transitions = allowedTransitions[item.status] ?? [];
                    return (
                      <tr key={item.id}>
                        <td dir="ltr">{item.request_reference}</td>
                        <td>{item.full_name}</td>
                        <td dir="ltr">{item.phone}</td>
                        <td>{item.service_title}</td>
                        <td>{item.city} / {item.area}</td>
                        <td>
                          <select className="admin-select admin-request-status" value={item.status} disabled={busy === item.id || transitions.length === 0} onChange={(event) => void changeStatus(item, event.target.value as RequestStatus)} aria-label={"تغییر وضعیت درخواست " + item.request_reference}>
                            <option value={item.status}>{statusLabels[item.status]}</option>
                            {transitions.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
                          </select>
                        </td>
                        <td>{formatDate(item.created_at)}</td>
                        <td><Link className="admin-button admin-button-secondary" href={"/admin/requests/" + item.id}>مشاهده</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="admin-request-mobile-list">
              {items.map((item) => {
                const transitions = allowedTransitions[item.status] ?? [];
                return (
                  <article className="admin-request-mobile-card" key={item.id}>
                    <div className="admin-request-mobile-card-head">
                      <strong>{item.full_name}</strong>
                      <span className="admin-badge">{statusLabels[item.status]}</span>
                    </div>
                    <p dir="ltr">{item.request_reference}</p>
                    <p><span>خدمت:</span> {item.service_title}</p>
                    <p><span>تلفن:</span> <bdi dir="ltr">{item.phone}</bdi></p>
                    <p><span>محدوده:</span> {item.city} / {item.area}</p>
                    <p><span>تاریخ:</span> {formatDate(item.created_at)}</p>
                    <label className="admin-field">
                      <span>تغییر وضعیت</span>
                      <select className="admin-select" value={item.status} disabled={busy === item.id || transitions.length === 0} onChange={(event) => void changeStatus(item, event.target.value as RequestStatus)}>
                        <option value={item.status}>{statusLabels[item.status]}</option>
                        {transitions.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
                      </select>
                    </label>
                    <Link className="admin-button" href={"/admin/requests/" + item.id}>مشاهده جزئیات</Link>
                  </article>
                );
              })}
            </div>
            <div className="admin-request-pagination">
              <p>{firstItem} تا {lastItem} از {pagination.total} درخواست</p>
              <div className="admin-actions">
                <button className="admin-button admin-button-secondary" type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={loading || page <= 1}>قبلی</button>
                <span>صفحه {pagination.page} از {Math.max(1, pagination.last_page)}</span>
                <button className="admin-button admin-button-secondary" type="button" onClick={() => setPage((current) => Math.min(pagination.last_page, current + 1))} disabled={loading || page >= pagination.last_page}>بعدی</button>
              </div>
            </div>
          </>
        ) : null}
      </section>
    </>
  );
}

export class AdminApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) {
    super(message);
    this.name = "AdminApiError";
  }
}

const configuredBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/$/, "");

function xsrfToken(): string | null {
  if (typeof document === "undefined") return null;
  const entry = document.cookie.split("; ").find((part) => part.startsWith("XSRF-TOKEN="));
  return entry ? decodeURIComponent(entry.slice("XSRF-TOKEN=".length)) : null;
}

export async function adminApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? "GET").toUpperCase();
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("X-Requested-With", "XMLHttpRequest");

  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    const token = xsrfToken();
    if (token) headers.set("X-XSRF-TOKEN", token);
  }

  let response: Response;
  try {
    response = await fetch(configuredBase + "/api/v1" + path, {
      ...init, method, headers, credentials: "include", cache: "no-store",
    });
  } catch {
    throw new AdminApiError("ارتباط با سرویس Backend برقرار نشد. نشانی API و تنظیمات شبکه را بررسی کنید.", 0);
  }

  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new AdminApiError(payload?.message ?? "درخواست انجام نشد.", response.status, payload?.code);
  }
  return payload as T;
}

export async function bootstrapCsrf(): Promise<void> {
  await adminApi<null>("/auth/csrf-cookie");
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "خطای پیش‌بینی‌نشده رخ داد.";
}

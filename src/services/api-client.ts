/**
 * Single entry point for talking to the SelfCAD backend.
 *
 * While NEXT_PUBLIC_USE_MOCKS is "true" every service returns mock data,
 * so the UI can be built and shown without the real API. Flip the flag
 * (and set NEXT_PUBLIC_API_URL) to switch to the real backend — no UI
 * code has to change.
 */

export const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS !== "false";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  query?: Record<string, string | number | undefined>;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, query, headers, ...init } = options;

  const url = new URL(path, API_URL || "http://localhost");
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(API_URL ? url.toString() : `${url.pathname}${url.search}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed`, response.status);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

/**
 * Mock-only demo switch: open any page with `?demo=empty` to see the
 * "no projects yet" state without touching the mock data.
 */
export function isEmptyDemo(): boolean {
  if (!USE_MOCKS || typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("demo") === "empty";
}

/** Small artificial delay so loading states are visible with mock data. */
export function mockDelay(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

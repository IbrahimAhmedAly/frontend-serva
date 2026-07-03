import { env } from "@/lib/env";
import { getSessionController } from "@/lib/session";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getErrorMessage(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : "Something went wrong. Please try again.";
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined | null>;
  skipAuth?: boolean;
  skipRefresh?: boolean;
}

interface SuccessEnvelope<T> {
  success: true;
  data: T;
  timestamp: string;
}

interface ErrorEnvelope {
  success: false;
  statusCode: number;
  message: string | string[];
  error?: string;
  requestId?: string;
}

function buildUrl(path: string, params?: RequestOptions["params"]): string {
  const base = env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
  const origin =
    base || (typeof window !== "undefined" ? window.location.origin : "");
  const url = new URL(`${origin}${path}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

function execute(path: string, options: RequestOptions): Promise<Response> {
  const { body, params, skipAuth, skipRefresh, headers, ...init } = options;
  void skipRefresh;

  const hasBody = body !== undefined;
  const token = skipAuth
    ? null
    : (getSessionController()?.getAccessToken() ?? null);

  return fetch(buildUrl(path, params), {
    ...init,
    headers: {
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: hasBody ? JSON.stringify(body) : undefined,
  });
}

function normalizeMessage(payload: unknown, fallback: string): string {
  const message = (payload as ErrorEnvelope | undefined)?.message;
  if (Array.isArray(message)) return message.join(", ");
  return message || fallback;
}

async function parse<T>(response: Response): Promise<T> {
  if (response.status === 204 || response.headers.get("content-length") === "0") {
    if (!response.ok) throw new ApiError(response.status, response.statusText);
    return undefined as T;
  }

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    throw new ApiError(
      response.status,
      normalizeMessage(payload, response.statusText || "Request failed"),
      payload,
    );
  }

  if (isJson && payload && typeof payload === "object" && "data" in payload) {
    return (payload as SuccessEnvelope<T>).data;
  }
  return payload as T;
}

export async function apiClient<TResponse>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponse> {
  let response = await execute(path, options);

  if (response.status === 401 && !options.skipAuth && !options.skipRefresh) {
    const session = getSessionController();
    const refreshedToken = session
      ? await session.refreshAccessToken()
      : null;

    if (refreshedToken) {
      response = await execute(path, { ...options, skipRefresh: true });
      if (response.status === 401) session?.onSessionExpired();
    } else {
      session?.onSessionExpired();
    }
  }

  return parse<TResponse>(response);
}

import { env } from '../config/env';

/** Error raised for any non-2xx response from the SIlink API. */
export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

type TokenProvider = () => string | null;
type UnauthorizedHandler = () => void;

let getToken: TokenProvider = () => null;
let onUnauthorized: UnauthorizedHandler = () => {};

/**
 * Wires the client to the auth layer. Admin login (SIL-48) supplies the token
 * provider and decides what happens on 401 (normally: clear session, go to login).
 */
export function configureApiClient(options: {
  tokenProvider?: TokenProvider;
  unauthorizedHandler?: UnauthorizedHandler;
}): void {
  if (options.tokenProvider) getToken = options.tokenProvider;
  if (options.unauthorizedHandler) onUnauthorized = options.unauthorizedHandler;
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  /** Skip the Authorization header (e.g. login, health). */
  anonymous?: boolean;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';

  if (!options.anonymous) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${env.apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  const text = await response.text();
  const data: unknown = text ? safeJson(text) : null;

  if (response.status === 401 && !options.anonymous) {
    onUnauthorized();
  }

  if (!response.ok) {
    const message =
      (isRecord(data) && typeof data.title === 'string' && data.title) ||
      (isRecord(data) && typeof data.message === 'string' && data.message) ||
      `Request failed with status ${response.status}`;
    throw new ApiError(response.status, message, data);
  }

  return data as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

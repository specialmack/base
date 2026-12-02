import { isApiResponse } from "@base/common";

/**
 * Thrown for every failed request: network error, HTTP error status, a body that is not an
 * API envelope, or a failure envelope. `message` includes the server's message when there is one.
 */
export class ApiError extends Error {
  readonly method: string;
  readonly url: string;
  /** HTTP status, or `null` when no response arrived. */
  readonly status: number | null;

  constructor(
    message: string,
    method: string,
    url: string,
    status: number | null,
    options?: ErrorOptions,
  ) {
    super(`${method} ${url}: ${message}`, options);
    this.name = "ApiError";
    this.method = method;
    this.url = url;
    this.status = status;
  }
}

/**
 * Sends a request and unwraps the API envelope, returning `data` of a success response.
 * `T` is not checked at runtime: it must match what the backend route sends.
 */
export async function request<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
  const method = init.method ?? "GET";

  let response: Response;
  try {
    response = await fetch(url, init);
  } catch (error) {
    throw new ApiError("network error", method, url, null, { cause: error });
  }

  const text = await response.text();
  const body = parseJson(text);

  if (!isApiResponse(body)) {
    const details = text.length > 0 ? `: ${text.slice(0, 500)}` : "";
    throw new ApiError(
      `invalid response (status ${response.status})${details}`,
      method,
      url,
      response.status,
    );
  }

  if (body.error) {
    throw new ApiError(
      `${body.message} (status ${response.status})`,
      method,
      url,
      response.status,
    );
  }

  return body.data as T;
}

export function getRequest<T>(url: string): Promise<T> {
  return request<T>(url, { method: "GET" });
}

export function postRequest<T>(url: string, payload: unknown): Promise<T> {
  return request<T>(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
